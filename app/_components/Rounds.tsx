"use client";

// S2. 차수를 결제할 때마다 금액과 참석자를 남긴다 (docs/slices.md)
// 서버·DB 없음: 차수는 이 휴대폰의 진행 중인 정산에 저장된다 (decisions.md D3)

import { useState } from "react";
import {
  MAX_AMOUNT,
  MAX_ROUNDS,
  saveDraft,
  type Draft,
  type Round,
} from "../_lib/localStore";

const won = (n: number) => `${n.toLocaleString("ko-KR")}원`;

type Editing = {
  index: number | null; // null = 새 차수
  amount: string;
  memo: string;
  attendees: string[];
};

export default function Rounds({ draft }: { draft: Draft }) {
  const [editing, setEditing] = useState<Editing | null>(null);

  const myName = draft.members[0]?.trim() ?? "";
  const isFull = draft.rounds.length >= MAX_ROUNDS;
  const nextNo = draft.rounds.length + 1;

  function startNew() {
    const prev = draft.rounds.at(-1);
    // 1차는 전원, 2차부터는 직전 차수 참석자를 미리 체크 (D6)
    const attendees = prev
      ? prev.attendees.filter((a) => draft.members.includes(a))
      : [...draft.members];
    setEditing({ index: null, amount: "", memo: "", attendees });
  }

  function startEdit(index: number) {
    const r = draft.rounds[index];
    setEditing({
      index,
      amount: String(r.amount),
      memo: r.memo,
      attendees: r.attendees.filter((a) => draft.members.includes(a)),
    });
  }

  if (editing) {
    return (
      <RoundForm
        draft={draft}
        editing={editing}
        setEditing={setEditing}
        onDone={() => setEditing(null)}
      />
    );
  }

  return (
    <section className="flex flex-col gap-3">
      <h2 className="font-semibold">차수 {draft.rounds.length}개</h2>

      {/* 상태 ③: 차수 목록 */}
      <ul className="flex flex-col gap-1">
        {draft.rounds.map((r, i) => (
          <li key={i}>
            <button
              className="w-full rounded border px-3 py-2 text-left"
              onClick={() => startEdit(i)}
            >
              {i + 1}차 {won(r.amount)} · {r.attendees.length}명 ·{" "}
              {r.attendees.length > 0
                ? `1인 ${won(Math.round(r.amount / r.attendees.length))}`
                : "참석자를 체크해 주세요"}
              {r.memo && (
                <span className="ml-1 text-sm text-gray-500">({r.memo})</span>
              )}
            </button>
          </li>
        ))}
      </ul>

      {/* 상태 ①: 차수 추가 / 상태 ⑤: 10개 한도 */}
      {isFull ? (
        <p className="text-sm text-gray-600">
          차수는 최대 {MAX_ROUNDS}개까지 넣을 수 있어요
        </p>
      ) : !myName ? (
        <p className="text-sm text-gray-600">내 이름을 먼저 적어 주세요</p>
      ) : (
        <button
          className="self-start rounded bg-blue-600 px-4 py-2 text-white"
          onClick={startNew}
        >
          {nextNo}차 추가
        </button>
      )}
    </section>
  );
}

function RoundForm({
  draft,
  editing,
  setEditing,
  onDone,
}: {
  draft: Draft;
  editing: Editing;
  setEditing: (e: Editing) => void;
  onDone: () => void;
}) {
  const roundNo = (editing.index ?? draft.rounds.length) + 1;
  const amount = Number(editing.amount);

  // 상태 ④: 저장할 수 없는 이유 (D8)
  let problem = "";
  if (!editing.amount || amount === 0) problem = "금액을 넣어 주세요";
  else if (amount > MAX_AMOUNT) problem = `금액은 ${won(MAX_AMOUNT)}까지 넣을 수 있어요`;
  else if (editing.attendees.length === 0) problem = "참석자를 1명 이상 체크해 주세요";

  function toggle(name: string) {
    const has = editing.attendees.includes(name);
    setEditing({
      ...editing,
      // 명단 순서를 유지한다
      attendees: draft.members.filter((m) =>
        m === name ? !has : editing.attendees.includes(m),
      ),
    });
  }

  function save() {
    if (problem) return;
    const round: Round = {
      amount,
      memo: editing.memo.trim(),
      attendees: editing.attendees,
    };
    const rounds =
      editing.index === null
        ? [...draft.rounds, round]
        : draft.rounds.map((r, i) => (i === editing.index ? round : r));
    saveDraft({ ...draft, rounds });
    onDone();
  }

  function remove() {
    if (editing.index === null) return;
    if (!confirm(`${roundNo}차를 지울까요?`)) return;
    saveDraft({
      ...draft,
      rounds: draft.rounds.filter((_, i) => i !== editing.index),
    });
    onDone();
  }

  return (
    <section className="flex flex-col gap-3 rounded border p-4">
      <h2 className="font-semibold">
        {roundNo}차 {editing.index === null ? "추가" : "고치기"}
      </h2>

      <label className="flex flex-col gap-1">
        <span className="text-sm">금액 (원)</span>
        <input
          className="rounded border px-3 py-2"
          inputMode="numeric"
          placeholder="예: 120000"
          value={editing.amount}
          onChange={(e) =>
            setEditing({
              ...editing,
              // 숫자만 남긴다 (1원 단위 정수)
              amount: e.target.value.replace(/\D/g, "").replace(/^0+(?=\d)/, ""),
            })
          }
          autoFocus
        />
        {amount > 0 && <span className="text-sm text-gray-500">{won(amount)}</span>}
      </label>

      <label className="flex flex-col gap-1">
        <span className="text-sm">가게 메모 (선택)</span>
        <input
          className="rounded border px-3 py-2"
          placeholder="예: 고깃집"
          value={editing.memo}
          onChange={(e) => setEditing({ ...editing, memo: e.target.value })}
        />
      </label>

      <fieldset className="flex flex-col gap-1">
        <legend className="text-sm">
          참석자 {editing.attendees.length}명 (빠진 사람은 체크 해제)
        </legend>
        {draft.members.map((m, i) => (
          <label key={`${i}-${m}`} className="flex items-center gap-2 py-1">
            <input
              type="checkbox"
              checked={editing.attendees.includes(m)}
              onChange={() => toggle(m)}
            />
            {m}
            {i === 0 && <span className="text-xs text-gray-500">나</span>}
          </label>
        ))}
      </fieldset>

      {problem && <p className="text-sm text-red-600">{problem}</p>}

      <div className="flex gap-2">
        <button
          className="rounded bg-blue-600 px-4 py-2 text-white disabled:bg-gray-400"
          disabled={!!problem}
          onClick={save}
        >
          저장
        </button>
        <button className="rounded border px-4 py-2" onClick={onDone}>
          취소
        </button>
        {editing.index !== null && (
          <button className="ml-auto text-sm text-red-600" onClick={remove}>
            이 차수 지우기
          </button>
        )}
      </div>
    </section>
  );
}
