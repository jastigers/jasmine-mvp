import type { Metadata } from "next";
import "./globals.css";

// 글꼴은 Google Fonts CDN으로 연결한다 (docs/design.md)
// 글자: Pretendard (jsDelivr), 숫자·작은 라벨: JetBrains Mono (Google Fonts)
const FONT_CSS = "https://fonts.googleapis.com/css2?family=JetBrains+Mono:wght@400;500;700&display=swap";
const PRETENDARD_CSS =
  "https://cdn.jsdelivr.net/gh/orioncactus/pretendard@v1.3.9/dist/web/variable/pretendardvariable-dynamic-subset.min.css";

export const metadata: Metadata = {
  title: "나만의 MVP",
  description: "허들링 클럽 MVP 스타터 템플릿",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="ko" className="h-full antialiased">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        <link rel="stylesheet" href={PRETENDARD_CSS} />
        <link rel="stylesheet" href={FONT_CSS} />
      </head>
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
