// 토스 미니앱의 화면 3개: 홈(#/), 지난 기록(#/history), 받은 정산(#/s/주소?p=이름)
// 랜딩페이지는 없다. 토스에서는 바로 쓰는 화면으로 들어온다.

import { useEffect, useSyncExternalStore } from "react";
import Home from "@/app/_components/Home";
import History from "@/app/history/History";
import { Toaster } from "@/components/ui/sonner";
import Shared from "./Shared";

function subscribe(callback: () => void) {
  window.addEventListener("hashchange", callback);
  return () => window.removeEventListener("hashchange", callback);
}

export default function App() {
  const hash = useSyncExternalStore(subscribe, () => window.location.hash);
  const { pathname, searchParams } = new URL(hash.slice(1) || "/", "https://app.invalid");
  const slug = /^\/s\/([^/]+)$/.exec(pathname)?.[1];

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [hash]);

  return (
    <>
      {slug ? (
        <main className="mx-auto flex w-full max-w-md flex-1 flex-col gap-6 px-4 pt-8 pb-[calc(2rem+var(--safe-bottom,0px))]">
          <Shared key={slug} slug={slug} person={searchParams.get("p") ?? undefined} />
        </main>
      ) : (
        <main className="mx-auto flex w-full max-w-md flex-1 flex-col px-4">
          {pathname === "/history" ? <History /> : <Home />}
        </main>
      )}
      <Toaster
        theme="light"
        position="top-center"
        duration={2000}
        toastOptions={{ style: { fontSize: "var(--text-label)", borderRadius: "var(--radius-card)" } }}
      />
    </>
  );
}
