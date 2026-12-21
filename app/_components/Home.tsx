"use client";

// 홈 (Figma 흐름 v2 · A 시작 카드, D/F 진행 중, H 사람별 복사)
// 진행 중인 정산이 없으면 → 시작 카드
// 있으면 → 메인 카드(모임 이름·사람, 누르면 고치기) + 기록한 정산 목록 + 맨 아래 정산 추가
// 링크를 만든 뒤에는 → 사람별 복사 화면
// 모든 내용은 이 휴대폰에 저장된다. 서버에는 "정산하기"를 확인할 때 처음 저장한다 (D3).

import Link from "next/link";
import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { cardColor } from "../_lib/colors";
import { num } from "../_lib/format";
import {
  KEYS,
  MAX_ROUNDS,
  draftSnapshot,
  ensureDeviceId,
  parseDraft,
  useStoredString,
  type Draft,
} from "../_lib/localStore";
import ConfirmSheet from "./ConfirmSheet";
import Result from "./Result";
import RoundSheet from "./RoundSheet";
import { bigButton } from "./Sheet";
import StartSheet from "./StartSheet";

type Open = "start" | "meeting" | "confirm" | { round: number | null } | null;

export default function Home() {
  const rawDraft = useStoredString(KEYS.draft);
  const savedMyName = useStoredString(KEYS.myName);
  const savedRounding = useStoredString(KEYS.rounding);
  const [open, setOpen] = useState<Open>(null);
  const [viewRounds, setViewRounds] = useState(false); // 복사 화면에서 ← 로 돌아온 경우

  useEffect(() => {
    ensureDeviceId();
  }, []);

  // 서버에서 그릴 때와 첫 화면: 아직 휴대폰 저장소를 못 읽음
  if (rawDraft === undefined) {
    return <p className="py-10 text-sm text-muted-foreground">불러오는 중…</p>;
  }

  const draft = parseDraft(rawDraft);
  const close = () => setOpen(null);

  // 링크를 만들었고 그 뒤 바뀐 것이 없으면 → 사람별 복사
  if (draft?.link && draft.link.snapshot === draftSnapshot(draft) && !viewRounds) {
    return <Result draft={draft} onBack={() => setViewRounds(true)} />;
  }

  return (
    <div className="flex flex-1 flex-col">
      <header className="flex h-14 items-center justify-between">
        <h1 className="text-lg font-bold">N차 정산</h1>
        <Link
          href="/history"
          className="rounded-full border border-border bg-background px-3.5 py-1.5 text-sm font-medium"
        >
          지난 기록
        </Link>
      </header>

      {draft ? (
        <Meeting draft={draft} setOpen={setOpen} />
      ) : (
        <Welcome onStart={() => setOpen("start")} />
      )}

      <StartSheet
        open={open === "start" || open === "meeting"}
        onClose={close}
        draft={open === "meeting" ? draft : null}
        savedMyName={savedMyName}
        savedRounding={savedRounding}
      />
      {draft && (
        <>
          <RoundSheet
            draft={draft}
            index={typeof open === "object" && open ? open.round : undefined}
            onClose={close}
          />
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

/** A. 진행 중인 정산이 없을 때: 시작 카드 하나 */
function Welcome({ onStart }: { onStart: () => void }) {
  return (
    <div className="flex flex-col gap-4 pt-2">
      <div className="flex justify-between font-mono text-xs text-muted-foreground">
        <span>(00)</span>
        <span>NEW SETTLEMENT</span>
      </div>
      <h2 className="text-4xl font-medium tracking-tight">
        모임 정산,
        <br />
        <span className="text-muted-foreground">바로 시작.</span>
      </h2>
      <section className="flex flex-col gap-2.5 rounded-2xl bg-card px-5 py-6">
        <h3 className="text-xl font-bold">새 모임 정산</h3>
        <p className="text-muted-foreground">날짜, 제목, 카드 색, 함께 온 사람 이름만 적으면 시작돼요.</p>
        <div className="pt-3">
          <Button className="h-11 rounded-full px-5 text-base" onClick={onStart}>
            시작하기 →
          </Button>
        </div>
      </section>
      <p className="text-sm text-muted-foreground">지난 정산은 오른쪽 위 &lsquo;지난 기록&rsquo;에서 볼 수 있어요.</p>
    </div>
  );
}

/** D/F. 진행 중: 메인 카드(누르면 모임 정보) + 기록한 정산 목록 + 맨 아래 정산 추가 */
function Meeting({ draft, setOpen }: { draft: Draft; setOpen: (o: Open) => void }) {
  const isFull = draft.rounds.length >= MAX_ROUNDS;
  const c = cardColor(draft.color);

  return (
    <>
      <div className="flex flex-1 flex-col gap-4 pt-2 pb-6">
        <div className="flex justify-between font-mono text-xs text-muted-foreground">
          <span>(01)</span>
          <span>IN PROGRESS</span>
        </div>

        {/* 메인 카드: 모임 이름과 사람만. 누르면 날짜·이름·사람·색을 고치거나 정산을 지운다 */}
        <button
          className="flex min-h-44 flex-col justify-between gap-6 rounded-2xl px-5 py-6 text-left transition-transform active:scale-[0.99]"
          style={{ background: c.bg, color: c.fg }}
          onClick={() => setOpen("meeting")}
          aria-label={`${draft.title || "모임"} 모임 정보 고치기`}
        >
          <h2 className="text-3xl font-bold tracking-tight">{draft.title || "모임"}</h2>
          <p className="text-sm" style={{ color: c.muted }}>
            {draft.members.join(" · ")}
          </p>
        </button>

        {/* 기록한 정산: 적은 순서대로, 누르면 수정 */}
        <section className="flex flex-col pt-2">
          <div className="flex items-baseline justify-between pb-1">
            <h3 className="text-sm font-medium text-muted-foreground">기록한 정산</h3>
            <span className="text-sm text-muted-foreground">
              {draft.rounds.length > 0 ? `${draft.rounds.length}개 · 누르면 수정` : "0개"}
            </span>
          </div>
          {draft.rounds.length === 0 ? (
            <p className="py-3 text-sm text-muted-foreground">
              결제할 때마다 아래 &lsquo;정산 추가&rsquo;로 남겨요. 적은 순서대로 여기에 쌓여요.
            </p>
          ) : (
            <ul>
              {draft.rounds.map((r, i) => (
                <li key={i}>
                  <button
                    className="flex w-full items-center gap-3 border-b border-border py-3.5 text-left"
                    onClick={() => setOpen({ round: i })}
                  >
                    <span className="flex-1 truncate">
                      {i + 1}차{r.memo && ` · ${r.memo}`}
                    </span>
                    <span className="text-sm text-muted-foreground">
                      {r.attendees.length > 0 ? `${r.attendees.length}명` : "사람 없음"}
                    </span>
                    <span className="font-mono">{num(r.amount)}</span>
                  </button>
                </li>
              ))}
            </ul>
          )}
          {isFull && (
            <p className="pt-3 text-sm text-muted-foreground">정산은 최대 {MAX_ROUNDS}개까지 넣을 수 있어요</p>
          )}
        </section>
      </div>

      <div className="sticky bottom-0 -mx-5 flex gap-2 bg-background/95 px-5 pt-3 pb-6">
        {draft.rounds.length > 0 && (
          <Button variant="outline" className={`${bigButton} flex-1`} onClick={() => setOpen("confirm")}>
            {draft.link ? "다시 정산하기" : "정산하기"}
          </Button>
        )}
        <Button className={`${bigButton} flex-1`} disabled={isFull} onClick={() => setOpen({ round: null })}>
          정산 추가 +
        </Button>
      </div>
    </>
  );
}
