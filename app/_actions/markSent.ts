"use server";

// S7. 대화방 글을 복사·공유하면 그 정산의 "처음 보낸 시각"을 한 번만 적는다 (decisions.md D4, D12)
// 링크 주소로 정산을 찾고, first_sent_at 칸만, 비어 있을 때만 채운다. 다른 칸은 바꾸지 않는다.

import { supabaseAdmin } from "../_lib/supabaseAdmin";

const SLUG = /^[A-Za-z0-9_-]{22}$/; // S6에서 만든 링크 주소 값 모양

export async function markSent(slug: string): Promise<{ ok: boolean }> {
  if (typeof slug !== "string" || !SLUG.test(slug)) return { ok: false };

  const { error } = await supabaseAdmin()
    .from("settlements")
    .update({ first_sent_at: new Date().toISOString() })
    .eq("public_slug", slug)
    .is("first_sent_at", null);

  if (error) {
    console.error("markSent failed", error.message);
    return { ok: false };
  }
  return { ok: true };
}
