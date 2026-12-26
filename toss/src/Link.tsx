// next/link 자리에 들어가는 토스용 링크.
// 미니앱은 화면 파일이 하나라서 주소의 # 뒤만 바꿔 화면을 옮긴다. 토스 뒤로 가기로 돌아올 수 있다.

import type { ComponentProps } from "react";

export default function Link({ href, ...props }: ComponentProps<"a"> & { href: string }) {
  return <a href={`#${href}`} {...props} />;
}
