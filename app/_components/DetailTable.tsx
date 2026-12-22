// 한 사람의 정산 내역 표 (docs/design.md 6-13 Table)
// 인보이스처럼 항목 · 결제 · 인원 · 금액 칸으로 나누고, 아래에 소계 → 끝전 → 보낼 금액을 쌓는다.

import {
  Table,
  TableBody,
  TableCell,
  TableFooter,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { num } from "../_lib/format";
import type { Draft } from "../_lib/localStore";
import type { Transfer } from "../_lib/settle";

const ROW = "hover:bg-transparent";
const HEAD = "px-0 pl-2 text-right font-normal text-muted-foreground";
const NUM = "px-0 py-2 pl-2 text-right font-num";

export function DetailTable({ transfer, rounds }: { transfer: Transfer; rounds: Draft["rounds"] }) {
  const rows = transfer.parts.map((p) => {
    const r = rounds[p.round - 1];
    return { round: p.round, memo: r.memo?.trim(), total: r.amount, people: r.attendees.length, share: Math.round(p.share) };
  });
  // 화면에 보이는 금액끼리 더해서, 위에서 아래로 계산이 딱 맞게 한다
  const subtotal = rows.reduce((s, r) => s + r.share, 0);
  const diff = transfer.amount - subtotal;

  return (
    <Table className="text-label" aria-label={`${transfer.from} 정산 내역`}>
      <TableHeader>
        <TableRow className={ROW}>
          <TableHead className="px-0 font-normal text-muted-foreground">항목</TableHead>
          <TableHead className={HEAD}>결제</TableHead>
          <TableHead className={HEAD}>인원</TableHead>
          <TableHead className={HEAD}>금액</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {rows.map((r) => (
          <TableRow key={r.round} className={ROW}>
            <TableCell className="px-0 py-2 break-keep whitespace-normal">
              {r.round}차{r.memo && ` ${r.memo}`}
            </TableCell>
            <TableCell className={`${NUM} text-muted-foreground`}>{num(r.total)}</TableCell>
            <TableCell className="px-0 py-2 pl-2 text-right text-muted-foreground">{r.people}명</TableCell>
            <TableCell className={NUM}>{num(r.share)}</TableCell>
          </TableRow>
        ))}
      </TableBody>
      <TableFooter className="bg-transparent font-normal">
        <TableRow className={`${ROW} border-0`}>
          <TableCell colSpan={3} className="px-0 py-2 text-muted-foreground">
            소계
          </TableCell>
          <TableCell className={NUM}>{num(subtotal)}</TableCell>
        </TableRow>
        {diff !== 0 && (
          <TableRow className={`${ROW} border-0`}>
            <TableCell colSpan={3} className="px-0 py-2 text-muted-foreground">
              끝전 {diff > 0 ? "올림" : "내림"}
            </TableCell>
            <TableCell className={NUM}>
              {diff > 0 ? "+" : "-"}
              {num(Math.abs(diff))}
            </TableCell>
          </TableRow>
        )}
        <TableRow className={`${ROW} border-t border-foreground`}>
          <TableCell colSpan={3} className="px-0 py-2 font-bold">
            보낼 금액
          </TableCell>
          <TableCell className={`${NUM} font-medium`}>{num(transfer.amount)}</TableCell>
        </TableRow>
      </TableFooter>
    </Table>
  );
}
