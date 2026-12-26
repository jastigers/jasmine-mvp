// S7. 대화방에 보낼 글 (decisions.md D2, D10, D11)
// 링크를 만들 때의 내용(snapshot)으로 계산한다. 그래야 링크 페이지와 금액이 같다.
// 계좌는 이 휴대폰에만 있고 서버로 보내지 않는다.

import { num } from "./format";
import type { Draft } from "./localStore";
import { ROUNDING_UNIT, settle, type Transfer } from "./settle";

type Snap = Pick<Draft, "title" | "members" | "rounds" | "rounding">;

export function settleSnapshot(s: Snap) {
  const rounding = s.rounding ?? "up";
  const result = settle(s.members, s.rounds, rounding);
  const label = `${num(ROUNDING_UNIT)}원 단위 ${rounding === "up" ? "올림" : "내림"}`;
  return { ...result, rounding, label, title: s.title.trim() || "모임" };
}

/** 근거 한 줄: "1차 삼겹살집 17,143 + 2차 맥주집 15,000" */
export function partsText(t: Transfer, s: Snap) {
  return t.parts
    .map((p) => {
      const memo = s.rounds[p.round - 1]?.memo?.trim();
      return `${p.round}차${memo ? ` ${memo}` : ""} ${num(Math.round(p.share))}`;
    })
    .join(" + ");
}

/** 한 사람에게 보낼 글. url은 그 사람 금액이 바로 보이는 링크 */
export function personMessage(t: Transfer, s: Snap, url: string, accounts: Record<string, string>) {
  const r = settleSnapshot(s);
  const lines = [
    `[${r.title} 정산] ${t.from} → ${t.to} ${num(t.amount)}원`,
    `${partsText(t, s)} (${r.label})`,
    `내 근거 보기: ${url}`,
  ];
  const acc = accounts[t.to]?.trim();
  if (acc) lines.push(`${t.to} 계좌: ${acc}`);
  return lines.join("\n");
}

/** 모두에게 한 번에 보낼 글. withReasons면 사람마다 한 줄씩 이유까지 적는다 (토스, D14) */
export function fullMessage(s: Snap, url: string, accounts: Record<string, string>, withReasons = false) {
  const r = settleSnapshot(s);
  const payers = [...new Set(r.transfers.map((t) => t.to))];
  const lines = [`[${r.title} 정산] 보낼 금액 (${r.label})`];
  for (const payer of payers) {
    const list = r.transfers.filter((t) => t.to === payer);
    if (withReasons) {
      lines.push(`${payer}에게`);
      for (const t of list) lines.push(`- ${t.from} ${num(t.amount)}원 = ${partsText(t, s)}`);
    } else {
      lines.push(`${payer}에게: ${list.map((t) => `${t.from} ${num(t.amount)}`).join(" / ")}`);
    }
  }
  for (const d of r.differences) {
    if (d.amount > 0) lines.push(`(올림으로 생긴 차액 ${num(d.amount)}원은 ${d.payer}에게 갑니다)`);
    if (d.amount < 0) lines.push(`(내림으로 생긴 차액 ${num(-d.amount)}원은 ${d.payer} 부담)`);
  }
  lines.push(`차수별 근거 보기: ${url}`);
  for (const payer of payers) {
    const acc = accounts[payer]?.trim();
    if (acc) lines.push(`${payer} 계좌: ${acc}`);
  }
  return lines.join("\n");
}

/** 클립보드에 복사. 막힌 브라우저에서는 숨긴 입력칸으로 한 번 더 시도한다 */
export async function copyText(text: string) {
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch {
    const el = document.createElement("textarea");
    el.value = text;
    el.setAttribute("readonly", "");
    el.style.position = "fixed";
    el.style.opacity = "0";
    document.body.appendChild(el);
    el.select();
    let ok = false;
    try {
      ok = document.execCommand("copy");
    } catch {
      ok = false;
    }
    document.body.removeChild(el);
    return ok;
  }
}
