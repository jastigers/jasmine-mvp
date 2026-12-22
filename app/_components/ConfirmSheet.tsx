"use client";

// S5·S6. 정산 확인 → 링크 만들기 (docs/design.md 6-8 ReceiptSection, 6-9 LineItem)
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
import { Chip, LineItem, ReceiptSection, TotalLine } from "./parts";
import Sheet from "./Sheet";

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
    <Sheet open={open} onClose={onClose} title="이대로 정산할까요?">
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

  const total = draft.rounds.reduce((sum, r) => sum + r.amount, 0);

  return (
    <div className="flex flex-col gap-6">
      <ReceiptSection title={draft.title || "모임"} aside={`${draft.members.length}명 · ${draft.rounds.length}차`}>
        {draft.rounds.map((r, i) => (
          <LineItem
            key={i}
            label={`${i + 1}차${r.memo ? ` · ${r.memo}` : ""} (${r.attendees.length}명)`}
            note={r.attendees.join(" ") || "있던 사람이 없어요"}
            amount={r.amount}
          />
        ))}
        <TotalLine label="총 결제" amount={total} />
      </ReceiptSection>

      <ReceiptSection title={`${num(ROUNDING_UNIT)}원 아래 끝전`} aside={rounding ? HINT[rounding] : "골라 주세요"}>
        <div className="flex gap-2 pt-4">
          {(["up", "down"] as const).map((k) => (
            <Chip key={k} on={rounding === k} mark={rounding === k} onClick={() => choose(k)}>
              {k === "up" ? "올림" : "내림"}
            </Chip>
          ))}
        </div>
      </ReceiptSection>

      {draft.link && !unchanged && (
        <p className="text-label text-muted-foreground">
          링크를 만든 뒤 내용이 바뀌어서 새 링크를 만들어요. 예전 링크는 바뀌기 전 내용 그대로예요.
        </p>
      )}

      <div className="flex flex-col gap-2">
        {problem && <p className="text-label text-foreground">{problem}</p>}
        {error && <p className="text-label text-foreground">{error}</p>}
        <Button className="w-full" disabled={!!problem || pending} onClick={confirmAndCreate}>
          {pending ? "만드는 중…" : error ? "다시 시도" : "확인하고 정산하기"}
        </Button>
        <Button variant="secondary" className="w-full" onClick={onClose}>
          다시 볼게요
        </Button>
      </div>
    </div>
  );
}
