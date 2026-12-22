import type { Metadata } from "next";
import DraftA from "./DraftA";

export const metadata: Metadata = {
  title: "시안 A · 정산 완료",
  robots: { index: false, follow: false },
};

export default function Page() {
  return (
    <main className="mx-auto flex w-full max-w-md flex-1 flex-col px-4">
      <DraftA />
    </main>
  );
}
