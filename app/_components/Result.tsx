"use client";

// S7. 사람별로 복사해서 대화방에 보낸다 (Figma 흐름 v2 · H 사람별 복사)
// 링크를 만들 때의 내용(snapshot)으로 계산한다 → 링크 페이지와 금액이 같다.
// 계좌는 이 휴대폰에만 저장하고 서버로 보내지 않는다 (D2-3, D11).
// 처음 복사·공유하면 서버에 "처음 보낸 시각"을 한 번만 남긴다 (D4).

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { markSent } from "../_actions/markSent";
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
import { copyText, fullMessage, partsText, personMessage, settleSnapshot } from "../_lib/message";
import { Field, bigButton, inputClass } from "./Sheet";

export default function Result({ draft, onBack }: { draft: Draft; onBack: () => void }) {
  const accounts = parseAccounts(useStoredString(KEYS.accounts));
  const [copied, setCopied] = useState<string | null>(null); // 마지막으로 복사한 사람 (또는 "all")
  const [notice, setNotice] = useState("");

  const link = draft.link!;
  const url = `${window.location.origin}/s/${link.slug}`;
  const snap = readSnapshot(link.snapshot);
  const r = settleSnapshot(snap);
  const payers = [...new Set(r.transfers.map((t) => t.to))];

  function setAccount(payer: string, value: string) {
    writeString(KEYS.accounts, JSON.stringify({ ...accounts, [payer]: value }));
  }

  async function copy(key: string, text: string, who: string) {
    if (await copyText(text)) {
      setCopied(key);
      setNotice(`${who} 복사했어요. 대화방에 붙여 넣어 주세요`);
      markSent(link.slug).catch(() => {}); // 기록이 실패해도 보내는 일은 막지 않는다
    } else {
      setNotice("복사하지 못했어요. 공유 버튼을 쓰거나 링크를 직접 보내 주세요");
    }
  }

  async function share() {
    try {
      await navigator.share({ text: fullMessage(snap, url, accounts) });
      markSent(link.slug).catch(() => {});
    } catch {
      // 공유 창을 닫은 경우: 보낸 것으로 치지 않는다
    }
  }
  const canShare = typeof navigator !== "undefined" && typeof navigator.share === "function";

  function finish() {
    if (!confirm("이 정산을 끝내고 홈으로 갈까요? 링크와 지난 기록은 남아 있어요.")) return;
    saveDraft(null);
  }

  return (
    <div className="flex flex-1 flex-col">
      <header className="flex h-14 items-center gap-3">
        <button className="-ml-1 px-1 text-xl" onClick={onBack} aria-label="차수 다시 보기">
          ←
        </button>
        <h1 className="truncate text-lg font-bold">{r.title} 정산</h1>
      </header>

      <div className="flex flex-col gap-3 pb-8">
        <div className="flex justify-between font-mono text-xs text-muted-foreground">
          <span>(02)</span>
          <span>SEND</span>
        </div>
        <h2 className="text-3xl font-bold">
          사람별로 복사해서
          <br />
          <span className="text-muted-foreground">대화방에 보내요.</span>
        </h2>
        <p className="text-sm text-muted-foreground">
          {payers.join(", ")}에게 보낼 금액 · {r.label}
        </p>

        {payers.map((payer) => (
          <Field key={payer} label={`${payer} 받을 계좌 (선택, 글에 같이 들어가요)`}>
            <Input
              className={inputClass}
              placeholder="예: 카카오뱅크 0000-00-0000000"
              value={accounts[payer] ?? ""}
              onChange={(e) => setAccount(payer, e.target.value)}
            />
          </Field>
        ))}

        <ul className="flex flex-col gap-3">
          {r.transfers.map((t) => {
            const key = `${t.from}\u0000${t.to}`;
            return (
              <li key={key} className="flex flex-col gap-2 rounded-xl border border-border bg-card p-4">
                <div className="flex items-baseline gap-3">
                  <span className="flex-1 text-xl font-bold">{t.from}</span>
                  <span className="font-mono text-3xl font-bold">{num(t.amount)}</span>
                </div>
                <p className="font-mono text-xs text-muted-foreground">{partsText(t, snap)}</p>
                <Button
                  variant={copied === key ? "selected" : "outline"}
                  className="h-11 w-full rounded-full"
                  onClick={() => copy(key, personMessage(t, snap, url, accounts), `${t.from} 글을`)}
                >
                  {copied === key ? "복사됨 ✓" : "복사"}
                </Button>
              </li>
            );
          })}
        </ul>

        <Button className={bigButton} onClick={() => copy("all", fullMessage(snap, url, accounts), "전체 글을")}>
          {copied === "all" ? "전체 글 복사됨 ✓" : "전체 글 한 번에 복사"}
        </Button>
        {canShare && (
          <Button variant="outline" className={bigButton} onClick={share}>
            공유
          </Button>
        )}
        <p className="min-h-5 text-sm text-muted-foreground" aria-live="polite">
          {notice}
        </p>

        {r.differences
          .filter((d) => d.amount !== 0)
          .map((d) => (
            <p key={d.payer} className="text-sm text-muted-foreground">
              {d.amount > 0
                ? `올림으로 생긴 차액 ${num(d.amount)}원은 받는 사람(${d.payer})에게 가요`
                : `내림으로 생긴 차액 ${num(-d.amount)}원은 받는 사람(${d.payer}) 부담이에요`}
            </p>
          ))}
        <a className="break-all text-sm text-muted-foreground underline" href={url}>
          참석자가 보는 링크: {url}
        </a>

        <Button variant="ghost" className="mt-4 self-center text-muted-foreground" onClick={finish}>
          이 정산 끝내기
        </Button>
      </div>
    </div>
  );
}
