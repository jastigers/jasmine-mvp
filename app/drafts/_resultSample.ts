// 정산 완료 시안 A·B가 함께 쓰는 예시와 복사 동작.
// 글 내용은 진짜 화면과 같은 함수(app/_lib/message.ts)로 만든다.
// 시안이라 서버에 "처음 보낸 시각"을 남기지 않는다 (지표에 들어가지 않음).

import { useState } from "react";
import { toast } from "sonner";
import { copyText, settleSnapshot } from "../_lib/message";
import { YEAR_END } from "./seed/examples";

export const SNAP = {
  title: YEAR_END.title,
  members: YEAR_END.members,
  rounds: YEAR_END.rounds,
  rounding: YEAR_END.rounding,
};
export const RESULT = settleSnapshot(SNAP);
export const PAYER = RESULT.transfers[0].to; // 예시는 결제한 사람이 1명
export const URL = `https://jasmine-mvp.vercel.app/s/${YEAR_END.slug}`;
export const ACCOUNT = "카카오뱅크 0000-00-0000000"; // 지어낸 계좌

// 두 시안은 핵심 버튼이 화면 아래에 붙어 있어서, 알림이 버튼을 가리지 않게 위에 띄운다.
// id를 같게 해서 연달아 복사해도 알림이 쌓이지 않는다.
const TOAST = { id: "copy", position: "top-center" } as const;

export function useCopied() {
  const [copied, setCopied] = useState<string[]>([]);
  async function copy(key: string, text: string, who: string) {
    const ok = await copyText(text);
    if (ok) {
      setCopied((c) => (c.includes(key) ? c : [...c, key]));
      toast(`${who} 복사했어요. 대화방에 붙여 넣어 주세요`, { ...TOAST, duration: 2000 });
    } else {
      toast("복사하지 못했어요. 링크를 직접 보내 주세요", { ...TOAST, duration: 5000 });
    }
    return ok;
  }
  return { copied, copy };
}
