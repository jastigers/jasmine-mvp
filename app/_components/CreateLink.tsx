"use client";

// S6. 정산 링크를 만든다 (docs/slices.md)
// "링크 만들기"를 누르면 서버가 정산을 Supabase에 저장하고 링크 주소를 돌려준다.
// 수정 키 원래 값은 이 휴대폰의 "만든 정산 목록"에만 저장한다 (decisions.md D3).
// 계좌는 서버로 보내지 않는다 (D2-3, D11).

import { useState } from "react";
import { createSettlement } from "../_actions/createSettlement";
import ShareMessage from "./ShareMessage";
import {
  addCreated,
  draftSnapshot,
  getDeviceId,
  saveDraft,
  type Draft,
} from "../_lib/localStore";

export default function CreateLink({ draft }: { draft: Draft }) {
  const [pending, setPending] = useState(false);
  const [error, setError] = useState("");

  if (draft.rounds.length === 0) return null;

  // 상태 ③: 완료 → 링크 주소 표시
  if (draft.link) {
    const url = `${window.location.origin}/s/${draft.link.slug}`;
    const changed = draft.link.snapshot !== draftSnapshot(draft);
    return (
      <>
        <section className="flex flex-col gap-2 rounded border border-blue-600 p-4">
          <h2 className="font-semibold">링크를 만들었어요</h2>
          <a className="break-all text-blue-500 underline" href={url}>
            {url}
          </a>
          {changed && (
            <p className="text-sm text-amber-600">
              링크를 만든 뒤 바뀐 내용은 아직 링크에 반영되지 않아요
            </p>
          )}
        </section>
        <ShareMessage slug={draft.link.slug} snapshot={draft.link.snapshot} url={url} />
      </>
    );
  }

  // 링크를 만들 수 없는 이유 (상태 ①: 끝전 기준을 골라야 눌린다)
  let problem = "";
  if (!draft.members[0]?.trim()) problem = "내 이름을 먼저 적어 주세요";
  else if (draft.rounds.some((r) => r.attendees.length === 0)) problem = "참석자가 없는 차수가 있어요";
  else if (!draft.rounding) problem = "끝전 기준을 골라야 링크를 만들 수 있어요";

  async function create() {
    if (problem || pending) return;
    setPending(true);
    setError("");
    try {
      const res = await createSettlement({
        deviceId: getDeviceId(),
        title: draft.title,
        members: draft.members,
        rounds: draft.rounds,
        rounding: draft.rounding!,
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
      });
      saveDraft({ ...draft, link: { slug: res.slug, snapshot: draftSnapshot(draft) } });
    } catch {
      // 상태 ④: 인터넷 끊김 등. 입력한 내용은 휴대폰에 그대로 남아 있다.
      setError("링크를 만들지 못했어요. 인터넷 연결을 확인하고 다시 시도해 주세요");
    } finally {
      setPending(false);
    }
  }

  return (
    <section className="flex flex-col gap-2">
      <button
        className="rounded bg-blue-600 px-4 py-3 text-white disabled:bg-gray-400"
        disabled={!!problem || pending}
        onClick={create}
      >
        {/* 상태 ②: 만드는 중 */}
        {pending ? "만드는 중…" : error ? "다시 시도" : "링크 만들기"}
      </button>
      {problem && <p className="text-sm text-gray-500">{problem}</p>}
      {error && <p className="text-sm text-red-600">{error}</p>}
    </section>
  );
}
