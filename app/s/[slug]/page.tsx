// S8. 링크를 열어 내 금액과 근거를 확인한다 (docs/slices.md, docs/design.md 5-3)
// 대화방 글의 링크에는 ?p=이름 이 붙어 있어서, 그 사람의 결론("민지님은 32,000원")을 맨 위에 보여 준다.
// 참석자는 로그인·설치 없이 이 페이지만 본다 (PRD 지킬 것 3).
// 화면은 토스 미니앱과 같이 쓰는 app/_components/SettlementView.tsx에 있다.

import type { Metadata } from "next";
import { connection } from "next/server";
import { Suspense } from "react";
import { Deleted, NotFound, SettlementView } from "../../_components/SettlementView";
import { readSettlement } from "../../_lib/readSettlement";

// 친구 이름과 금액이 담긴 페이지라 검색엔진에 올리지 않는다
export const metadata: Metadata = {
  title: "모임 정산",
  robots: { index: false, follow: false },
};

export default function Page({ params, searchParams }: PageProps<"/s/[slug]">) {
  return (
    <main className="mx-auto flex w-full max-w-md flex-1 flex-col gap-6 px-4 py-8">
      <Suspense fallback={<p className="text-label text-muted-foreground">불러오는 중…</p>}>
        {Promise.all([params, searchParams]).then(([{ slug }, sp]) => (
          <Loaded slug={slug} person={typeof sp.p === "string" ? sp.p : undefined} />
        ))}
      </Suspense>
    </main>
  );
}

async function Loaded({ slug, person }: { slug: string; person?: string }) {
  await connection(); // 요청마다 새로 읽는다 (열람 수, 최신 내용)
  const r = await readSettlement(slug);
  if (r.status === "not-found") return <NotFound />;
  if (r.status === "deleted") return <Deleted />;
  return <SettlementView slug={slug} settlement={r.settlement} person={person} />;
}
