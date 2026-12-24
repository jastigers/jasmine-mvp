// 휴대폰(브라우저)에만 저장하는 값들 (docs/decisions.md D3)
// 서버로 보내지 않는다.

import { useSyncExternalStore } from "react";
import type { Rounding } from "./settle";

export const KEYS = {
  deviceId: "nchasan.deviceId", // D4: 같은 결제 담당자가 다시 썼는지 볼 무작위 값
  myName: "nchasan.myName", // D7: 명단 첫 줄 (다음 정산에 미리 채움)
  draft: "nchasan.draft", // 진행 중인 정산
  rounding: "nchasan.rounding", // D10: 지난번에 고른 끝전 기준
  created: "nchasan.created", // S6: 만든 정산 목록 (링크 주소 + 수정 키)
  accounts: "nchasan.accounts", // S7·D11: 결제자 이름별 받을 계좌 (서버로 보내지 않음)
} as const;

export const MAX_MEMBERS = 30; // D6 [가정]
export const MAX_ROUNDS = 10; // D6 [가정]
export const MAX_AMOUNT = 10_000_000; // D8 [가정]

export type Round = {
  amount: number; // 1원 단위 정수
  memo: string; // 가게 이름 (선택)
  attendees: string[]; // 그 차수 참석자 이름
};

export type Draft = {
  date?: string; // 모임 날짜 "2026-12-12". 이 휴대폰에만 둔다 (서버에는 저장하지 않음) [가정]
  title: string;
  members: string[]; // members[0] = 정산을 적는 사람(내 이름)
  rounds: Round[];
  rounding: Rounding | null; // D10: 고르기 전에는 null
  link?: { slug: string; snapshot: string }; // S6: 링크를 만든 뒤. snapshot = 그때의 내용
};

/** 만든 정산 1건 (휴대폰에만 저장, D3). 수정 키는 S10·S11에서 쓴다. */
export type CreatedSettlement = {
  slug: string;
  editKey: string;
  title: string;
  createdAt: string;
  date?: string; // 모임 날짜 (지난 기록에 보여 줌)
  roundCount?: number;
  memberCount?: number;
};

export function parseCreated(raw: string | null | undefined): CreatedSettlement[] {
  try {
    const v = JSON.parse(raw ?? "[]");
    return Array.isArray(v) ? v.filter((x) => typeof x?.slug === "string") : [];
  } catch {
    return [];
  }
}

/** 링크에 저장되는 내용만 뽑는다. 링크를 만든 뒤 바뀌었는지 비교할 때 쓴다. */
export function draftSnapshot(d: Draft) {
  return JSON.stringify({ t: d.title, m: d.members, r: d.rounds, k: d.rounding });
}

/** 링크를 만들 때의 내용을 되살린다 (대화방 글을 링크와 똑같이 만들려고) */
export function readSnapshot(snapshot: string): Pick<Draft, "title" | "members" | "rounds" | "rounding"> {
  const s = JSON.parse(snapshot);
  return { title: s.t, members: s.m, rounds: s.r, rounding: s.k };
}

export function parseAccounts(raw: string | null | undefined): Record<string, string> {
  try {
    const v = JSON.parse(raw ?? "{}");
    return v && typeof v === "object" ? v : {};
  } catch {
    return {};
  }
}

export function addCreated(item: CreatedSettlement) {
  let list: CreatedSettlement[] = [];
  try {
    list = JSON.parse(window.localStorage.getItem(KEYS.created) ?? "[]");
  } catch {}
  writeString(KEYS.created, JSON.stringify([item, ...list]));
}

export function getDeviceId() {
  ensureDeviceId();
  return window.localStorage.getItem(KEYS.deviceId)!;
}

const CHANGE_EVENT = "nchasan:storage";

function subscribe(callback: () => void) {
  window.addEventListener("storage", callback); // 다른 탭에서 바뀐 경우
  window.addEventListener(CHANGE_EVENT, callback); // 이 탭에서 바뀐 경우
  return () => {
    window.removeEventListener("storage", callback);
    window.removeEventListener(CHANGE_EVENT, callback);
  };
}

/** 저장된 글자 그대로를 읽는다. 서버에서 그릴 때는 undefined (아직 모름). */
export function useStoredString(key: string): string | null | undefined {
  return useSyncExternalStore(
    subscribe,
    () => window.localStorage.getItem(key),
    () => undefined,
  );
}

export function writeString(key: string, value: string | null) {
  if (value === null) window.localStorage.removeItem(key);
  else window.localStorage.setItem(key, value);
  window.dispatchEvent(new Event(CHANGE_EVENT));
}

export function parseDraft(raw: string | null | undefined): Draft | null {
  if (!raw) return null;
  try {
    const d = JSON.parse(raw);
    if (typeof d?.title === "string" && Array.isArray(d?.members)) {
      return {
        ...d,
        rounds: Array.isArray(d.rounds) ? d.rounds : [],
        rounding: parseRounding(d.rounding),
      };
    }
  } catch {}
  return null;
}

export function parseRounding(v: unknown): Rounding | null {
  return v === "up" || v === "down" ? v : null;
}

/** 모임을 완료해 링크를 만들었고 그 뒤 바뀐 것이 없음 = 지난 기록에 그대로 남아 있음 */
export function isFinished(draft: Draft): boolean {
  return !!draft.link && draft.link.snapshot === draftSnapshot(draft);
}

export function saveDraft(draft: Draft | null) {
  writeString(KEYS.draft, draft ? JSON.stringify(draft) : null);
}

/** 기기 ID가 없으면 한 번 만든다. */
export function ensureDeviceId() {
  if (!window.localStorage.getItem(KEYS.deviceId)) {
    writeString(KEYS.deviceId, crypto.randomUUID());
  }
}
