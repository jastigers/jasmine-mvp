// 글꼴 비교 시안: 같은 참석자 영수증(design.md 5-3)을 글꼴 조합 4개로 그린다.
// 한글은 모두 Pretendard. 금액 숫자 글꼴만 바꾼다. 검색엔진 제외.

import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "시안 · 글꼴 비교",
  robots: { index: false, follow: false },
};

const MONO_CSS =
  "https://fonts.googleapis.com/css2?family=DM+Mono:wght@400;500&family=IBM+Plex+Mono:wght@400;500;600&family=JetBrains+Mono:wght@400;500;700&display=swap";

const OPTIONS: { key: string; name: string; num: string; note: string; w?: number }[] = [
  { key: "A", name: "Pretendard 하나 (숫자 폭만 고정)", num: "inherit", note: "글꼴 1개. 가장 가볍고 단정함" },
  { key: "B", name: "Pretendard + DM Mono", num: "'DM Mono'", w: 500, note: "둥글고 부드러운 고정폭. 친근함 쪽" },
  { key: "C", name: "Pretendard + JetBrains Mono", num: "'JetBrains Mono'", note: "또렷하고 기계적. 정확함 쪽" },
  { key: "D", name: "Pretendard + IBM Plex Mono", num: "'IBM Plex Mono'", note: "타자기·영수증 느낌이 가장 강함" },
];

const ROWS = [
  ["1차 · 삼겹살집 (5명)", "20,000"],
  ["2차 · 맥주집 (4명)", "15,000"],
  ["끝전 내림 (100원 단위)", "-3,000"],
];

export default function Page() {
  return (
    <>
      <link rel="stylesheet" href={MONO_CSS} />
      <main className="mx-auto flex w-full max-w-5xl flex-col gap-6 px-5 py-8" style={{ background: "#F2F2F2", color: "#111" }}>
        <h1 className="text-xl font-bold">글꼴 비교 · 참석자 영수증</h1>
        <div className="grid gap-5 sm:grid-cols-2">
          {OPTIONS.map((o) => (
            <section key={o.key} className="flex flex-col gap-4 rounded-3xl bg-white p-6">
              <div className="flex flex-col gap-0.5">
                <span className="text-sm font-bold">
                  {o.key}. {o.name}
                </span>
                <span className="text-sm" style={{ color: "#666" }}>
                  {o.note}
                </span>
              </div>
              <div style={{ fontVariantNumeric: "tabular-nums" }} className="flex flex-col gap-4 pt-2">
                <p className="text-3xl font-bold leading-tight tracking-tight">
                  민지님은
                  <br />
                  <span style={{ fontFamily: o.num, fontWeight: o.w }}>32,000</span>원 보내면 돼요
                </p>
                <div className="flex flex-col">
                  <div className="border-b-2 border-[#111] pb-2 text-sm font-bold">내가 있던 차수</div>
                  {ROWS.map(([l, v]) => (
                    <div key={l} className="flex justify-between py-2.5 text-[15px]">
                      <span>{l}</span>
                      <span style={{ fontFamily: o.num }}>{v}</span>
                    </div>
                  ))}
                  <div className="flex justify-between border-t border-[#ddd] pt-3">
                    <span className="text-sm" style={{ color: "#666" }}>
                      보낼 금액
                    </span>
                    <span className="text-2xl font-bold" style={{ fontFamily: o.num, fontWeight: o.w }}>
                      32,000원
                    </span>
                  </div>
                </div>
                <p className="text-sm" style={{ color: "#666" }}>
                  차액 3,000원은 민수 부담이에요 · 12/22 송년회
                </p>
              </div>
            </section>
          ))}
        </div>
      </main>
    </>
  );
}
