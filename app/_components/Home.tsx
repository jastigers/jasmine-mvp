"use client";

// 홈 (docs/design.md 5-1, 레퍼런스 2 지갑)
// 진행 중인 정산이 없으면 → 시작 안내
// 있으면 → 모임 카드(그림·날짜·이름·사람·총액·행동 버튼) → 기록한 정산 목록
// 링크를 만든 뒤에는 → 사람별 복사 화면 (대화방에 다녀와도 그대로 보이게)
// /home?new=1 로 오면(랜딩의 "시작하기") → 새 모임부터. 예전 정산은 새 모임을 시작할 때까지 지우지 않는다.
// 모든 내용은 이 휴대폰에 저장된다. 서버에는 "모임 완료"를 확인할 때 처음 저장한다 (D3).

import { PencilIcon } from "lucide-react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { useEffect, useState } from "react";
import { Button, buttonVariants } from "@/components/ui/button";
import { num, shortDate } from "../_lib/format";
import {
  KEYS,
  MAX_ROUNDS,
  ensureDeviceId,
  isFinished,
  parseDraft,
  useStoredString,
  type Draft,
  type Round,
} from "../_lib/localStore";
import ConfirmSheet from "./ConfirmSheet";
import { IconCircle, pickIcon } from "./Illustration";
import { Amount, EmptyState } from "./parts";
import Result from "./Result";
import RoundSheet from "./RoundSheet";
import StartSheet from "./StartSheet";
import { TableArt } from "./TableArt";

type Open = "start" | "meeting" | "confirm" | { round: number | null } | null;

export default function Home() {
  const rawDraft = useStoredString(KEYS.draft);
  const savedMyName = useStoredString(KEYS.myName);
  const savedRounding = useStoredString(KEYS.rounding);
  const [open, setOpen] = useState<Open>(null);
  const [viewRounds, setViewRounds] = useState(false); // 복사 화면에서 ← 로 돌아온 경우
  const wantsNew = useSearchParams().has("new");

  useEffect(() => {
    ensureDeviceId();
  }, []);

  // 서버에서 그릴 때와 첫 화면: 아직 휴대폰 저장소를 못 읽음
  if (rawDraft === undefined) {
    return <p className="py-10 text-label text-muted-foreground">불러오는 중…</p>;
  }

  const draft = parseDraft(rawDraft);
  const isSaved = !!draft && isFinished(draft);
  // 끝낸 정산만 있으면 빈 첫 화면, 적던 정산이 있으면 그 위에 "모임 시작" 창을 연다
  const startFresh = wantsNew && (!draft || isSaved);
  const startOver = wantsNew && !!draft && !isSaved;
  // 새로고침해도 다시 열리지 않게 주소에서 ?new=1 을 뗀다
  const forgetNew = () => {
    if (wantsNew) window.history.replaceState(null, "", "/home");
  };
  const close = () => {
    setOpen(null);
    if (startOver) forgetNew();
  };

  if (draft && isSaved && !viewRounds && !startFresh) {
    return <Result draft={draft} onBack={() => setViewRounds(true)} />;
  }

  return (
    <div className="flex flex-1 flex-col">
      <header className="flex h-16 items-center justify-between">
        <h1 className="text-body font-bold">N의 정산</h1>
        <div className="flex gap-2">
          {/* 진행 중인 모임이 없으면 아래 "시작하기"가 같은 일을 한다 */}
          {draft && !startFresh && (
            <Button variant="secondary" size="sm" onClick={() => setOpen("start")}>
              새 모임 +
            </Button>
          )}
          <Link href="/history" className={buttonVariants({ variant: "secondary", size: "sm" })}>
            지난 기록
          </Link>
        </div>
      </header>

      {draft && !startFresh ? (
        <Meeting draft={draft} setOpen={setOpen} />
      ) : (
        <Welcome onStart={() => setOpen("start")} />
      )}

      <StartSheet
        open={open === "start" || open === "meeting" || startOver}
        onClose={close}
        draft={open === "meeting" ? draft : null}
        replacing={isSaved ? null : draft}
        onStarted={() => {
          setViewRounds(false);
          forgetNew();
        }}
        savedMyName={savedMyName}
        savedRounding={savedRounding}
      />
      {draft && (
        <>
          <RoundSheet draft={draft} index={typeof open === "object" && open ? open.round : undefined} onClose={close} />
          <ConfirmSheet
            open={open === "confirm"}
            onClose={close}
            draft={draft}
            onDone={() => {
              close();
              setViewRounds(false);
            }}
          />
        </>
      )}
    </div>
  );
}

