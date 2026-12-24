import { Suspense } from "react";
import Home from "../_components/Home";

export default function Page() {
  return (
    <main className="mx-auto flex w-full max-w-md flex-1 flex-col px-4">
      {/* 주소의 ?new=1 을 읽는 화면이라 Suspense로 감싼다 (Next.js 규칙) */}
      <Suspense fallback={<p className="py-10 text-label text-muted-foreground">불러오는 중…</p>}>
        <Home />
      </Suspense>
    </main>
  );
}
