"use client";

// S7. 대화방 글을 복사해 보낸다 (docs/slices.md)
// 글 = 받는 사람별 보낼 금액 + 끝전 기준·차액 + 링크 + 결제자별 계좌 (decisions.md D2, D10, D11)
// 계좌는 이 휴대폰에만 저장하고 서버로 보내지 않는다.
// 복사·공유하면 서버에 "처음 보낸 시각"을 한 번만 남긴다 (D4).

import { useState } from "react";
import { markSent } from "../_actions/markSent";
import {
  KEYS,
  parseAccounts,
  readSnapshot,
  useStoredString,
  writeString,
} from "../_lib/localStore";
import { ROUNDING_UNIT, settle } from "../_lib/settle";

const num = (n: number) => n.toLocaleString("ko-KR");

export default function ShareMessage({
  slug,
  snapshot,
  url,
}: {
  slug: string;
  snapshot: string;
  url: string;
}) {
  const accounts = parseAccounts(useStoredString(KEYS.accounts));
  const [notice, setNotice] = useState("");

  // 링크를 만들 때의 내용으로 계산한다 (링크 페이지와 금액이 같도록)
  const s = readSnapshot(snapshot);
  const rounding = s.rounding ?? "up";
  const { transfers, differences } = settle(s.members, s.rounds, rounding);
  const payers = [...new Set(transfers.map((t) => t.to))];
  const label = rounding === "up" ? "올림" : "내림";

  const lines: string[] = [];
  lines.push(`[${s.title.trim() || "모임"} 정산] 보낼 금액 (${num(ROUNDING_UNIT)}원 단위 ${label})`);
  for (const payer of payers) {
    const list = transfers
      .filter((t) => t.to === payer)
      .map((t) => `${t.from} ${num(t.amount)}`)
      .join(" / ");
    lines.push(`${payer}에게: ${list}`);
  }
  for (const d of differences) {
    if (d.amount > 0) lines.push(`(올림으로 생긴 차액 ${num(d.amount)}원은 ${d.payer}에게 갑니다)`);
    if (d.amount < 0) lines.push(`(내림으로 생긴 차액 ${num(-d.amount)}원은 ${d.payer} 부담)`);
  }
  lines.push(`차수별 근거 보기: ${url}`);
  for (const payer of payers) {
    const acc = accounts[payer]?.trim();
    if (acc) lines.push(`${payer} 계좌: ${acc}`);
  }
  const text = lines.join("\n");

  function setAccount(payer: string, value: string) {
    writeString(KEYS.accounts, JSON.stringify({ ...accounts, [payer]: value }));
  }

  function recordSent() {
    // 기록이 실패해도 보내는 일은 막지 않는다
    markSent(slug).catch(() => {});
  }

  async function copy() {
    let copied = false;
    try {
      await navigator.clipboard.writeText(text);
      copied = true;
    } catch {
      copied = copyFallback(text); // 클립보드 기능이 막힌 브라우저용 예비 방법
    }
    if (copied) {
      setNotice("복사했어요. 단체 대화방에 붙여 넣어 주세요");
      recordSent();
    } else {
      setNotice("복사하지 못했어요. 글을 길게 눌러 직접 복사해 주세요");
    }
  }

  async function share() {
    try {
      await navigator.share({ text });
      recordSent();
    } catch {
      // 공유 창을 닫은 경우: 보낸 것으로 치지 않는다
    }
  }

  const canShare = typeof navigator !== "undefined" && typeof navigator.share === "function";

  return (
    <section className="flex flex-col gap-3">
      <h2 className="font-semibold">대화방에 보낼 글</h2>

      {/* 상태 ①: 받을 계좌 (선택, 지난번 계좌가 미리 채워짐) */}
      {payers.map((payer) => (
        <label key={payer} className="flex flex-col gap-1">
          <span className="text-sm">{payer} 받을 계좌 (선택)</span>
          <input
            className="rounded border px-3 py-2"
            placeholder="예: 카카오뱅크 0000-00-0000000"
            value={accounts[payer] ?? ""}
            onChange={(e) => setAccount(payer, e.target.value)}
          />
        </label>
      ))}

      {/* 상태 ②: 대화방 글 미리보기 */}
      <pre className="whitespace-pre-wrap break-all rounded border p-3 text-sm">{text}</pre>

      {/* 상태 ③: 복사 / 공유 */}
      <div className="flex gap-2">
        <button className="flex-1 rounded bg-blue-600 px-4 py-3 text-white" onClick={copy}>
          복사
        </button>
        {canShare && (
          <button className="flex-1 rounded border px-4 py-3" onClick={share}>
            공유
          </button>
        )}
      </div>
      {notice && <p className="text-sm text-gray-500">{notice}</p>}
    </section>
  );
}

/** navigator.clipboard를 못 쓸 때: 숨긴 입력칸에 글을 넣고 선택해서 복사한다 */
function copyFallback(text: string) {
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
