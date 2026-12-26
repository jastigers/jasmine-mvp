import "server-only";

// 링크 주소로 정산 1건을 읽는다. 웹 링크 페이지와 토스용 주소(app/api/toss)가 같이 쓴다.
// 화면에 필요한 칸만 돌려준다. 기기 ID와 수정 키는 밖으로 내보내지 않는다.

import type { Rounding } from "./settle";
import { supabaseAdmin } from "./supabaseAdmin";

const SLUG = /^[A-Za-z0-9_-]{22}$/;

export type SharedRound = {
  position: number;
  amount: number;
  memo: string;
  attendees: string[];
  payer: string;
};

export type SharedSettlement = {
  title: string;
  members: string[];
  rounding: Rounding;
  updated_at: string;
  rounds: SharedRound[];
};

type Row = Omit<SharedSettlement, "rounds"> & {
  id: string;
  deleted_at?: string | null; // S11에서 생기는 칸
};

export type ReadResult =
  | { status: "ok"; settlement: SharedSettlement }
  | { status: "not-found" }
  | { status: "deleted" };

export async function readSettlement(slug: string): Promise<ReadResult> {
  if (!SLUG.test(slug)) return { status: "not-found" };

  const db = supabaseAdmin();
  const { data: s } = await db.from("settlements").select("*").eq("public_slug", slug).maybeSingle<Row>();
  if (!s) return { status: "not-found" };
  if (s.deleted_at) return { status: "deleted" };

  const { data: rounds } = await db
    .from("rounds")
    .select("position, amount, memo, attendees, payer")
    .eq("settlement_id", s.id)
    .order("position")
    .returns<SharedRound[]>();

  // 열람 수 +1 (D4). 실패해도 페이지는 보여 준다.
  await db.rpc("increment_view", { p_slug: slug }).then(
    () => {},
    () => {},
  );

  return {
    status: "ok",
    settlement: {
      title: s.title,
      members: s.members,
      rounding: s.rounding,
      updated_at: s.updated_at,
      rounds: rounds ?? [],
    },
  };
}
