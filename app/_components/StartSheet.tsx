"use client";

// S1. 정산을 시작하고 명단을 적는다 (Figma 흐름 v2 · C 모임 시작)
// 날짜, 제목, 카드 색, 사람 이름을 적는다. 첫 번째 이름이 "나"(정산을 적는 사람, 결제자)다.
// 메인 카드를 누르면 같은 창으로 고치고, 정산을 통째로 지울 수도 있다.

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { CARD_COLORS, COLOR_KEYS, type CardColor } from "../_lib/colors";
import { defaultTitle, todayIso } from "../_lib/format";
import {
  KEYS,
  MAX_MEMBERS,
  parseRounding,
  saveDraft,
  writeString,
  type Draft,
} from "../_lib/localStore";
import Sheet, { Chip, Field, bigButton, inputClass } from "./Sheet";

const DUPLICATE_MSG = "이미 있는 이름이에요. 김민수B처럼 구별해 주세요";

export default function StartSheet({
  open,
  onClose,
  draft,
  savedMyName,
  savedRounding,
}: {
  open: boolean;
  onClose: () => void;
  draft: Draft | null; // null = 새 모임
  savedMyName: string | null | undefined;
  savedRounding: string | null | undefined;
}) {
  return (
    <Sheet
      open={open}
      onClose={onClose}
      label={draft ? "01  EDIT" : "01  NEW"}
      title={draft ? "모임 정보" : "모임 시작"}
    >
      {/* 열 때마다 처음 값으로 다시 채운다 */}
      {open && (
        <StartForm
          draft={draft}
          savedMyName={savedMyName}
          savedRounding={savedRounding}
          onDone={onClose}
        />
      )}
    </Sheet>
  );
}

function StartForm({
  draft,
  savedMyName,
  savedRounding,
  onDone,
}: {
  draft: Draft | null;
  savedMyName: string | null | undefined;
  savedRounding: string | null | undefined;
  onDone: () => void;
}) {
  const [date, setDate] = useState(draft?.date ?? todayIso());
  const [title, setTitle] = useState(draft?.title ?? "");
  const [color, setColor] = useState<CardColor>(draft?.color ?? "plum");
  const [members, setMembers] = useState<string[]>(
    draft ? draft.members : savedMyName?.trim() ? [savedMyName.trim()] : [],
  );
  const [newName, setNewName] = useState("");
  const [error, setError] = useState("");

  const isFull = members.length >= MAX_MEMBERS;
  const hasRounds = (draft?.rounds.length ?? 0) > 0;

  function add() {
    const name = newName.trim();
    if (!name) return;
    if (isFull) return setError(`사람은 최대 ${MAX_MEMBERS}명까지 넣을 수 있어요`);
    if (members.includes(name)) return setError(DUPLICATE_MSG);
    setError("");
    setMembers([...members, name]);
    setNewName("");
  }

  function remove(i: number) {
    setError("");
    setMembers(members.filter((_, j) => j !== i));
  }

  function save() {
    // 칸에 적고 "추가"를 안 누른 이름도 넣어 준다
    const pending = newName.trim();
    let list = members;
    if (pending) {
      if (members.includes(pending)) return setError(DUPLICATE_MSG);
      if (isFull) return setError(`사람은 최대 ${MAX_MEMBERS}명까지 넣을 수 있어요`);
      list = [...members, pending];
    }
    if (list.length === 0) return setError("내 이름을 먼저 적어 주세요");

    const finalTitle = title.trim() || defaultTitle(date);
    if (draft) {
      // 명단에서 뺀 사람은 차수 참석자에서도 뺀다
      const rounds = draft.rounds.map((r) => ({
        ...r,
        attendees: r.attendees.filter((a) => list.includes(a)),
      }));
      saveDraft({ ...draft, date, title: finalTitle, color, members: list, rounds });
    } else {
      saveDraft({
        date,
        title: finalTitle,
        color,
        members: list,
        rounds: [],
        rounding: parseRounding(savedRounding), // 지난번 끝전 기준 (D10)
      });
    }
    writeString(KEYS.myName, list[0]); // 다음 정산에 미리 채운다 (D7)
    onDone();
  }

  const askingMe = members.length === 0;

  return (
    <div className="flex flex-col gap-4">
      <Field label="날짜">
        <Input
          type="date"
          className={inputClass}
          value={date}
          onChange={(e) => setDate(e.target.value)}
        />
      </Field>
      <Field label="제목">
        <Input
          className={inputClass}
          placeholder={defaultTitle(date)}
          value={title}
          maxLength={50}
          onChange={(e) => setTitle(e.target.value)}
        />
      </Field>

      <Field label="카드 색">
        <div className="flex gap-2.5" role="radiogroup" aria-label="카드 색">
          {COLOR_KEYS.map((k) => (
            <button
              key={k}
              type="button"
              role="radio"
              aria-checked={color === k}
              aria-label={CARD_COLORS[k].name}
              onClick={() => setColor(k)}
              className={`size-10 rounded-full ring-offset-2 ring-offset-card ${
                color === k ? "ring-2 ring-foreground" : ""
              }`}
              style={{ background: CARD_COLORS[k].bg }}
            />
          ))}
        </div>
      </Field>

      <form
        className="flex items-end gap-2"
        onSubmit={(e) => {
          e.preventDefault();
          add();
        }}
      >
        <div className="flex-1">
          <Field label={askingMe ? "내 이름 (정산을 적는 사람)" : "함께 온 사람"}>
            <Input
              className={inputClass}
              placeholder={askingMe ? "예: 민수" : "이름 입력"}
              value={newName}
              maxLength={20}
              disabled={isFull}
              onChange={(e) => setNewName(e.target.value)}
            />
          </Field>
        </div>
        <Button type="submit" variant="outline" className="h-11 rounded-full px-5" disabled={isFull}>
          추가
        </Button>
      </form>

      {members.length > 0 && (
        <div className="flex flex-wrap gap-2">
          {members.map((m, i) =>
            // "나"는 차수를 적은 뒤에는 뺄 수 없다 (결제자가 바뀌기 때문)
            i === 0 && hasRounds ? (
              <Chip key={m} on>
                {m} (나)
              </Chip>
            ) : (
              <Chip key={m} on={i === 0} onClick={() => remove(i)} label={`${m} 빼기`}>
                {m}
                {i === 0 ? " (나)" : ""} ✕
              </Chip>
            ),
          )}
        </div>
      )}
      <p className="text-sm text-muted-foreground">
        {members.length}명 · 최대 {MAX_MEMBERS}명. 이름을 누르면 빠져요.
      </p>

      {error && <p className="text-sm text-destructive">{error}</p>}

      <Button className={bigButton} onClick={save}>
        {draft ? "저장" : "시작하기"}
      </Button>
      {draft && (
        <button
          className="self-center text-sm text-destructive underline underline-offset-4"
          onClick={() => {
            if (confirm("이 모임과 적은 정산을 모두 지울까요? 되돌릴 수 없어요.")) {
              saveDraft(null);
              onDone();
            }
          }}
        >
          이 정산 지우기
        </button>
      )}
    </div>
  );
}