/** 진행 중인 정산이 없을 때 */
function Welcome({ onStart }: { onStart: () => void }) {
  return (
    <div className="flex flex-col gap-6 pt-4">
      <h2 className="text-display font-bold">
        결제할 때마다 남기고,
        <br />
        근거째 보내요.
      </h2>
      <section className="flex flex-col overflow-hidden rounded-card bg-card">
        <TableArt />
        <div className="flex flex-col gap-4 p-6">
          <div className="flex flex-col gap-1">
            <h3 className="text-title font-bold">새 모임 정산</h3>
            <p className="text-label text-muted-foreground">
              날짜, 모임 이름, 함께 온 사람만 적으면 시작돼요. 차수마다 금액과 있던 사람을 남기면 각자 보낼 금액이
              나와요.
            </p>
          </div>
          <Button className="w-full" onClick={onStart}>
            시작하기
          </Button>
        </div>
      </section>
    </div>
  );
}

const total = (rounds: Round[]) => rounds.reduce((sum, r) => sum + r.amount, 0);

/** 진행 중: 모임 카드 → 기록한 정산 */
function Meeting({ draft, setOpen }: { draft: Draft; setOpen: (o: Open) => void }) {
  const hasRounds = draft.rounds.length > 0;

  return (
    <div className="flex flex-col gap-4 pt-2 pb-10">
      <MeetingCard
        draft={draft}
        onEdit={() => setOpen("meeting")}
        onAdd={() => setOpen({ round: null })}
        onFinish={() => setOpen("confirm")}
      />

      <section className="flex flex-col pt-4">
        <div className="flex items-baseline justify-between pb-2">
          <h3 className="text-label font-bold">기록한 정산</h3>
          {hasRounds && <span className="text-label text-muted-foreground">누르면 고쳐요</span>}
        </div>
        {hasRounds ? (
          <ul className="flex flex-col">
            {draft.rounds.map((r, i) => (
              <li key={i}>
                <RoundRow round={r} no={i + 1} onClick={() => setOpen({ round: i })} />
              </li>
            ))}
          </ul>
        ) : (
          <EmptyState>
            결제할 때마다 &lsquo;정산 추가&rsquo;로 남겨요.
            <br />
            적은 순서대로 여기에 쌓여요.
          </EmptyState>
        )}
      </section>
    </div>
  );
}

/** 6-5 MeetingCard: 그림 → 모임 정보(연필로 고치기) → 총액 → 행동 버튼 */
function MeetingCard({
  draft,
  onEdit,
  onAdd,
  onFinish,
}: {
  draft: Draft;
  onEdit: () => void;
  onAdd: () => void;
  onFinish: () => void;
}) {
  const date = shortDate(draft.date);
  const isFull = draft.rounds.length >= MAX_ROUNDS;
  return (
    <section className="flex flex-col overflow-hidden rounded-card bg-card">
      <TableArt />
      <div className="flex flex-col gap-4 p-6">
        <div className="flex flex-col gap-1">
          {date && <span className="text-label text-muted-foreground">{date}</span>}
          <div className="flex items-center justify-between gap-4">
            <h2 className="min-w-0 truncate text-title font-bold">{draft.title || "모임"}</h2>
            <Button variant="ghost" size="icon" className="-mr-3" onClick={onEdit} aria-label="모임 정보 고치기">
              <PencilIcon className="size-5" aria-hidden />
            </Button>
          </div>
          <span className="text-label text-muted-foreground">
            {draft.members.join(" · ")} · {draft.members.length}명
          </span>
        </div>
        <div className="border-t border-border pt-4">
          <Amount label="총 결제" amount={total(draft.rounds)} />
        </div>
        {/* 자주 누르는 "정산 추가"는 길게, 마지막에 한 번 누르는 "모임 완료"는 작게 */}
        <div className="flex gap-2">
          <Button className="flex-1" disabled={isFull} onClick={onAdd}>
            정산 추가 +
          </Button>
          {draft.rounds.length > 0 && (
            <Button variant="secondary" className="px-4 text-label" onClick={onFinish}>
              모임 완료
            </Button>
          )}
        </div>
        {isFull && <p className="text-label text-foreground">정산은 최대 {MAX_ROUNDS}개까지 넣을 수 있어요</p>}
      </div>
    </section>
  );
}

/** 6-6 RoundRow: 그림 · 차수와 장소 · 근거 · 금액. 줄 전체를 누르면 고친다. */
function RoundRow({ round, no, onClick }: { round: Round; no: number; onClick: () => void }) {
  const n = round.attendees.length;
  return (
    <button
      type="button"
      onClick={onClick}
      className="flex w-full items-center gap-4 border-b border-border py-4 text-left outline-none focus-visible:outline-2 focus-visible:outline-foreground active:bg-muted"
    >
      <IconCircle name={pickIcon(round.memo)} />
      <span className="flex min-w-0 flex-1 flex-col">
        <span className="truncate text-body font-medium">
          {no}차{round.memo && ` · ${round.memo}`}
        </span>
        <span className="text-label text-muted-foreground">
          {n > 0 ? `${n}명 · 1인 ${num(Math.round(round.amount / n))}` : "사람을 골라 주세요"}
        </span>
      </span>
      <span className="shrink-0 font-num text-body">{num(round.amount)}</span>
    </button>
  );
}
