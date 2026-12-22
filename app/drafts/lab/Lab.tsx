"use client";

// docs/design.md 6의 컴포넌트를 한 페이지에서 확인하는 견본. 예시 이름과 금액은 지어냈다.

import { useState } from "react";
import { toast } from "sonner";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Amount, Chip, Field, ReceiptSection } from "../../_components/parts";

export default function Lab() {
  const [on, setOn] = useState(true);
  return (
    <>
      <h1 className="text-title font-bold">컴포넌트 견본</h1>

      <ReceiptSection title="버튼">
        <div className="flex flex-col items-start gap-2 pt-4">
          <Button className="w-full">핵심: 정산 추가 +</Button>
          <Button variant="ghost" className="w-full">
            보조: 다시 볼게요
          </Button>
          <Button className="w-full" disabled>
            비활성
          </Button>
          <div className="flex items-center gap-2">
            <Button variant="secondary" size="sm">
              작은 버튼: 지난 기록
            </Button>
            <Button variant="link" size="sm">
              이 정산 지우기
            </Button>
          </div>
        </div>
      </ReceiptSection>

      <ReceiptSection title="사람 칩" aside="선택된 것만 검정">
        <div className="flex gap-2 pt-4">
          <Chip on={on} onClick={() => setOn(!on)}>
            민지
          </Chip>
          <Chip on={!on} onClick={() => setOn(!on)}>
            서연
          </Chip>
        </div>
      </ReceiptSection>

      <ReceiptSection title="입력칸">
        <div className="flex flex-col gap-4 rounded-card bg-card p-6 mt-4">
          <Field label="장소 이름">
            <Input placeholder="예: 포장마차" />
          </Field>
          <Field label="금액 (원)" error="금액을 넣어 주세요">
            <Input className="text-right font-num" placeholder="36,000" aria-invalid />
          </Field>
          <Field label="비활성">
            <Input value="민수" disabled readOnly />
          </Field>
        </div>
      </ReceiptSection>

      <ReceiptSection title="카드 · 숫자 요약 · 완료 배지">
        <Card className="mt-4">
          <CardHeader className="flex items-center justify-between">
            <CardTitle className="text-title font-bold">민지</CardTitle>
            <Badge variant="done">복사됨 ✓</Badge>
          </CardHeader>
          <CardContent>
            <Amount label="보낼 금액" amount={32100} />
          </CardContent>
        </Card>
      </ReceiptSection>

      <ReceiptSection title="표 한 줄" aside="○ 있었어요">
        <Table className="text-label">
          <TableHeader>
            <TableRow>
              <TableHead className="pl-0">이름</TableHead>
              <TableHead className="text-center">1차</TableHead>
              <TableHead className="text-center">2차</TableHead>
              <TableHead className="text-center">3차</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            <TableRow>
              <TableHead scope="row" className="pl-0 font-normal">
                민지
              </TableHead>
              <TableCell className="text-center">○</TableCell>
              <TableCell className="text-center">○</TableCell>
              <TableCell className="text-center" />
            </TableRow>
          </TableBody>
        </Table>
      </ReceiptSection>

      <ReceiptSection title="토스트">
        <Button
          variant="ghost"
          className="mt-4"
          onClick={() => toast("민지에게 보낼 글을 복사했어요. 대화방에 붙여 넣어 주세요")}
        >
          알림 띄우기
        </Button>
      </ReceiptSection>
    </>
  );
}
