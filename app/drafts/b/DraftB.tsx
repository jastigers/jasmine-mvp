"use client";

// 시안 B · 사람별 (Figma 패널 모양을 사람 목록에 씀)
// 화면 순서: 뒤로 가기 → 제목 → 고르기(끝전 기준) → 요약 → 패널 목록(사람)
// 사람 줄을 펼치면 몇 차에 있었는지(○ / 빈칸)와 차수별 몫이 보인다.

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import type { Rounding } from "@/app/_lib/settle";
import { MEMBERS, PAYER, ROUNDS, TITLE, amountsBy, won } from "../_sample";
import { Panel, PanelRow } from "../_Panel";
import { RoundingPick, roundingLabel } from "../_Pick";

export default function DraftB() {
  const [rounding, setRounding] = useState<Rounding>("down");
  const [open, setOpen] = useState<string | null>("민지");
  const amounts = amountsBy(rounding);
  const senders = MEMBERS.filter((m) => m !== PAYER);
  const toReceive = [...amounts.values()].reduce((s, v) => s + v, 0);

  return (
    <main className="mx-auto flex w-full max-w-md flex-1 flex-col gap-6 px-5 py-6">
      <div>
        <Button variant="ghost" size="lg" className="-ml-2.5">
          ← 뒤로
        </Button>
      </div>

      <header className="flex flex-col gap-1">
        <p className="text-xs text-muted-foreground">시안 B · 사람별 출석 현황</p>
        <h1 className="text-3xl font-bold">{TITLE}</h1>
      </header>

      <RoundingPick value={rounding} onChange={setRounding} />

      <section className="grid grid-cols-2 gap-3">
        <Card>
          <CardContent className="flex flex-col gap-1">
            <p className="text-xs text-muted-foreground">보낼 사람</p>
            <p className="font-mono text-num font-bold tabular-nums">
              {senders.length}
              <span className="font-sans text-xl">명</span>
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="flex flex-col gap-1">
            <p className="text-xs text-muted-foreground">받을 돈 · {PAYER}</p>
            <p className="font-mono text-num font-bold tabular-nums">{won(toReceive)}</p>
          </CardContent>
        </Card>
      </section>

      <Panel
        left={<>{PAYER}에게 보낼 금액</>}
        right={roundingLabel(rounding)}
      >
        {senders.map((m, i) => {
          const parts = ROUNDS.map((r) => (r.attendees.includes(m) ? r.amount / r.attendees.length : null));
          return (
            <PanelRow
              key={m}
              index={i + 1}
              title={m}
              amount={won(amounts.get(m) ?? 0)}
              open={open === m}
              onToggle={() => setOpen(open === m ? null : m)}
            >
              <ul className="flex flex-col gap-1">
                {ROUNDS.map((r, k) => {
                  const p = parts[k];
                  return (
                    <li key={k} className={`flex gap-2 ${p !== null ? "text-panel-foreground" : ""}`}>
                      <span className="w-3">{p !== null ? "○" : ""}</span>
                      <span className="flex-1">
                        <span className="font-mono">{k + 1}</span>차 · {r.memo}
                      </span>
                      <span className="font-mono tabular-nums">{p !== null ? won(p) : ""}</span>
                    </li>
                  );
                })}
              </ul>
            </PanelRow>
          );
        })}
      </Panel>

      <Button size="lg" className="h-12 w-full">
        정산 메시지 복사
      </Button>
    </main>
  );
}
