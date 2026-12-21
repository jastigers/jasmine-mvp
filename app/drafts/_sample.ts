// 출석(차수별 참석) 현황 시안 A·B가 같이 쓰는 예시 정산.
// S5·S8 확인에 쓴 정산과 같다: 민수 결제, 7명, 3차까지. 금액은 실제 계산 규칙(settle.ts)으로 낸다.

import { settle, type Rounding, type SettleRound } from "@/app/_lib/settle";

export const TITLE = "12/12 모임 정산";
export const MEMBERS = ["민수", "민지", "서연", "지훈", "하늘", "유나", "태오"];
export const PAYER = MEMBERS[0];

export const ROUNDS: (SettleRound & { memo: string })[] = [
  { memo: "삼겹살집", amount: 120000, attendees: [...MEMBERS] },
  { memo: "맥주집", amount: 60000, attendees: ["민수", "민지", "지훈", "하늘"] },
  { memo: "노래방", amount: 45000, attendees: ["민수", "지훈", "하늘"] },
];

export const won = (v: number) => Math.round(v).toLocaleString("ko-KR");

/** 사람별 보낼 금액 (결제자는 0) */
export function amountsBy(rounding: Rounding) {
  const { transfers } = settle(MEMBERS, ROUNDS, rounding);
  return new Map(transfers.map((t) => [t.from, t.amount]));
}
