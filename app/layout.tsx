import type { Metadata } from "next";
import { Toaster } from "@/components/ui/sonner";
import "./globals.css";

// 글꼴은 Google Fonts CDN으로 연결한다 (docs/design.md)
// 글자: Pretendard (jsDelivr), 금액 숫자: IBM Plex Mono (Google Fonts) — docs/design.md 3
const FONT_CSS = "https://fonts.googleapis.com/css2?family=IBM+Plex+Mono:wght@400;500;600&display=swap";
const PRETENDARD_CSS =
  "https://cdn.jsdelivr.net/gh/orioncactus/pretendard@v1.3.9/dist/web/variable/pretendardvariable-dynamic-subset.min.css";

export const metadata: Metadata = {
  title: "N차 정산",
  description: "차수마다 사람이 바뀌는 모임 정산을 근거와 함께 보내요",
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
      <body className="min-h-full flex flex-col">
        {children}
        {/* 짧은 알림: 흰 바탕 + 테두리, 2초 (docs/design.md 6-10) */}
        <Toaster
          theme="light"
          position="top-center"
          duration={2000}
          toastOptions={{ style: { fontSize: "var(--text-label)", borderRadius: "var(--radius-card)" } }}
        />
      </body>
    </html>
  );
}
