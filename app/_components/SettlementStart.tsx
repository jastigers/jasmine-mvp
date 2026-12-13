"use client";

// S1. 정산을 시작하고 명단을 적는다
// S2. 차수를 결제할 때마다 금액과 참석자를 남긴다
// S5. 끝전 기준을 고르고 보낼 금액을 확인한다
// S6. 정산 링크를 만든다 (docs/slices.md)
// 서버·DB 없음: 모든 내용은 이 휴대폰에만 저장된다 (decisions.md D3)

import { useEffect, useState } from "react";
import {
  KEYS,
  MAX_MEMBERS,
  ensureDeviceId,
  parseDraft,
  parseRounding,
  saveDraft,
  useStoredString,
  writeString,
  type Draft,
} from "../_lib/localStore";
import Rounds from "./Rounds";
import RoundingPreview from "./Rounding";
import CreateLink from "./CreateLink";

const DUPLICATE_MSG = "이미 있는 이름이에요. 김민수B처럼 구별해 주세요";

export default function SettlementStart() {
  const rawDraft = useStoredString(KEYS.draft);
  const savedMyName = useStoredString(KEYS.myName);
  const savedRounding = useStoredString(KEYS.rounding);

  useEffect(() => {
    ensureDeviceId();
  }, []);

  // 서버에서 그릴 때와 첫 화면: 아직 휴대폰 저장소를 못 읽음
  if (rawDraft === undefined) {
    return <p className="text-sm text-gray-500">불러오는 중…</p>;
  }

  const draft = parseDraft(rawDraft);

  // 상태 ①: 진행 중인 정산 없음
  if (!draft) {
    return (
      <button
        className="rounded bg-blue-600 px-4 py-3 text-white"
        onClick={() =>
          saveDraft({
            title: "",
            members: [savedMyName ?? ""],
            rounds: [],
            // 지난번에 고른 끝전 기준을 미리 골라 둔다 (D10)
            rounding: parseRounding(savedRounding),
          })
        }
      >
        새 정산 시작
      </button>
    );
  }

  // S1 명단 적기 + S2 차수
  return (
    <div className="flex flex-col gap-8">
      <MemberForm draft={draft} />
      <Rounds draft={draft} />
      <RoundingPreview draft={draft} />
      <CreateLink draft={draft} />
      <button
        className="self-start text-sm text-gray-500 underline"
        onClick={() => {
          if (confirm("적은 명단과 차수를 지우고 처음으로 돌아갈까요?")) {
            saveDraft(null);
          }
        }}
      >
        이 정산 그만두기
      </button>
    </div>
  );
}

function MemberForm({ draft }: { draft: Draft }) {
  const [newName, setNewName] = useState("");
  const [error, setError] = useState("");

  const [myName, ...others] = draft.members;
  const isFull = draft.members.length >= MAX_MEMBERS;

  function hasName(name: string, exceptIndex: number) {
    return draft.members.some((m, i) => i !== exceptIndex && m === name);
  }

  function updateMyName(value: string) {
    const name = value.trim();
    if (name && hasName(name, 0)) {
      setError(DUPLICATE_MSG);
      return;
    }
    setError("");
    // 차수 참석자에 적힌 내 이름도 함께 바꾼다
    const rounds = draft.rounds.map((r) => ({
      ...r,
      attendees: r.attendees.map((a) => (a === myName ? value : a)),
    }));
    saveDraft({ ...draft, members: [value, ...others], rounds });
    writeString(KEYS.myName, name || null);
  }

  function addMember() {
    const name = newName.trim();
    if (!name) return;
    if (isFull) {
      setError(`참석자는 최대 ${MAX_MEMBERS}명까지 넣을 수 있어요`);
      return;
    }
    if (hasName(name, -1)) {
      setError(DUPLICATE_MSG);
      return;
    }
    setError("");
    saveDraft({ ...draft, members: [...draft.members, name] });
    setNewName("");
  }

  function removeMember(index: number) {
    setError("");
    const name = draft.members[index];
    // 명단에서 뺀 사람은 차수 참석자에서도 뺀다
    const rounds = draft.rounds.map((r) => ({
      ...r,
      attendees: r.attendees.filter((a) => a !== name),
    }));
    saveDraft({
      ...draft,
      members: draft.members.filter((_, i) => i !== index),
      rounds,
    });
  }

  return (
    <div className="flex flex-col gap-4">
      <label className="flex flex-col gap-1">
        <span className="text-sm">모임 이름</span>
        <input
          className="rounded border px-3 py-2"
          placeholder="예: 12/12 모임"
          value={draft.title}
          onChange={(e) => saveDraft({ ...draft, title: e.target.value })}
        />
      </label>

      <label className="flex flex-col gap-1">
        <span className="text-sm">내 이름 (정산을 적는 사람)</span>
        <input
          className="rounded border px-3 py-2"
          placeholder="예: 민수"
          value={myName}
          onChange={(e) => updateMyName(e.target.value)}
        />
      </label>

      <form
        className="flex gap-2"
        onSubmit={(e) => {
          e.preventDefault();
          addMember();
        }}
      >
        <input
          className="flex-1 rounded border px-3 py-2"
          placeholder="함께 온 사람 이름"
          value={newName}
          onChange={(e) => setNewName(e.target.value)}
          disabled={isFull}
        />
        <button
          type="submit"
          className="rounded bg-blue-600 px-4 py-2 text-white disabled:bg-gray-400"
          disabled={isFull}
        >
          추가
        </button>
      </form>

      {error && <p className="text-sm text-red-600">{error}</p>}
      {isFull && (
        <p className="text-sm text-gray-600">
          참석자는 최대 {MAX_MEMBERS}명까지 넣을 수 있어요
        </p>
      )}

      <div>
        <p className="text-sm font-semibold">
          명단 {draft.members.length}명
        </p>
        <ul className="mt-2 flex flex-col gap-1">
          {draft.members.map((m, i) => (
            <li
              key={`${i}-${m}`}
              className="flex items-center justify-between rounded border px-3 py-2"
            >
              <span>
                {m || "(내 이름을 적어 주세요)"}
                {i === 0 && <span className="ml-1 text-xs text-gray-500">나</span>}
              </span>
              {i > 0 && (
                <button
                  className="text-sm text-gray-500"
                  onClick={() => removeMember(i)}
                >
                  빼기
                </button>
              )}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
