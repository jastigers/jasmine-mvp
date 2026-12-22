"use client";

// 시안 B · 한 사람씩
// 한 화면에 한 사람만 보여 준다. 보낼 글을 그대로 미리 보고(S7 상태 ②), 복사하면 다음 사람으로 넘어간다.

import Link from "next/link";
import { useState } from "react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Icon } from "../../_components/Illustration";
import { Amount, Chip, Field } from "../../_components/parts";
import { fullMessage, personMessage } from "../../_lib/message";
import { ACCOUNT, PAYER, RESULT, SNAP, URL, useCopied } from "../_resultSample";

export default function DraftB() {
  const { copied, copy } = useCopied();
  const [account, setAccount] = useState(ACCOUNT);
  const [now, setNow] = useState(0); // 지금 보는 사람. transfers.length면 끝 화면
  const accounts = { [PAYER]: account };
  const { transfers } = RESULT;
  const t = transfers[now];
  const count = transfers.filter((x) => copied.includes(x.from)).length;

  async function copyAndNext() {
    if (await copy(t.from, personMessage(t, SNAP, URL, accounts), `${t.from}에게 보낼 글을`)) setNow(now + 1);
  }
  const copyAll = () => copy("all", fullMessage(SNAP, URL, accounts), "전체 글을");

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
        <h1 className="min-w-0 flex-1 truncate text-body font-bold">{RESULT.title}</h1>
        <span className="text-label text-muted-foreground" aria-live="polite">
          {transfers.length}명 중 {count}명 복사
        </span>
      </header>

      {/* 고른 사람만 검정. 복사한 사람은 이름 뒤에 ✓ */}
      <div className="-mx-4 flex shrink-0 gap-2 overflow-x-auto px-4 py-2">
        {transfers.map((x, i) => {
          const done = copied.includes(x.from);
          return (
            <span key={x.from} className="shrink-0">
              <Chip on={i === now} mark={false} onClick={() => setNow(i)} label={`${x.from}${done ? ", 복사함" : ""}`}>
                {x.from}
                {done && " ✓"}
              </Chip>
            </span>
          );
        })}
      </div>

      {t ? (
        <>
          <div className="flex flex-1 flex-col gap-6 pt-4 pb-8">
            <section className="flex flex-col gap-6 rounded-card bg-card p-6">
              <div className="flex flex-col gap-1">
                <div className="flex items-center justify-between gap-4">
                  <h2 className="text-title font-bold">{t.from}</h2>
                  {copied.includes(t.from) && <Badge variant="done">복사됨 ✓</Badge>}
                </div>
                <Amount label="보낼 금액" amount={t.amount} />
              </div>
              <div className="flex flex-col gap-1">
                <span className="text-caption text-muted-foreground">대화방에 이렇게 보여요</span>
                <p className="rounded-card bg-background p-4 text-label break-all whitespace-pre-line">
                  {personMessage(t, SNAP, URL, accounts)}
                </p>
              </div>
            </section>
            <Field label={`${PAYER} 받을 계좌 (선택, 적으면 위 글에 들어가요)`}>
              <Input className="bg-card" value={account} onChange={(e) => setAccount(e.target.value)} />
            </Field>
          </div>
          <div className="sticky bottom-0 -mx-4 flex flex-col border-t border-border bg-background px-4 pt-4 pb-2">
            <Button className="w-full" onClick={copyAndNext}>
              {now < transfers.length - 1 ? "복사하고 다음 사람" : "복사하고 끝내기"}
            </Button>
            <Button variant="ghost" className="w-full" onClick={copyAll}>
              {copied.includes("all") ? "전체 글 복사됨 ✓" : "전체 글 한 번에 복사"}
            </Button>
          </div>
        </>
      ) : (
        <section className="flex flex-1 flex-col items-center justify-center gap-4 py-8 text-center">
          <span className="flex size-14 items-center justify-center rounded-full bg-card" aria-hidden>
            <Icon name="receipt" size={28} />
          </span>
          <h2 className="text-title font-bold">
            {count === transfers.length ? `${count}명 글을 모두 복사했어요` : `${transfers.length - count}명이 남았어요`}
          </h2>
          <p className="text-label text-muted-foreground">
            {count === transfers.length
              ? "다시 보내려면 위에서 이름을 눌러 주세요."
              : "위에서 ✓가 없는 이름을 눌러 주세요."}
          </p>
          <Button onClick={copyAll}>{copied.includes("all") ? "전체 글 복사됨 ✓" : "전체 글도 복사하기"}</Button>
        </section>
      )}
    </>
  );
}
