import type { Metadata } from "next";
import Lab from "./Lab";

export const metadata: Metadata = {
  title: "견본 · 컴포넌트",
  robots: { index: false, follow: false },
};

export default function Page() {
  return (
    <main className="mx-auto flex w-full max-w-md flex-1 flex-col gap-8 px-4 py-8">
      <Lab />
    </main>
  );
}
