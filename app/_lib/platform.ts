// 웹과 토스 미니앱이 다르게 하는 일만 모은다 (docs/07_appintoss.md 4).
// 이 파일은 웹용이다. 토스 번들은 같은 이름의 toss/src/platform.ts를 대신 쓴다.
// 여기에 무언가를 더하면 토스 파일에도 같은 이름으로 더해야 한다.

export { createSettlement } from "../_actions/createSettlement";
export { markSent } from "../_actions/markSent";
export { copyText } from "./message";

/** 화면 왼쪽 위 ← 버튼을 보일지. 토스는 위쪽 막대에 뒤로 가기가 이미 있다 */
export const SHOW_BACK = true;

/** 전체 글에 사람마다 이유를 적을지. 토스 링크는 앱이 없으면 못 열어서 글에 다 적는다 (D14) */
export const REASONS_IN_FULL_MESSAGE = false;

const path = (slug: string, person?: string) =>
  `/s/${slug}${person ? `?p=${encodeURIComponent(person)}` : ""}`;

/** 대화방에 보낼 링크. person이 있으면 그 사람 금액이 바로 보인다 */
export async function shareLink(slug: string, person?: string): Promise<string> {
  return window.location.origin + path(slug, person);
}

/** 이 화면 안에서 참석자 페이지로 가는 주소 */
export const viewHref = (slug: string) => path(slug);

export const canShare = () => typeof navigator !== "undefined" && typeof navigator.share === "function";

/** 공유 창을 연다. 보내지 않고 닫으면 오류가 난다 */
export const shareText = (text: string): Promise<void> => navigator.share({ text });

/** 창이 열려 있을 때 휴대폰 뒤로 가기로 닫기. 토스에서만 쓴다 */
export function useBackToClose(open: boolean, onClose: () => void) {
  void open;
  void onClose;
}
