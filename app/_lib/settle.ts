// 정산 계산 규칙 (decisions.md D9, D10)
// 휴대폰 화면(S5)과 링크 페이지(S8)가 같은 규칙을 쓰도록 이 파일 하나에 둔다.
// 브라우저·서버 어디서든 돌아가는 순수 계산이다.

export type Rounding = "up" | "down";

export const ROUNDING_UNIT = 100; // D10 [가정]: 100원 단위 고정

export type SettleRound = {
  amount: number;
  attendees: string[];
  payer?: string; // 없으면 정산을 적는 사람(members[0]). 바꾸는 건 S4에서.
  // 두 사람 사이 차감(D13)도 S4에서 더한다. 지금은 결제자가 한 명이라 차감할 일이 없다.
};

export type Transfer = {
  from: string; // 보내는 사람
  to: string; // 받는 사람(결제자)
  exact: number; // 끝전 처리 전 금액 (소수점 포함)
  amount: number; // 보낼 금액 (끝전 처리 후)
  parts: { round: number; share: number }[]; // 근거: 몇 차 몫이 얼마인지
};

export type Settlement = {
  transfers: Transfer[];
  /** 끝전 처리로 생긴 차액 (원). 결제자별. 양수 = 결제자가 더 받음, 음수 = 결제자가 부담 */
  differences: { payer: string; amount: number }[];
};

// 소수 계산 오차(예: 15000.0000001) 때문에 100원이 더 붙지 않도록 아주 작은 여유를 둔다
const EPS = 1e-6;

export function applyRounding(value: number, rounding: Rounding) {
  const units = value / ROUNDING_UNIT;
  const rounded = rounding === "up" ? Math.ceil(units - EPS) : Math.floor(units + EPS);
  return rounded * ROUNDING_UNIT;
}

/** 차수별 1인 금액 (참고용, 원 단위 반올림) */
export function perPerson(round: SettleRound) {
  return round.attendees.length ? Math.round(round.amount / round.attendees.length) : 0;
}

/**
 * D9: 차수 금액을 그 차수 참석자 수로 똑같이 나누고, 각자 그 몫을 그 차수 결제자에게 낸다.
 * 사람별 합계를 소수점까지 더한 뒤, 끝전 기준을 최종 금액에 한 번만 적용한다.
 * 결제자 본인 몫은 보낼 금액에서 빠진다.
 */
export function settle(
  members: string[],
  rounds: SettleRound[],
  rounding: Rounding,
): Settlement {
  const defaultPayer = members[0];
  const byPair = new Map<string, Transfer>();

  rounds.forEach((r, i) => {
    if (!r.attendees.length) return;
    const payer = r.payer ?? defaultPayer;
    const share = r.amount / r.attendees.length;
    for (const person of r.attendees) {
      if (person === payer) continue;
      const key = `${person}\u0000${payer}`;
      const t = byPair.get(key) ?? { from: person, to: payer, exact: 0, amount: 0, parts: [] };
      t.exact += share;
      t.parts.push({ round: i + 1, share });
      byPair.set(key, t);
    }
  });

  // 명단 순서대로 보여 준다
  const order = (name: string) => members.indexOf(name);
  const transfers = [...byPair.values()]
    .map((t) => ({ ...t, amount: applyRounding(t.exact, rounding) }))
    .sort((a, b) => order(a.to) - order(b.to) || order(a.from) - order(b.from));

  const diff = new Map<string, number>();
  for (const t of transfers) diff.set(t.to, (diff.get(t.to) ?? 0) + t.amount - t.exact);
  const differences = [...diff.entries()].map(([payer, d]) => ({
    payer,
    amount: Math.round(d),
  }));

  return { transfers, differences };
}
