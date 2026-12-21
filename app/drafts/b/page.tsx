// 출석 현황 시안 B: 차수 하나씩. 지금 화면과 따로 있는 시안이다.

import type { Metadata } from "next";
import DraftB from "./DraftB";

export const metadata: Metadata = {
  title: "시안 B · 출석 현황",
  robots: { index: false, follow: false },
};

export default function Page() {
  return <DraftB />;
}
