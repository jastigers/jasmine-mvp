"use client";

// S2. 차수를 결제할 때마다 장소·금액·있던 사람을 남긴다 (Figma 흐름 v2 · E 정산 추가, E2 수정)
// 있던 사람은 지난 차수 명단이 미리 들어 있다(1차는 전원). 이름을 누르면 빠지고,
// 빠진 사람을 누르면 다시 들어간다. 중간에 온 사람은 "+ 새 사람"으로 모임 명단에 더한다.

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { num, won } from "../_lib/format";
import {
  MAX_AMOUNT,
  MAX_MEMBERS,
  saveDraft,
  type Draft,
  type Round,
} from "../_lib/localStore";
import Sheet, { Chip, Field, bigButton, inputClass } from "./Sheet";

export default function RoundSheet({
  draft,
  index,
  onClose,
}: {
  draft: Draft;
  index: number | null | undefined; // undefined = 닫힘, null = 새 차수, 숫자 = 그 차수 수정
  onClose: () => void;
}) {
  const open = index !== undefined;
  const roundNo = (index ?? draft.rounds.length) + 1;
  const pad = String(roundNo).padStart(2, "0");
  return (
    <Sheet
      open={open}
      onClose={onClose}
      label={index === null ? `${pad}  ROUND` : `${pad}  EDIT`}
      title={index === null ? `${roundNo}차 정산 추가` : `${roundNo}차 수정`}
    >
      {open && <RoundForm draft={draft} index={index} onDone={onClose} />}
    </Sheet>
  );
}

function RoundForm({
  draft,
  index,
  onDone,
}: {
  draft: Draft;
  index: number | null;
  onDone: () => void;
}) {
  const editing = index === null ? null : draft.rounds[index];
  const prev = draft.rounds.at(-1);

  const [memo, setMemo] = useState(editing?.memo ?? "");
  const [amountText, setAmountText] = useState(editing ? String(editing.amount) : "");
  const [members, setMembers] = useState<string[]>(draft.members); // 중간에 온 사람까지 포함
  const [attendees, setAttendees] = useState<string[]>(
    editing
      ? editing.attendees.filter((a) => draft.members.includes(a))
      : prev
        ? prev.attendees.filter((a) => draft.members.includes(a)) // 지난 차수 사람 (D6)
        : [...draft.members], // 1차는 전원
  );
  const [adding, setAdding] = useState(false);
  const [newName, setNewName] = useState("");
  const [error, setError] = useState("");
  const [tried, setTried] = useState(false);

  const amount = Number(amountText);
  const absent = members.filter((m) => !attendees.includes(m));

  let problem = "";
  if (!amountText || amount === 0) problem = "금액을 넣어 주세요";
  else if (amount > MAX_AMOUNT) problem = `금액은 ${won(MAX_AMOUNT)}까지 넣을 수 있어요`;
  else if (attendees.length === 0) problem = "있던 사람을 1명 이상 넣어 주세요";

  // 명단 순서를 지킨다
  const ordered = (list: string[]) => members.filter((m) => list.includes(m));

  function toggle(name: string) {
    setAttendees(
      attendees.includes(name)
        ? attendees.filter((a) => a !== name)
        : ordered([...attendees, name]),
    );
  }

  function addPerson() {
    const name = newName.trim();
    if (!name) return;
    if (members.includes(name)) {
      setError("이미 있는 이름이에요. 김민수B처럼 구별해 주세요");
      return;
    }
    if (members.length >= MAX_MEMBERS) {
      setError(`사람은 최대 ${MAX_MEMBERS}명까지 넣을 수 있어요`);
      return;
    }
    setError("");
    setMembers([...members, name]);
    setAttendees([...attendees, name]);
    setNewName("");
    setAdding(false);
  }

  function save() {
    setTried(true);
    if (problem) return;
    const round: Round = { amount, memo: memo.trim(), attendees: ordered(attendees) };
    const rounds =
      index === null
        ? [...draft.rounds, round]
        : draft.rounds.map((r, i) => (i === index ? round : r));
    saveDraft({ ...draft, members, rounds });
    onDone();
  }

  function remove() {
    if (index === null) return;
    if (!confirm(`${index + 1}차를 지울까요? 뒤 차수 번호가 하나씩 당겨져요.`)) return;
    saveDraft({ ...draft, rounds: draft.rounds.filter((_, i) => i !== index) });
    onDone();
  }

  return (
    <div className="flex flex-col gap-4">
      <Field label="장소 이름">
        <Input
          className={inputClass}
          placeholder="예: 포장마차"
          value={memo}
          maxLength={50}
          onChange={(e) => setMemo(e.target.value)}
        />
      </Field>
      <Field label="금액 (원)">
        <Input
          className={`${inputClass} font-mono`}
          inputMode="numeric"
          placeholder="예: 36,000"
          // 숫자만 남기고 쉼표를 찍어 보여 준다 (1원 단위 정수)
          value={amountText ? num(Number(amountText)) : ""}
          onChange={(e) =>
            setAmountText(e.target.value.replace(/\D/g, "").replace(/^0+(?=\d)/, "").slice(0, 9))
          }
        />
      </Field>

      <div className="flex items-baseline justify-between">
        <span className="text-sm font-medium">있던 사람</span>
        <span className="font-mono text-xs text-muted-foreground">
          {attendees.length}명
          {amount > 0 && attendees.length > 0 && ` · 1인 ${num(Math.round(amount / attendees.length))}`}
        </span>
      </div>
      <div className="flex flex-wrap gap-2">
        {ordered(attendees).map((m) => (
          <Chip key={m} on onClick={() => toggle(m)} label={`${m} 빼기`}>
            {m} ✕
          </Chip>
        ))}
        {absent.map((m) => (
          <Chip key={m} on={false} onClick={() => toggle(m)} label={`${m} 다시 넣기`}>
            + {m}
          </Chip>
        ))}
        {!adding && (
          <Chip on={false} onClick={() => setAdding(true)}>
            + 새 사람
          </Chip>
        )}
      </div>
      {adding && (
        <form
          className="flex gap-2"
          onSubmit={(e) => {
            e.preventDefault();
            addPerson();
          }}
        >
          <Input
            className={`${inputClass} flex-1`}
            placeholder="중간에 온 사람 이름"
            value={newName}
            maxLength={20}
            autoFocus
            onChange={(e) => setNewName(e.target.value)}
          />
          <Button type="submit" variant="outline" className="h-11 rounded-full px-5">
            추가
          </Button>
        </form>
      )}
      <p className="text-sm text-muted-foreground">
        {index === null && prev
          ? "지난 차수에 있던 사람이 들어 있어요. 이름을 누르면 빠지고, + 를 누르면 다시 들어가요."
          : "이름을 누르면 빠지고, + 를 누르면 다시 들어가요."}
      </p>

      {error && <p className="text-sm text-destructive">{error}</p>}
      {tried && problem && <p className="text-sm text-destructive">{problem}</p>}

      <Button className={bigButton} onClick={save}>
        {index === null ? "저장" : "수정 저장"}
      </Button>
      {index !== null && (
        <Button variant="outline" className={bigButton} onClick={remove}>
          이 차수 지우기
        </Button>
      )}
    </div>
  );
}
