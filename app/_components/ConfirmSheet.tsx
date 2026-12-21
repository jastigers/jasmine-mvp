"use client";

// S5·S6. 정산 확인 → 링크 만들기 (Figma 흐름 v2 · G 정산 확인)
// 차수마다 금액과 있던 사람을 한 번 더 보여 주고, 끝전 기준(D10)을 고른 뒤
// "확인하고 정산하기"를 누르면 서버에 저장하고 링크를 만든다 (D3).
// 수정 키 원래 값은 이 휴대폰의 "만든 정산 목록"에만 저장한다.

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { createSettlement } from "../_actions/createSettlement";
import { num } from "../_lib/format";
import {
  KEYS,
  addCreated,
  draftSnapshot,
  getDeviceId,
  saveDraft,
  writeString,
  type Draft,
} from "../_lib/localStore";
import { ROUNDING_UNIT, type Rounding } from "../_lib/settle";
import Sheet, { Chip, bigButton } from "./Sheet";

const HINT: Record<Rounding, string> = {
  up: "보내는 사람이 조금 더 내요",
  down: "받는 사람이 차액을 부담해요",
};

export default function ConfirmSheet({
  open,
  onClose,
  draft,
  onDone,
}: {
  open: boolean;
  onClose: () => void;
  draft: Draft;
  onDone: () => void; // 링크가 준비되면 (사람별 복사 화면으로)
}) {
  return (
    <Sheet open={open} onClose={onClose} label="CHECK" title="이대로 정산할까요?">
      {open && <ConfirmBody draft={draft} onClose={onClose} onDone={onDone} />}
    </Sheet>
  );
}

function ConfirmBody({
  draft,
  onClose,
  onDone,
}: {
  draft: Draft;
  onClose: () => void;
  onDone: () => void;
}) {
  const [rounding, setRounding] = useState<Rounding | null>(draft.rounding);
  const [pending, setPending] = useState(false);
  const [error, setError] = useState("");

  const next: Draft = { ...draft, rounding };
  const unchanged = !!draft.link && draft.link.snapshot === draftSnapshot(next);

  let problem = "";
  if (!draft.members[0]?.trim()) problem = "내 이름을 먼저 적어 주세요";
  else if (draft.rounds.length === 0) problem = "정산을 1개 이상 추가해 주세요";
  else if (draft.rounds.some((r) => r.attendees.length === 0)) problem = "있던 사람이 없는 차수가 있어요";
  else if (!rounding) problem = "끝전 기준을 골라 주세요";

  function choose(r: Rounding) {
    setRounding(r);
    writeString(KEYS.rounding, r); // 다음 정산에 미리 골라 둔다 (D10)
  }

  async function confirmAndCreate() {
    if (problem || pending || !rounding) return;
    // 링크를 만든 뒤 바뀐 것이 없으면 그 링크를 그대로 쓴다
    if (unchanged) {
      onDone();
      return;
    }
    setPending(true);
    setError("");
    try {
      const res = await createSettlement({
        deviceId: getDeviceId(),
        title: draft.title,
        members: draft.members,
        rounds: draft.rounds,
        rounding,
      });
      if (!res.ok) {
        setError(res.error);
        return;
      }
      addCreated({
        slug: res.slug,
        editKey: res.editKey,
        title: draft.title,
        createdAt: new Date().toISOString(),
        date: draft.date,
        roundCount: draft.rounds.length,
        memberCount: draft.members.length,
      });
      saveDraft({ ...next, link: { slug: res.slug, snapshot: draftSnapshot(next) } });
      onDone();
    } catch {
      // 인터넷 끊김 등. 적은 내용은 휴대폰에 그대로 남아 있다.
      setError("링크를 만들지 못했어요. 인터넷 연결을 확인하고 다시 시도해 주세요");
    } finally {
      setPending(false);
    }
  }

  return (
    <div className="flex flex-col gap-4">
      <p className="text-sm text-muted-foreground">
        {draft.title} · {draft.members.length}명 · {draft.rounds.length}차
      </p>

      <ul className="flex flex-col">
        {draft.rounds.map((r, i) => (
          <li key={i} className="flex flex-col gap-1 border-b border-border py-3">
            <div className="flex items-baseline gap-2">
              <span className="flex-1 font-medium">
                {i + 1}차{r.memo && ` ${r.memo}`}
              </span>
              <span className="text-sm text-muted-foreground">{r.attendees.length}명</span>
              <span className="font-mono">{num(r.amount)}</span>
            </div>
            {/* 그 차수에 있던 사람 */}
            <p className="text-sm text-muted-foreground">{r.attendees.join(" ") || "있던 사람 없음"}</p>
          </li>
        ))}
      </ul>

      <div className="flex items-baseline justify-between">
        <span className="text-sm font-medium">{num(ROUNDING_UNIT)}원 아래 끝전</span>
        <span className="text-sm text-muted-foreground">{rounding ? HINT[rounding] : "골라 주세요"}</span>
      </div>
      <div className="flex gap-2">
        <Chip on={rounding === "up"} onClick={() => choose("up")}>
          올림
        </Chip>
        <Chip on={rounding === "down"} onClick={() => choose("down")}>
          내림
        </Chip>
      </div>

      {draft.link && !unchanged && (
        <p className="text-sm text-muted-foreground">
          링크를 만든 뒤 내용이 바뀌어서 새 링크를 만들어요. 예전 링크는 바뀌기 전 내용 그대로예요.
        </p>
      )}
      {problem && <p className="text-sm text-muted-foreground">{problem}</p>}
      {error && <p className="text-sm text-destructive">{error}</p>}

      <Button className={bigButton} disabled={!!problem || pending} onClick={confirmAndCreate}>
        {pending ? "만드는 중…" : error ? "다시 시도" : "확인하고 정산하기"}
      </Button>
      <Button variant="outline" className={bigButton} onClick={onClose}>
        다시 볼게요
      </Button>
    </div>
  );
}
