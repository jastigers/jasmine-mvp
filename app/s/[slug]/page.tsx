// S8. 링크를 열어 내 금액과 근거를 확인한다 (docs/slices.md, docs/design.md 5-3)
// 대화방 글의 링크에는 ?p=이름 이 붙어 있어서, 그 사람의 결론("민지님은 32,000원")을 맨 위에 보여 준다.
// 참석자는 로그인·설치 없이 이 페이지만 본다 (PRD 지킬 것 3).
// 링크 주소로 정산 1건만 읽는다. 고치기·지우기 버튼과 계좌는 없다 (decisions.md D2-3, D3).
// 계산은 휴대폰 화면(S5)과 같은 규칙(app/_lib/settle.ts)을 쓴다.

import type { Metadata } from "next";
import { connection } from "next/server";
import { Suspense } from "react";
import Link from "next/link";
import { buttonVariants } from "@/components/ui/button";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Icon, IconCircle, pickIcon } from "../../_components/Illustration";
import { LineItem, ReceiptSection, TotalLine } from "../../_components/parts";
import { supabaseAdmin } from "../../_lib/supabaseAdmin";
import { perPerson, ROUNDING_UNIT, settle, type Rounding, type Transfer } from "../../_lib/settle";

// 친구 이름과 금액이 담긴 페이지라 검색엔진에 올리지 않는다
export const metadata: Metadata = {
  title: "모임 정산",
  robots: { index: false, follow: false },
};

const SLUG = /^[A-Za-z0-9_-]{22}$/;
const num = (n: number) => n.toLocaleString("ko-KR");

