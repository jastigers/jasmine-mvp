// 지난 정산 (Figma 흐름 v2 · B 지난 정산 페이지)
// 이 휴대폰에서 만든 정산 목록만 보여 준다. 로그인이 없어서 다른 기기 것은 없다 (D1, D3).

import type { Metadata } from "next";
import History from "./History";

export const metadata: Metadata = {
  title: "지난 정산",
  robots: { index: false, follow: false },
};

export default function Page() {
  return (
    <main className="mx-auto flex w-full max-w-md flex-1 flex-col px-5">
      <History />
    </main>
  );
}
