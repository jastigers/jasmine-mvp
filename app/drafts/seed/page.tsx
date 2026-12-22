import type { Metadata } from "next";
import Seed from "./Seed";

export const metadata: Metadata = {
  title: "예시 화면 바꾸기",
  robots: { index: false, follow: false },
};

export default function Page() {
  return (
    <main className="mx-auto flex w-full max-w-md flex-1 flex-col gap-6 px-4 py-8">
      <Seed />
    </main>
  );
}
