// 토스 미니앱용 platform (웹용은 app/_lib/platform.ts). 같은 이름을 같은 모양으로 내보낸다.

import { Clipboard, Share, graniteEvent } from "@apps-in-toss/web-framework";
import { useEffect, useRef } from "react";
import type { CreateInput, CreateResult } from "@/app/_actions/createSettlement";
import type { ReadResult } from "@/app/_lib/readSettlement";

const APP_NAME = "n-jungsan"; // apps-in-toss.config.ts의 appName과 같아야 한다
// 내 컴퓨터에서 만들 때는 내 컴퓨터의 서버를, 올릴 파일은 실제 서버를 쓴다
const SERVER = import.meta.env.DEV ? "http://localhost:3000" : "https://jasmine-mvp.vercel.app";
const API = `${SERVER}/api/toss/settlements`;

export const SHOW_BACK = false; // 토스 위쪽 막대에 뒤로 가기가 이미 있다
export const REASONS_IN_FULL_MESSAGE = true; // 링크를 못 여는 사람도 이유를 알 수 있게 (D14)

export async function createSettlement(input: CreateInput): Promise<CreateResult> {
  const res = await fetch(API, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(input),
  });
  return res.json();
}

export async function markSent(slug: string): Promise<{ ok: boolean }> {
  const res = await fetch(`${API}/${encodeURIComponent(slug)}/sent`, { method: "POST" });
  return res.json();
}

export async function readShared(slug: string): Promise<ReadResult> {
  const res = await fetch(`${API}/${encodeURIComponent(slug)}`);
  if (!res.ok && res.status !== 404) throw new Error(`HTTP ${res.status}`);
  return res.json();
}

export async function copyText(text: string): Promise<boolean> {
  try {
    await Clipboard.setText(text);
    return true;
  } catch {
    return false; // 복사 권한을 거절한 경우
  }
}

/** 토스 링크 (D14). 첫 화면에 s·p를 붙여 보내고, 열릴 때 main.tsx가 읽는다 */
export function shareLink(slug: string, person?: string): Promise<string> {
  const q = new URLSearchParams({ s: slug });
  if (person) q.set("p", person);
  return Share.createLink({ path: `intoss://${APP_NAME}?${q}` });
}

export const viewHref = (slug: string) => `#/s/${slug}`;

export const canShare = () => true;
export const shareText = (text: string) => Share.sendMessage({ message: text });

/** 창이 열려 있으면 토스 뒤로 가기가 앱 대신 창을 닫는다 */
export function useBackToClose(open: boolean, onClose: () => void) {
  const latest = useRef(onClose);
  useEffect(() => {
    latest.current = onClose;
  });
  useEffect(() => {
    if (!open) return;
    return graniteEvent.addEventListener("backEvent", { onEvent: () => latest.current() });
  }, [open]);
}
