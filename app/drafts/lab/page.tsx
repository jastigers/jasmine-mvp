// 디자인 실험실 (docs/design.md): shadcn/ui 컴포넌트에 토큰을 입힌 모습을 한 페이지에서 확인한다.
// 실제 기능 화면이 아니다. 검색엔진에 올리지 않는다.

import type { Metadata } from "next";
import Lab from "./Lab";

export const metadata: Metadata = {
  title: "디자인 실험실",
  robots: { index: false, follow: false },
};

export default function Page() {
  return <Lab />;
}
