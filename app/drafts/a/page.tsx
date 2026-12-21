// 출석 현황 시안 A: 한 장 표 (사람 × 차수). 지금 화면과 따로 있는 시안이다.

import type { Metadata } from "next";
import DraftA from "./DraftA";

export const metadata: Metadata = {
  title: "시안 A · 출석 현황",
  robots: { index: false, follow: false },
};

export default function Page() {
  return <DraftA />;
}
