// 모임 카드 색 (Figma Nc8KEz5chqgt0EAeEWKvr3 · Settlement Card 색 조합)
// 카드 바탕(bg)과 그 위 글자(fg)를 짝으로 쓴다. 글자 대비는 모두 4.5 이상.

export const CARD_COLORS = {
  plum: { name: "플럼", bg: "#5e1742", fg: "#ffffff", muted: "#f2c6dd" },
  lime: { name: "라임", bg: "#d7e57a", fg: "#4a2b3a", muted: "#5e4250" },
  periwinkle: { name: "페리윙클", bg: "#b7c8f5", fg: "#2a3f9e", muted: "#3a4c9e" },
  coral: { name: "코랄", bg: "#f2b8b0", fg: "#8c2b22", muted: "#8c3a31" },
  sage: { name: "세이지", bg: "#6fa37a", fg: "#132a19", muted: "#132a19" },
} as const;

export type CardColor = keyof typeof CARD_COLORS;

export const COLOR_KEYS = Object.keys(CARD_COLORS) as CardColor[];

export function cardColor(c: string | undefined) {
  return CARD_COLORS[(c && c in CARD_COLORS ? c : "plum") as CardColor];
}
