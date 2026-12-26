"use client";

// S7. 정산 완료: 한 장 영수증으로 보고, 글을 복사해 대화방에 보낸다 (docs/design.md 5-4)
// 이름 옆에서 바로 복사하고, 금액 줄을 누르면 그 사람의 내역 표(DetailTable)가 펼쳐진다.
// 링크를 만들 때의 내용(snapshot)으로 계산한다 → 링크 페이지와 금액이 같다.
// 계좌는 이 휴대폰에만 저장하고 서버로 보내지 않는다 (D2-3, D11).
// 처음 복사·공유하면 서버에 "처음 보낸 시각"을 한 번만 남긴다 (D4).

import { ChevronDownIcon, CopyIcon } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  REASONS_IN_FULL_MESSAGE,
  SHOW_BACK,
  canShare,
  copyText,
  markSent,
  shareLink,
  shareText,
  viewHref,
} from "@/app/_lib/platform";
import { num } from "../_lib/format";
import {
  KEYS,
  parseAccounts,
  readSnapshot,
  saveDraft,
  useStoredString,
  writeString,
  type Draft,
} from "../_lib/localStore";
import { fullMessage, personMessage, settleSnapshot } from "../_lib/message";
import { DetailTable } from "./DetailTable";
import { Amount, EmptyState, Field, LineItem, ReceiptSection } from "./parts";

