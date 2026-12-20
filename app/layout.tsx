import type { Metadata } from "next";
import "./globals.css";

// 글꼴은 Google Fonts CDN으로 연결한다 (docs/design.md)
// 한글: Noto Sans KR, 숫자(금액·차수 번호): Anonymous Pro
const FONT_CSS =
  "https://fonts.googleapis.com/css2?family=Anonymous+Pro:wght@400;700&family=Noto+Sans+KR:wght@400;500;700&display=swap";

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
        <link rel="stylesheet" href={FONT_CSS} />
      </head>
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