export default function Page({ params, searchParams }: PageProps<"/s/[slug]">) {
  return (
    <main className="mx-auto flex w-full max-w-md flex-1 flex-col gap-6 px-4 py-8">
      <Suspense fallback={<p className="text-label text-muted-foreground">불러오는 중…</p>}>
        {Promise.all([params, searchParams]).then(([{ slug }, sp]) => (
          <SettlementView slug={slug} person={typeof sp.p === "string" ? sp.p : undefined} />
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

async function SettlementView({ slug, person }: { slug: string; person?: string }) {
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
  const { transfers } = settle(s.members, list, s.rounding);
  const label = `${num(ROUNDING_UNIT)}원 단위 ${s.rounding === "up" ? "올림" : "내림"}`;
  const title = s.title.trim() || "모임";
  const updated = new Date(s.updated_at).toLocaleString("ko-KR", {
    timeZone: "Asia/Seoul",
    month: "numeric",
    day: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });
  const mine = person ? transfers.filter((t) => t.from === person) : [];

  // 상태 ①: 정상
  return (
    <>
      {mine.length > 0 ? (
        <>
          {/* 화면 순서: 뒤로 가기(이름 다시 고르기) → 제목 → 요약 → 표 */}
          <header className="-mt-4 flex items-center gap-2">
            <Link
              href={`/s/${slug}`}
              className="-ml-3 flex size-11 items-center justify-center rounded-card text-title outline-none focus-visible:outline-2 focus-visible:outline-foreground active:bg-muted"
              aria-label="이름 다시 고르기"
            >
              ←
            </Link>
            <span className="truncate text-body font-bold">{title}</span>
          </header>
          {mine.map((t) => (
            <MyReceipt key={t.to} t={t} rounds={list} label={label} />
          ))}
        </>
      ) : (
        <Picker slug={slug} title={title} transfers={transfers} person={person} label={label} />
      )}

      <ReceiptSection title="전체 차수" aside={`${list.length}차 · ${s.members.length}명`}>
        {list.map((r) => (
          <div key={r.position} className="flex items-center gap-4 border-b border-border last:border-b-0">
            <IconCircle name={pickIcon(r.memo)} />
            <div className="min-w-0 flex-1">
              <LineItem
                label={`${r.position}차${r.memo ? ` · ${r.memo}` : ""}`}
                note={`${r.payer} 결제 · ${r.attendees.length}명 · 1인 ${num(perPerson(r))}`}
                amount={r.amount}
              />
            </div>
          </div>
        ))}
        <TotalLine label="총 결제" amount={list.reduce((sum, r) => sum + r.amount, 0)} />
      </ReceiptSection>

      <ReceiptSection title="차수별 있던 사람" aside="○ 있었어요">
        <AttendanceTable members={s.members} rounds={list} me={mine.length > 0 ? person : undefined} />
      </ReceiptSection>

      <p className="text-caption text-muted-foreground">마지막 수정 {updated} · N차 정산으로 만든 정산이에요</p>
    </>
  );
}

/** 링크를 받은 사람 한 명의 영수증 (design.md 5-3) */
function MyReceipt({ t, rounds, label }: { t: Transfer; rounds: RoundRow[]; label: string }) {
  const parts = t.parts.map((p) => ({ ...p, shown: Math.round(p.share) }));
  const adjust = t.amount - parts.reduce((sum, p) => sum + p.shown, 0);
  return (
    <>
      <div className="flex flex-col gap-2">
        <p className="text-label text-muted-foreground">
          {t.to}에게
        </p>
        <h1 className="text-display font-bold">
          {t.from}님은
          <br />
          <span className="font-num font-semibold">{num(t.amount)}</span>원 보내면 돼요
        </h1>
      </div>
      <ReceiptSection title="내가 있던 차수" aside={`${parts.length}차`}>
        {parts.map((p) => {
          const r = rounds[p.round - 1];
          return (
            <LineItem
              key={p.round}
              label={`${p.round}차${r?.memo ? ` · ${r.memo}` : ""}`}
              note={r ? `${num(r.amount)} ÷ ${r.attendees.length}명` : undefined}
              amount={p.shown}
            />
          );
        })}
        {adjust !== 0 && (
          <LineItem
            label={`끝전 ${adjust < 0 ? "내림" : "올림"}`}
            note={adjust < 0 ? `${label} · 차액은 ${t.to} 부담` : `${label} · 차액은 ${t.to}에게`}
            amount={Math.abs(adjust)}
            sign={adjust < 0 ? "-" : "+"}
          />
        )}
        <TotalLine label="보낼 금액" amount={t.amount} />
      </ReceiptSection>
    </>
  );
}

/** 기록 표: 있음은 ○, 없음은 빈칸 (design.md 5-3). 차수가 많으면 이름은 두고 옆으로 민다. */
function AttendanceTable({ members, rounds, me }: { members: string[]; rounds: RoundRow[]; me?: string }) {
  return (
    <Table className="text-label">
      <TableHeader>
        <TableRow>
          <TableHead className="sticky left-0 bg-background pl-0">이름</TableHead>
          {rounds.map((r) => (
            <TableHead key={r.position} className="text-center">
              {r.position}차
            </TableHead>
          ))}
        </TableRow>
      </TableHeader>
      <TableBody>
        {members.map((m) => (
          <TableRow key={m}>
            <TableHead scope="row" className={`sticky left-0 bg-background pl-0 ${m === me ? "font-bold" : "font-normal"}`}>
              {m}
              {m === me && " (나)"}
            </TableHead>
            {rounds.map((r) => (
              <TableCell key={r.position} className="text-center">
                {r.attendees.includes(m) ? (
                  <>
                    <span aria-hidden>○</span>
                    <span className="sr-only">있음</span>
                  </>
                ) : (
                  <span className="sr-only">없음</span>
                )}
              </TableCell>
            ))}
          </TableRow>
        ))}
      </TableBody>
    </Table>
  );
}

/** 이름 없이 링크를 열었을 때: 내 이름을 고른다 */
function Picker({
  slug,
  title,
  transfers,
  person,
  label,
}: {
  slug: string;
  title: string;
  transfers: Transfer[];
  person?: string;
  label: string;
}) {
  return (
    <>
      <div className="flex flex-col gap-2">
        <p className="text-label text-muted-foreground">{title} 정산 · {label}</p>
        <h1 className="text-display font-bold">
          내 이름을 누르면
          <br />
          보낼 금액이 나와요
        </h1>
        {person && (
          <p className="text-label text-foreground">
            {person}님은 보낼 금액이 없어요. 이름이 맞는지 확인해 주세요.
          </p>
        )}
      </div>
      <ReceiptSection title="보낼 사람" aside={`${transfers.length}명`}>
        <ul>
          {transfers.map((t) => (
            <li key={`${t.from}-${t.to}`}>
              <Link
                href={`/s/${slug}?p=${encodeURIComponent(t.from)}`}
                className="flex items-center justify-between gap-4 border-b border-border py-4 outline-none focus-visible:outline-2 focus-visible:outline-foreground active:bg-muted"
              >
                <span className="text-body font-medium">
                  {t.from} <span className="text-label font-normal text-muted-foreground">→ {t.to}</span>
                </span>
                <span className="flex items-center gap-2">
                  <span className="font-num text-body">{num(t.amount)}</span>
                  <span aria-hidden className="text-muted-foreground">›</span>
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </ReceiptSection>
    </>
  );
}

function NotFound() {
  return <Message title="정산을 찾을 수 없어요" body="링크 주소가 맞는지 다시 확인해 주세요." />;
}

/** 큰 오류는 전체 화면: 그림 + 제목 + 설명 + 버튼 하나 (design.md 6-10) */
function Message({ title, body }: { title: string; body: string }) {
  return (
    <section className="flex flex-1 flex-col items-center justify-center gap-4 py-16 text-center">
      <span className="flex size-20 items-center justify-center rounded-full bg-card" aria-hidden>
        <Icon name="receipt" size={40} />
      </span>
      <h1 className="text-title font-bold">{title}</h1>
      <p className="text-label text-muted-foreground">{body}</p>
      <Link href="/" className={buttonVariants()}>
        N차 정산 처음으로
      </Link>
    </section>
  );
}
