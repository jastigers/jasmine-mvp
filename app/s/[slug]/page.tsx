// S8. 링크를 열어 내 금액과 근거를 확인한다 (docs/slices.md)
// 참석자는 로그인·설치 없이 이 페이지만 본다 (PRD 지킬 것 3).
// 링크 주소로 정산 1건만 읽는다. 고치기·지우기 버튼과 계좌는 없다 (decisions.md D2-3, D3).
// 계산은 휴대폰 화면(S5)과 같은 규칙(app/_lib/settle.ts)을 쓴다.

import type { Metadata } from "next";
import { connection } from "next/server";
import { Suspense } from "react";
import { supabaseAdmin } from "../../_lib/supabaseAdmin";
import { perPerson, ROUNDING_UNIT, settle, type Rounding } from "../../_lib/settle";

// 친구 이름과 금액이 담긴 페이지라 검색엔진에 올리지 않는다
export const metadata: Metadata = {
  title: "모임 정산",
  robots: { index: false, follow: false },
};

const SLUG = /^[A-Za-z0-9_-]{22}$/;
const num = (n: number) => n.toLocaleString("ko-KR");

export default function Page({ params }: PageProps<"/s/[slug]">) {
  return (
    <main className="mx-auto flex w-full max-w-md flex-1 flex-col gap-6 p-6">
      <Suspense fallback={<p className="text-sm text-gray-500">불러오는 중…</p>}>
        {params.then(({ slug }) => (
          <SettlementView slug={slug} />
        ))}
      </Suspense>
    </main>
  );
}

type SettlementRow = {
  id: string;
  title: string;
  members: string[];
  rounding: Rounding;
  updated_at: string;
  deleted_at?: string | null; // S11에서 생기는 칸
};

type RoundRow = {
  position: number;
  amount: number;
  memo: string;
  attendees: string[];
  payer: string;
};

async function SettlementView({ slug }: { slug: string }) {
  await connection(); // 요청마다 새로 읽는다 (열람 수, 최신 내용)

  // 상태 ②: 없는 주소
  if (!SLUG.test(slug)) return <NotFound />;

  const db = supabaseAdmin();
  const { data: s } = await db
    .from("settlements")
    .select("*")
    .eq("public_slug", slug)
    .maybeSingle<SettlementRow>();
  if (!s) return <NotFound />;

  // 상태 ③: 삭제된 정산 (S11에서 deleted_at이 생기면 쓰인다)
  if (s.deleted_at) {
    return <Message title="삭제된 정산이에요" body="정산을 만든 사람이 이 정산을 지웠어요." />;
  }

  const { data: rounds } = await db
    .from("rounds")
    .select("position, amount, memo, attendees, payer")
    .eq("settlement_id", s.id)
    .order("position")
    .returns<RoundRow[]>();

  // 열람 수 +1 (D4). 실패해도 페이지는 보여 준다.
  await db.rpc("increment_view", { p_slug: slug }).then(
    () => {},
    () => {},
  );

  const list = rounds ?? [];
  const { transfers, differences } = settle(s.members, list, s.rounding);
  const label = s.rounding === "up" ? "올림" : "내림";
  const updated = new Date(s.updated_at).toLocaleString("ko-KR", {
    timeZone: "Asia/Seoul",
    month: "numeric",
    day: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });

  // 상태 ①: 정상
  return (
    <>
      <h1 className="text-xl font-semibold">{s.title.trim() || "모임"} 정산</h1>

      <section className="flex flex-col gap-2">
        <h2 className="font-semibold">차수별 금액</h2>
        <ul className="flex flex-col gap-1">
          {list.map((r) => (
            <li key={r.position} className="rounded border px-3 py-2">
              <p>
                <span className="font-semibold">{r.position}차</span> {num(r.amount)}원 ·{" "}
                {r.payer} 결제 · 1인 {num(perPerson(r))}원
                {r.memo && <span className="ml-1 text-sm text-gray-500">({r.memo})</span>}
              </p>
              <p className="text-sm text-gray-500">
                {r.attendees.length}명: {r.attendees.join(" ")}
              </p>
            </li>
          ))}
        </ul>
      </section>

      <section className="flex flex-col gap-2">
        <h2 className="font-semibold">
          보낼 금액 ({num(ROUNDING_UNIT)}원 단위 {label})
        </h2>
        <ul className="flex flex-col gap-1">
          {transfers.map((t) => (
            <li key={`${t.from}-${t.to}`} className="rounded border px-3 py-2">
              <p>
                <span className="font-semibold">{t.from}</span> → {t.to}{" "}
                <span className="font-semibold">{num(t.amount)}원</span>
              </p>
              <p className="text-sm text-gray-500">
                = {t.parts.map((p) => `${p.round}차 ${num(Math.round(p.share))}`).join(" + ")}
              </p>
            </li>
          ))}
        </ul>
        {differences.map((d) => (
          <p key={d.payer} className="text-sm">
            {d.amount === 0
              ? "끝전 차액이 없어요"
              : d.amount > 0
                ? `올림으로 생긴 차액 ${num(d.amount)}원은 받는 사람(${d.payer})에게 갑니다`
                : `내림으로 생긴 차액 ${num(-d.amount)}원은 받는 사람(${d.payer})이 부담합니다`}
          </p>
        ))}
      </section>

      <p className="text-sm text-gray-500">마지막 수정: {updated}</p>
    </>
  );
}

function NotFound() {
  return <Message title="정산을 찾을 수 없어요" body="링크 주소가 맞는지 다시 확인해 주세요." />;
}

function Message({ title, body }: { title: string; body: string }) {
  return (
    <section className="flex flex-col gap-2">
      <h1 className="text-xl font-semibold">{title}</h1>
      <p className="text-sm text-gray-500">{body}</p>
    </section>
  );
}
