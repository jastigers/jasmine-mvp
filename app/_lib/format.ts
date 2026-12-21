// 화면에 보이는 숫자·날짜 모양을 한곳에서 정한다

export const num = (n: number) => n.toLocaleString("ko-KR");
export const won = (n: number) => `${num(n)}원`;

const DAYS = "일월화수목금토";

/** 오늘 날짜를 "2026-12-12" 모양으로 (휴대폰 시간 기준) */
export function todayIso() {
  return localIso(new Date());
}

/** 시각을 이 휴대폰 시간대의 날짜 "2026-12-12"로 */
export function localIso(d: Date) {
  const p = (n: number) => String(n).padStart(2, "0");
  return `${d.getFullYear()}-${p(d.getMonth() + 1)}-${p(d.getDate())}`;
}

/** "2026-12-12" → "12/12 (토)". 모양이 틀리면 빈 글자 */
export function shortDate(iso: string | undefined) {
  const m = /^(\d{4})-(\d{2})-(\d{2})/.exec(iso ?? "");
  if (!m) return "";
  const d = new Date(Number(m[1]), Number(m[2]) - 1, Number(m[3]));
  return `${d.getMonth() + 1}/${d.getDate()} (${DAYS[d.getDay()]})`;
}

/** "2026-12-12" → "12/12 모임" (제목을 비워 두었을 때 쓰는 이름) */
export function defaultTitle(iso: string | undefined) {
  const m = /^\d{4}-(\d{2})-(\d{2})/.exec(iso ?? "");
  return m ? `${Number(m[1])}/${Number(m[2])} 모임` : "모임";
}
