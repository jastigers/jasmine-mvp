"use client";

// 화면 순서 (docs/design.md 화면 패턴): 뒤로 가기 → 제목 → 고르기(차수) → 요약 → 표
// 예시 값은 S5·S8 확인에 쓴 정산(민수 결제, 100원 단위 내림)과 같다.

import { useState } from "react";
import { toast } from "sonner";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Toaster } from "@/components/ui/sonner";

const ROUNDS = [
  { n: 1, amount: 120000, people: 7, share: 17143 },
  { n: 2, amount: 60000, people: 4, share: 15000 },
  { n: 3, amount: 45000, people: 3, share: 15000 },
];
const num = (v: number) => v.toLocaleString("ko-KR");

export default function Lab() {
  const [round, setRound] = useState(2);
  const r = ROUNDS.find((x) => x.n === round)!;

  return (
    <main className="mx-auto flex w-full max-w-md flex-1 flex-col gap-6 px-5 py-6">
      {/* 1. 뒤로 가기 — 보조 동작은 글자만 */}
      <div>
        <Button variant="ghost" size="lg" className="-ml-2.5">
          ← 뒤로
        </Button>
      </div>

      {/* 2. 제목 */}
      <header className="flex flex-col gap-1">
        <p className="text-xs text-muted-foreground">디자인 실험실</p>
        <h1 className="text-3xl font-bold">12/12 모임 정산</h1>
      </header>

      {/* 3. 고르기 — 선택된 것만 검정 (Figma Chip) */}
      <section className="flex flex-col gap-2">
        <p className="text-sm text-muted-foreground">차수 고르기</p>
        <div className="flex gap-2">
          {ROUNDS.map((x) => (
            <Button
              key={x.n}
              size="lg"
              variant={x.n === round ? "selected" : "outline"}
              aria-pressed={x.n === round}
              onClick={() => setRound(x.n)}
            >
              <span>
                <span className="font-mono">{x.n}</span>차
              </span>
            </Button>
          ))}
        </div>
      </section>

      {/* 4. 요약 — 작은 이름이 위, 큰 숫자가 아래, 숫자에 주색 쓰지 않기 */}
      <section className="grid grid-cols-2 gap-3">
        <Card>
          <CardContent className="flex flex-col gap-1">
            <p className="text-xs text-muted-foreground">{round}차 금액</p>
            <p className="font-mono text-num font-bold tabular-nums">{num(r.amount)}</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="flex flex-col gap-1">
            <p className="text-xs text-muted-foreground">1인 금액 · {r.people}명</p>
            <p className="font-mono text-num font-bold tabular-nums">{num(r.share)}</p>
          </CardContent>
        </Card>
      </section>

      {/* 5. 표 — 있음은 ○, 없음은 빈칸 */}
      <section className="flex flex-col gap-2">
        <p className="text-sm text-muted-foreground">차수별 참석</p>
        <Card className="py-0">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>이름</TableHead>
                <TableHead className="text-center">1차</TableHead>
                <TableHead className="text-center">2차</TableHead>
                <TableHead className="text-center">3차</TableHead>
                <TableHead className="text-right">보낼 금액</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              <TableRow>
                <TableCell className="font-medium">민지</TableCell>
                <TableCell className="text-center">○</TableCell>
                <TableCell className="text-center">○</TableCell>
                <TableCell className="text-center"></TableCell>
                <TableCell className="text-right font-mono tabular-nums">32,100</TableCell>
              </TableRow>
            </TableBody>
          </Table>
        </Card>
      </section>

      {/* 컴포넌트 견본: 카드 · 입력칸 · 배지 · 버튼 · 토스트 */}
      <Card>
        <CardHeader>
          <CardTitle>컴포넌트 견본</CardTitle>
          <CardDescription>입력칸, 배지, 버튼, 토스트</CardDescription>
        </CardHeader>
        <CardContent className="flex flex-col gap-4">
          <label className="flex flex-col gap-1.5">
            <span className="text-sm text-muted-foreground">받을 계좌 (선택)</span>
            <Input placeholder="예: 카카오뱅크 0000-00-0000000" />
          </label>
          <div className="flex flex-wrap items-center gap-2">
            <Badge variant="done">보냄</Badge>
            <Badge variant="secondary">안 보냄</Badge>
            <Badge variant="outline">100원 단위 내림</Badge>
          </div>
          <div className="flex gap-2">
            <Button
              size="lg"
              className="flex-1"
              onClick={() => toast.success("복사했어요. 단체 대화방에 붙여 넣어 주세요")}
            >
              복사
            </Button>
            <Button size="lg" variant="ghost">
              공유
            </Button>
          </div>
        </CardContent>
      </Card>

      <Toaster theme="light" position="bottom-center" />
    </main>
  );
}