export default function Result({ draft, onBack }: { draft: Draft; onBack: () => void }) {
  const accounts = parseAccounts(useStoredString(KEYS.accounts));
  const [copied, setCopied] = useState<string[]>([]); // 복사한 사람들 (전체 글은 "all")
  const [open, setOpen] = useState<string[]>([]); // 내역을 펼친 사람들

  const link = draft.link!;
  const snap = readSnapshot(link.snapshot);
  const r = settleSnapshot(snap);
  const payers = [...new Set(r.transfers.map((t) => t.to))];

  function toggle(key: string) {
    setOpen((o) => (o.includes(key) ? o.filter((k) => k !== key) : [...o, key]));
  }

  function setAccount(payer: string, value: string) {
    writeString(KEYS.accounts, JSON.stringify({ ...accounts, [payer]: value }));
  }

  const wholeText = async () => fullMessage(snap, await shareLink(link.slug), accounts, REASONS_IN_FULL_MESSAGE);

  async function copy(key: string, makeText: () => Promise<string>, who: string) {
    // 링크를 만들지 못해도 복사하지 못한 것으로 알린다
    const ok = await makeText().then(copyText, () => false);
    if (ok) {
      setCopied((c) => (c.includes(key) ? c : [...c, key]));
      toast(`${who} 복사했어요. 대화방에 붙여 넣어 주세요`);
      markSent(link.slug).catch(() => {}); // 기록이 실패해도 보내는 일은 막지 않는다
    } else {
      toast("복사하지 못했어요. 공유 버튼을 쓰거나 링크를 직접 보내 주세요", { duration: 5000 });
    }
  }

  async function share() {
    try {
      await shareText(await wholeText());
      markSent(link.slug).catch(() => {});
    } catch {
      // 공유 창을 닫은 경우: 보낸 것으로 치지 않는다
    }
  }

  function finish() {
    if (!confirm("이 정산을 끝내고 홈으로 갈까요? 링크와 지난 기록은 남아 있어요.")) return;
    saveDraft(null);
  }

  return (
    <div className="flex flex-1 flex-col">
      <header className="flex h-16 items-center gap-2">
        {SHOW_BACK && (
          <button
            className="-ml-3 flex size-11 items-center justify-center rounded-card text-title outline-none focus-visible:outline-2 focus-visible:outline-foreground active:bg-muted"
            onClick={onBack}
            aria-label="차수 다시 보기"
          >
            ←
          </button>
        )}
        <h1 className="min-w-0 flex-1 truncate text-body font-bold">{r.title}</h1>
        {!SHOW_BACK && (
          <Button variant="secondary" size="sm" onClick={onBack}>
            차수 고치기
          </Button>
        )}
      </header>

      <div className="flex flex-1 flex-col gap-6 pt-2 pb-8">
        {payers.length === 0 && <EmptyState>보낼 사람이 없어요. 차수에 온 사람을 확인해 주세요.</EmptyState>}

        {payers.map((payer) => {
          const list = r.transfers.filter((t) => t.to === payer);
          const diff = r.differences.find((d) => d.payer === payer)?.amount ?? 0;
          return (
            <section key={payer} className="flex flex-col gap-6 rounded-card bg-card p-6">
              <Amount
                label={`${payer}님이 받을 돈 · ${list.length}명`}
                amount={list.reduce((sum, t) => sum + t.amount, 0)}
              />
              <ReceiptSection title="보낼 사람" aside="금액을 누르면 내역">
                <ul>
                  {list.map((t) => {
                    const key = `${t.from}\u0000${t.to}`;
                    const done = copied.includes(key);
                    const isOpen = open.includes(key);
                    const panelId = `detail-${r.transfers.indexOf(t)}`;
                    return (
                      <li key={key} className="border-b border-border">
                        {/* 첫 줄: 이름과 복사. 내역을 펼치지 않아도 바로 보낼 수 있다 */}
                        <div className="flex items-center pt-2">
                          <span className="truncate text-body font-bold">{t.from}</span>
                          <Button
                            variant="ghost"
                            size="icon"
                            onClick={() =>
                              copy(
                                key,
                                async () => personMessage(t, snap, await shareLink(link.slug, t.from), accounts),
                                `${t.from}에게 보낼 글을`,
                              )
                            }
                            aria-label={`${t.from}에게 보낼 글 ${done ? "다시 복사" : "복사"}`}
                          >
                            <CopyIcon className="size-4" aria-hidden />
                          </Button>
                          {done && <Badge variant="done">복사됨 ✓</Badge>}
                        </div>
                        {/* 둘째 줄: 금액 · 차수 · 화살표. 누르면 내역 표가 펼쳐진다 */}
                        <button
                          type="button"
                          onClick={() => toggle(key)}
                          aria-expanded={isOpen}
                          aria-controls={panelId}
                          aria-label={`${t.from} ${num(t.amount)}원, 내역 보기`}
                          className="flex min-h-11 w-full items-center gap-2 pb-4 text-left outline-none focus-visible:outline-2 focus-visible:outline-foreground active:bg-muted"
                        >
                          <span className="text-body">
                            <span className="font-num">{num(t.amount)}</span>원
                          </span>
                          <span className="text-label text-muted-foreground">
                            {t.parts.map((p) => p.round).join("·")}차
                          </span>
                          <ChevronDownIcon
                            className={`ml-auto size-5 shrink-0 text-muted-foreground transition-transform duration-100 motion-reduce:transition-none ${isOpen ? "rotate-180" : ""}`}
                            aria-hidden
                          />
                        </button>
                        <div id={panelId} hidden={!isOpen} className="pb-4">
                          <DetailTable transfer={t} rounds={snap.rounds} />
                        </div>
                      </li>
                    );
                  })}
                </ul>
                {diff !== 0 && (
                  <LineItem
                    label={`끝전 ${diff < 0 ? "내림" : "올림"} 합계`}
                    note={`${r.label} · ${diff < 0 ? `${payer} 부담` : `${payer}에게`}`}
                    amount={Math.abs(diff)}
                    sign={diff < 0 ? "-" : "+"}
                  />
                )}
              </ReceiptSection>
            </section>
          );
        })}

        {payers.map((payer) => (
          <Field key={payer} label={`${payer} 받을 계좌 (선택, 글에 같이 들어가요)`}>
            <Input
              className="bg-card"
              placeholder="예: 카카오뱅크 0000-00-0000000"
              value={accounts[payer] ?? ""}
              onChange={(e) => setAccount(payer, e.target.value)}
            />
          </Field>
        ))}

        <div className="flex flex-col gap-2">
          <div className="flex gap-2">
            <Button variant="secondary" className="flex-1" onClick={() => copy("all", wholeText, "전체 글을")}>
              <CopyIcon aria-hidden /> {copied.includes("all") ? "전체 글 복사됨 ✓" : "전체 글 한 번에 복사"}
            </Button>
            {canShare() && (
              <Button variant="ghost" onClick={share}>
                공유
              </Button>
            )}
          </div>
          <a
            className="inline-flex h-11 items-center self-start text-label text-muted-foreground underline underline-offset-4"
            href={viewHref(link.slug)}
          >
            참석자가 보는 페이지 열기
          </a>
        </div>
      </div>

      {/* 아래에 붙은 핵심 버튼: 다 보냈으면 끝내고 홈으로 간다 */}
      <div className="sticky bottom-0 -mx-4 border-t border-border bg-background px-4 pt-4 pb-[calc(1rem+var(--safe-bottom,0px))]">
        <Button className="w-full" onClick={finish}>
          이 정산 끝내기
        </Button>
      </div>
    </div>
  );
}
