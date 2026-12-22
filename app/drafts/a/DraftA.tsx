"use client";

// 시안 A · 한 장 영수증
// 모두의 금액을 영수증 한 장에 모으고, 아래에 붙은 버튼으로 전체 글을 한 번에 복사한다 (도메인 스토리 13).
// 한 사람에게만 보낼 때는 그 줄을 누른다.

import Link from "next/link";
import { CopyIcon } from "lucide-react";
import { useState } from "react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Amount, Field, LineItem, ReceiptSection } from "../../_components/parts";
import { num } from "../../_lib/format";
import { fullMessage, personMessage } from "../../_lib/message";
import { ACCOUNT, PAYER, RESULT, SNAP, URL, useCopied } from "../_resultSample";

export default function DraftA() {
  const { copied, copy } = useCopied();
  const [account, setAccount] = useState(ACCOUNT);
  const accounts = { [PAYER]: account };
  const { transfers, differences } = RESULT;
  const sum = transfers.reduce((s, t) => s + t.amount, 0);
  const diff = differences[0].amount;

  return (
    <>
      <header className="flex h-16 items-center gap-2">
        <Link
          href="/home"
          className="-ml-3 flex size-11 items-center justify-center rounded-card text-title outline-none focus-visible:outline-2 focus-visible:outline-foreground active:bg-muted"
          aria-label="홈으로"
        >
          ←
        </Link>
        <h1 className="truncate text-body font-bold">{RESULT.title}</h1>
      </header>

      <div className="flex flex-1 flex-col gap-6 pt-2 pb-8">
        <section className="flex flex-col gap-6 rounded-card bg-card p-6">
          <Amount label={`${PAYER}님이 받을 돈 · ${transfers.length}명`} amount={sum} />

          <ReceiptSection title="보낼 사람" aside="누르면 그 사람 글만 복사">
            <ul>
              {transfers.map((t) => (
                <li key={t.from}>
                  <button
                    type="button"
                    onClick={() => copy(t.from, personMessage(t, SNAP, URL, accounts), `${t.from}에게 보낼 글을`)}
                    aria-label={`${t.from} ${num(t.amount)}원, 보낼 글 복사`}
                    className="flex w-full items-center gap-4 border-b border-border py-4 text-left outline-none focus-visible:outline-2 focus-visible:outline-foreground active:bg-muted"
                  >
                    <span className="flex min-w-0 flex-1 flex-col">
                      <span className="flex items-center gap-2">
                        <span className="truncate text-body font-medium">{t.from}</span>
                        {copied.includes(t.from) && <Badge variant="done">복사됨 ✓</Badge>}
                      </span>
                      <span className="text-label text-muted-foreground">
                        {t.parts.map((p) => p.round).join("·")}차에 있었어요
                      </span>
                    </span>
                    <span className="font-num text-body">{num(t.amount)}</span>
                    <CopyIcon className="size-4 shrink-0 text-muted-foreground" aria-hidden />
                  </button>
                </li>
              ))}
            </ul>
            {diff !== 0 && (
              <LineItem
                label={`끝전 ${diff < 0 ? "내림" : "올림"}`}
                note={diff < 0 ? `${RESULT.label} · ${PAYER} 부담` : `${RESULT.label} · ${PAYER}에게`}
                amount={Math.abs(diff)}
                sign={diff < 0 ? "-" : "+"}
              />
            )}
          </ReceiptSection>
        </section>

        <Field label={`${PAYER} 받을 계좌 (선택, 글에 같이 들어가요)`}>
          <Input className="bg-card" value={account} onChange={(e) => setAccount(e.target.value)} />
        </Field>

        <Link className="py-2 text-label text-muted-foreground underline underline-offset-4" href={URL}>
          참석자가 보는 페이지 열기
        </Link>
      </div>

      {/* 아래에 붙은 핵심 버튼: 스크롤하지 않아도 늘 보인다 */}
      <div className="sticky bottom-0 -mx-4 border-t border-border bg-background px-4 py-4">
        <Button className="w-full" onClick={() => copy("all", fullMessage(SNAP, URL, accounts), "전체 글을")}>
          {copied.includes("all") ? "전체 글 복사됨 ✓" : "전체 글 한 번에 복사"}
        </Button>
      </div>
    </>
  );
}
