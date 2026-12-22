"use client";

// S7. 사람별로 복사해서 대화방에 보낸다 (docs/design.md 6-1 Button, 6-10 Notice)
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
import { Field, Notice } from "./parts";

export default function Result({ draft, onBack }: { draft: Draft; onBack: () => void }) {
  const accounts = parseAccounts(useStoredString(KEYS.accounts));
  const [copied, setCopied] = useState<string | null>(null); // 마지막으로 복사한 사람 (또는 "all")
  const [notice, setNotice] = useState({ message: "", id: 0 });
  const say = (message: string) => setNotice((n) => ({ message, id: n.id + 1 }));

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
      say(`${who} 복사했어요. 대화방에 붙여 넣어 주세요`);
      markSent(link.slug).catch(() => {}); // 기록이 실패해도 보내는 일은 막지 않는다
    } else {
      say("복사하지 못했어요. 공유 버튼을 쓰거나 링크를 직접 보내 주세요");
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
      <header className="flex h-16 items-center gap-2">
        <button
          className="-ml-3 flex size-11 items-center justify-center rounded-card text-title outline-none focus-visible:outline-2 focus-visible:outline-foreground active:bg-muted"
          onClick={onBack}
          aria-label="차수 다시 보기"
        >
          ←
        </button>
        <h1 className="truncate text-body font-bold">{r.title}</h1>
      </header>

      <div className="flex flex-col gap-6 pb-10">
        <div className="flex flex-col gap-1">
          <h2 className="text-display font-bold">
            사람별로 복사해서
            <br />
            대화방에 보내요
          </h2>
          <p className="text-label text-muted-foreground">
            {payers.join(", ")}에게 보낼 금액 · {r.label}
          </p>
        </div>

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

        <ul className="flex flex-col gap-4">
          {r.transfers.map((t) => {
            const key = `${t.from}\u0000${t.to}`;
            const done = copied === key;
            return (
              <li key={key} className="flex flex-col gap-4 rounded-card bg-card p-6">
                <div className="flex flex-col gap-1">
                  <div className="flex items-baseline justify-between gap-4">
                    <span className="text-title font-bold">{t.from}</span>
                    <span className="text-display font-bold">
                      <span className="font-num font-semibold">{num(t.amount)}</span>원
                    </span>
                  </div>
                  <p className="text-label text-muted-foreground">
                    {partsText(t, snap)} → {t.to}
                  </p>
                </div>
                <Button
                  variant={done ? "default" : "secondary"}
                  className="w-full"
                  onClick={() => copy(key, personMessage(t, snap, url, accounts), `${t.from}에게 보낼 글을`)}
                >
                  {done ? "복사됨 ✓" : `${t.from}에게 보낼 글 복사`}
                </Button>
              </li>
            );
          })}
        </ul>

        <div className="flex flex-col gap-1">
          {r.differences
            .filter((d) => d.amount !== 0)
            .map((d) => (
              <p key={d.payer} className="text-label text-muted-foreground">
                {d.amount > 0
                  ? `올림으로 생긴 차액 ${num(d.amount)}원은 받는 사람(${d.payer})에게 가요`
                  : `내림으로 생긴 차액 ${num(-d.amount)}원은 받는 사람(${d.payer}) 부담이에요`}
              </p>
            ))}
          <a className="break-all text-label text-muted-foreground underline underline-offset-4" href={url}>
            참석자가 보는 링크: {url}
          </a>
        </div>

        <div className="flex flex-col items-center gap-2">
          <Button className="w-full" onClick={() => copy("all", fullMessage(snap, url, accounts), "전체 글을")}>
            {copied === "all" ? "전체 글 복사됨 ✓" : "전체 글 한 번에 복사"}
          </Button>
          {canShare && (
            <Button variant="secondary" className="w-full" onClick={share}>
              공유
            </Button>
          )}
          <Button variant="text" onClick={finish}>
            이 정산 끝내기
          </Button>
        </div>
      </div>

      <Notice message={notice.message} id={notice.id} />
    </div>
  );
}
