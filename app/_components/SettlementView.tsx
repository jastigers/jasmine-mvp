// 링크를 열면 보이는 화면 (docs/design.md 5-3). 웹 링크 페이지와 토스 미니앱이 같이 쓴다.
// 고치기·지우기 버튼과 계좌는 없다 (decisions.md D2-3, D3).
// 계산은 휴대폰 화면(S5)과 같은 규칙(app/_lib/settle.ts)을 쓴다.

import Link from "next/link";
import { SHOW_BACK } from "@/app/_lib/platform";
import { buttonVariants } from "@/components/ui/button";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { num } from "../_lib/format";
import type { SharedRound, SharedSettlement } from "../_lib/readSettlement";
import { perPerson, ROUNDING_UNIT, settle, type Transfer } from "../_lib/settle";
import { Icon, IconCircle, pickIcon } from "./Illustration";
import { LineItem, ReceiptSection, TotalLine } from "./parts";

export function SettlementView({
  slug,
  settlement: s,
  person,
}: {
  slug: string;
  settlement: SharedSettlement;
  person?: string;
}) {
  const list = s.rounds;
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
          <header className="-mt-4 flex min-h-11 items-center gap-2">
            {SHOW_BACK && (
              <Link
                href={`/s/${slug}`}
                className="-ml-3 flex size-11 items-center justify-center rounded-card text-title outline-none focus-visible:outline-2 focus-visible:outline-foreground active:bg-muted"
                aria-label="이름 다시 고르기"
              >
                ←
              </Link>
            )}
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

      <p className="text-caption text-muted-foreground">마지막 수정 {updated} · N의 정산에서 만들었어요</p>
    </>
  );
}

/** 링크를 받은 사람 한 명의 영수증 (design.md 5-3) */
function MyReceipt({ t, rounds, label }: { t: Transfer; rounds: SharedRound[]; label: string }) {
  const parts = t.parts.map((p) => ({ ...p, shown: Math.round(p.share) }));
  const adjust = t.amount - parts.reduce((sum, p) => sum + p.shown, 0);
  return (
    <>
      <div className="flex flex-col gap-2">
        <p className="text-label text-muted-foreground">{t.to}에게</p>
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
function AttendanceTable({ members, rounds, me }: { members: string[]; rounds: SharedRound[]; me?: string }) {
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
            <TableHead
              scope="row"
              className={`sticky left-0 bg-background pl-0 ${m === me ? "font-bold" : "font-normal"}`}
            >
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
        <p className="text-label text-muted-foreground">
          {title} 정산 · {label}
        </p>
        <h1 className="text-display font-bold">
          내 이름을 누르면
          <br />
          보낼 금액이 나와요
        </h1>
        {person && (
          <p className="text-label text-foreground">{person}님은 보낼 금액이 없어요. 이름이 맞는지 확인해 주세요.</p>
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
                  <span aria-hidden className="text-muted-foreground">
                    ›
                  </span>
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </ReceiptSection>
    </>
  );
}

export function NotFound() {
  return <Message title="정산을 찾을 수 없어요" body="링크 주소가 맞는지 다시 확인해 주세요." />;
}

export function Deleted() {
  return <Message title="삭제된 정산이에요" body="정산을 만든 사람이 이 정산을 지웠어요." />;
}

/** 큰 오류는 전체 화면: 그림 + 제목 + 설명 + 버튼 하나 (design.md 6-10) */
export function Message({ title, body, action }: { title: string; body: string; action?: React.ReactNode }) {
  return (
    <section className="flex flex-1 flex-col items-center justify-center gap-4 py-16 text-center">
      <span className="flex size-20 items-center justify-center rounded-full bg-card" aria-hidden>
        <Icon name="receipt" size={40} />
      </span>
      <h1 className="text-title font-bold">{title}</h1>
      <p className="text-label text-muted-foreground">{body}</p>
      {action ?? (
        <Link href="/" className={buttonVariants()}>
          N의 정산 처음으로
        </Link>
      )}
    </section>
  );
}
