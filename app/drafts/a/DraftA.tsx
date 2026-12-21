"use client";

// 시안 A · 차수별 (Figma "Example · 차수 목록"과 같은 모양)
// 화면 순서: 뒤로 가기 → 제목 → 고르기(끝전 기준) → 요약 → 패널 목록(차수)
// 차수 줄을 펼치면 그 차수에 누가 있었는지(○ / 빈칸)와 1인 금액이 보인다.

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import type { Rounding } from "@/app/_lib/settle";
import { MEMBERS, PAYER, ROUNDS, TITLE, amountsBy, won } from "../_sample";
import { Panel, PanelFoot, PanelRow } from "../_Panel";
import { RoundingPick, roundingLabel } from "../_Pick";

export default function DraftA() {
  const [rounding, setRounding] = useState<Rounding>("down");
  const [open, setOpen] = useState<number | null>(1);
  const amounts = amountsBy(rounding);
  const total = ROUNDS.reduce((s, r) => s + r.amount, 0);
  const toReceive = [...amounts.values()].reduce((s, v) => s + v, 0);

  return (
    <main className="mx-auto flex w-full max-w-md flex-1 flex-col gap-6 px-5 py-6">
      <div>
        <Button variant="ghost" size="lg" className="-ml-2.5">
          ← 뒤로
        </Button>
      </div>

      <header className="flex flex-col gap-1">
        <p className="text-xs text-muted-foreground">시안 A · 차수별 출석 현황</p>
        <h1 className="text-3xl font-bold">{TITLE}</h1>
      </header>

      <RoundingPick value={rounding} onChange={setRounding} />

      <section className="grid grid-cols-2 gap-3">
        <Card>
          <CardContent className="flex flex-col gap-1">
            <p className="text-xs text-muted-foreground">
              총액 · <span className="font-mono">{ROUNDS.length}</span>차
            </p>
            <p className="font-mono text-num font-bold tabular-nums">{won(total)}</p>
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
        left={TITLE}
        right={
          <>
            {roundingLabel(rounding)} · <span className="font-mono">{MEMBERS.length}</span>명
          </>
        }
      >
        {ROUNDS.map((r, i) => (
          <PanelRow
            key={i}
            index={i + 1}
            title={
              <>
                <span className="font-mono">{i + 1}</span>차 · {r.memo}
              </>
            }
            amount={won(r.amount)}
            open={open === i}
            onToggle={() => setOpen(open === i ? null : i)}
          >
            <p>
              결제 {r.payer ?? PAYER} · <span className="font-mono">{r.attendees.length}</span>명 · 1인{" "}
              <span className="font-mono">{won(r.amount / r.attendees.length)}</span>
            </p>
            <ul className="grid grid-cols-4 gap-x-3 gap-y-1">
              {MEMBERS.map((m) => (
                <li key={m} className="flex gap-1">
                  <span className="w-3 text-panel-foreground">{r.attendees.includes(m) ? "○" : ""}</span>
                  <span className={r.attendees.includes(m) ? "text-panel-foreground" : ""}>{m}</span>
                </li>
              ))}
            </ul>
          </PanelRow>
        ))}
        <PanelFoot>
          + <span className="font-mono">{String(ROUNDS.length + 1).padStart(2, "0")}.</span> 차수 추가
        </PanelFoot>
      </Panel>

      <Button size="lg" className="h-12 w-full">
        정산 메시지 복사
      </Button>
    </main>
  );
}
