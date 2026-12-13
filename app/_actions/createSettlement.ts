"use server";

// S6. 정산 링크를 만든다 (docs/slices.md)
// 휴대폰에서 받은 정산을 서버에서 다시 확인하고, 링크 주소와 수정 키를 만들어 저장한다.
// 로그인이 없으므로(D1) 누구나 이 함수를 부를 수 있다. 그래서 받은 값은 모두 다시 확인한다.

import { createHash, randomBytes } from "node:crypto";
import { supabaseAdmin } from "../_lib/supabaseAdmin";

const MAX_MEMBERS = 30;
const MAX_ROUNDS = 10;
const MAX_AMOUNT = 10_000_000;
const MAX_NAME = 20;
const MAX_TEXT = 50;

export type CreateInput = {
  deviceId: string;
  title: string;
  members: string[];
  rounds: { amount: number; memo: string; attendees: string[] }[];
  rounding: string;
};

export type CreateResult =
  | { ok: true; slug: string; editKey: string }
  | { ok: false; error: string };

const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

function check(input: CreateInput): string | null {
  if (!input || typeof input !== "object") return "보낸 내용이 올바르지 않아요";
  if (typeof input.deviceId !== "string" || !UUID.test(input.deviceId)) return "기기 ID가 올바르지 않아요";
  if (typeof input.title !== "string" || input.title.trim().length > MAX_TEXT) return `모임 이름은 ${MAX_TEXT}자까지예요`;
  if (input.rounding !== "up" && input.rounding !== "down") return "끝전 기준을 골라 주세요";

  const m = input.members;
  if (!Array.isArray(m) || m.length < 1 || m.length > MAX_MEMBERS) return `명단은 1~${MAX_MEMBERS}명이어야 해요`;
  for (const name of m) {
    if (typeof name !== "string" || !name.trim()) return "빈 이름이 있어요";
    if (name.trim().length > MAX_NAME) return `이름은 ${MAX_NAME}자까지예요`;
  }
  if (new Set(m.map((n) => n.trim())).size !== m.length) return "같은 이름이 있어요";

  const r = input.rounds;
  if (!Array.isArray(r) || r.length < 1 || r.length > MAX_ROUNDS) return `차수는 1~${MAX_ROUNDS}개여야 해요`;
  for (const [i, round] of r.entries()) {
    const no = `${i + 1}차`;
    if (!Number.isInteger(round?.amount) || round.amount < 1 || round.amount > MAX_AMOUNT) {
      return `${no} 금액은 1원~1,000만 원이어야 해요`;
    }
    if (typeof round.memo !== "string" || round.memo.trim().length > MAX_TEXT) return `${no} 메모는 ${MAX_TEXT}자까지예요`;
    const a = round.attendees;
    if (!Array.isArray(a) || a.length < 1) return `${no} 참석자가 없어요`;
    if (new Set(a).size !== a.length) return `${no} 참석자가 겹쳐요`;
    if (!a.every((name) => typeof name === "string" && m.includes(name))) return `${no} 참석자가 명단에 없어요`;
  }
  return null;
}

export async function createSettlement(input: CreateInput): Promise<CreateResult> {
  const problem = check(input);
  if (problem) return { ok: false, error: problem };

  const members = input.members.map((n) => n.trim());
  const payer = members[0]; // D13: 결제자를 바꾸는 건 S4에서

  // 추측할 수 없는 링크 주소 값과 수정 키
  const slug = randomBytes(16).toString("base64url");
  const editKey = randomBytes(32).toString("base64url");
  const editKeyHash = createHash("sha256").update(editKey).digest("hex");

  const { error } = await supabaseAdmin().rpc("create_settlement", {
    p_settlement: {
      public_slug: slug,
      edit_key_hash: editKeyHash,
      device_id: input.deviceId,
      title: input.title.trim(),
      members,
      rounding: input.rounding,
    },
    p_rounds: input.rounds.map((r, i) => ({
      position: i + 1,
      amount: r.amount,
      memo: r.memo.trim(),
      attendees: r.attendees.map((n) => n.trim()),
      payer,
    })),
  });

  if (error) {
    console.error("create_settlement failed", error.message);
    return { ok: false, error: "저장하지 못했어요. 잠시 뒤 다시 시도해 주세요" };
  }

  // 원래 수정 키는 이 응답으로 휴대폰에만 간다 (서버에는 바꾼 값만 남는다)
  return { ok: true, slug, editKey };
}
