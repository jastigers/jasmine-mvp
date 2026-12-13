"use client";

// S5. 끝전 기준을 고르고 보낼 금액을 확인한다 (docs/slices.md)
// 서버·DB 없음: 휴대폰에서 계산하고, 고른 기준은 휴대폰에 저장한다 (decisions.md D3, D10)

import { KEYS, saveDraft, writeString, type Draft } from "../_lib/localStore";
import { ROUNDING_UNIT, settle, type Rounding } from "../_lib/settle";

const won = (n: number) => `${n.toLocaleString("ko-KR")}원`;

const LABEL: Record<Rounding, string> = { up: "올림", down: "내림" };

export default function RoundingPreview({ draft }: { draft: Draft }) {
  // 참석자가 있는 차수가 하나도 없으면 아직 보여 줄 것이 없다
  if (!draft.rounds.some((r) => r.attendees.length > 0)) return null;

  function choose(rounding: Rounding) {
    saveDraft({ ...draft, rounding });
    writeString(KEYS.rounding, rounding); // 다음 정산에 미리 골라 둔다
  }

  const result = draft.rounding ? settle(draft.members, draft.rounds, draft.rounding) : null;

  return (
    <section className="flex flex-col gap-3">
      <h2 className="font-semibold">
        끝전 처리 ({ROUNDING_UNIT.toLocaleString("ko-KR")}원 단위)
      </h2>

      {/* 상태 ①: 고르기 전 (아무것도 안 골라져 있음) */}
      <div className="flex gap-2">
        {(["up", "down"] as const).map((r) => (
          <button
            key={r}
            aria-pressed={draft.rounding === r}
            className={`flex-1 rounded border px-4 py-2 ${
              draft.rounding === r ? "border-blue-600 bg-blue-600 text-white" : ""
            }`}
            onClick={() => choose(r)}
          >
            {LABEL[r]}
            <span className="block text-xs opacity-80">
              {r === "up" ? "보내는 사람이 조금 더 내요" : "받는 사람이 차액을 부담해요"}
            </span>
          </button>
        ))}
      </div>

      {!result && (
        <p className="text-sm text-gray-500">끝전 기준을 고르면 보낼 금액이 보여요</p>
      )}

      {/* 상태 ②: 사람별 보낼 금액 + 차액 한 줄 */}
      {result && (
        <div className="flex flex-col gap-2">
          <p className="text-sm font-semibold">
            보낼 금액 ({ROUNDING_UNIT.toLocaleString("ko-KR")}원 단위 {LABEL[draft.rounding!]})
          </p>
          <ul className="flex flex-col gap-1">
            {result.transfers.map((t) => (
              <li key={`${t.from}-${t.to}`} className="rounded border px-3 py-2">
                <span className="font-semibold">{t.from}</span> → {t.to}{" "}
                <span className="font-semibold">{won(t.amount)}</span>
                <span className="block text-xs text-gray-500">
                  {t.parts
                    .map((p) => `${p.round}차 ${Math.round(p.share).toLocaleString("ko-KR")}`)
                    .join(" + ")}
                </span>
              </li>
            ))}
          </ul>
          {result.differences.map((d) => (
            <p key={d.payer} className="text-sm">
              {d.amount === 0
                ? `끝전 차액이 없어요`
                : d.amount > 0
                  ? `올림으로 생긴 차액 ${won(d.amount)}은 받는 사람(${d.payer})에게 갑니다`
                  : `내림으로 생긴 차액 ${won(-d.amount)}은 받는 사람(${d.payer})이 부담합니다`}
            </p>
          ))}
        </div>
      )}
    </section>
  );
}
