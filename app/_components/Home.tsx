"use client";

// 홈 (Figma 흐름 v2 · A 시작 카드, D/F 진행 중, H 사람별 복사)
// 진행 중인 정산이 없으면 → 시작 카드
// 있으면 → 메인 카드(날짜·제목·사람) + 기록한 정산 목록 + 정산하기
// 링크를 만든 뒤에는 → 사람별 복사 화면
// 모든 내용은 이 휴대폰에 저장된다. 서버에는 "정산하기"를 확인할 때 처음 저장한다 (D3).

import Link from "next/link";
import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { num, shortDate } from "../_lib/format";
import {
  KEYS,
  MAX_ROUNDS,
  draftSnapshot,
  ensureDeviceId,
  parseDraft,
  saveDraft,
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
      <h2 className="text-4xl font-medium">
        모임 정산,
        <br />
        <span className="text-muted-foreground">바로 시작.</span>
      </h2>
      <section className="flex flex-col gap-2.5 rounded-2xl bg-panel px-5 py-6 text-panel-foreground">
        <span className="font-mono text-xs text-panel-muted">01 NOW</span>
        <h3 className="text-xl font-bold">새 모임 정산</h3>
        <p className="text-panel-muted">날짜, 제목, 함께 온 사람 이름만 적으면 시작돼요.</p>
        <div className="pt-3">
          <Button
            className="h-11 rounded-full bg-background px-5 text-base text-foreground hover:bg-background/90"
            onClick={onStart}
          >
            시작하기 →
          </Button>
        </div>
      </section>
      <p className="text-sm text-muted-foreground">지난 정산은 오른쪽 위 &lsquo;지난 기록&rsquo;에서 볼 수 있어요.</p>
    </div>
  );
}

/** D/F. 진행 중: 메인 카드 + 기록한 정산 목록 + 정산하기 */
function Meeting({ draft, setOpen }: { draft: Draft; setOpen: (o: Open) => void }) {
  const isFull = draft.rounds.length >= MAX_ROUNDS;
  const date = shortDate(draft.date);

  return (
    <>
      <div className="flex flex-1 flex-col gap-4 pt-2 pb-6">
        <div className="flex justify-between font-mono text-xs text-muted-foreground">
          <span>(01)</span>
          <span>IN PROGRESS</span>
        </div>

        <section className="flex flex-col gap-2.5 rounded-2xl bg-panel px-5 py-6 text-panel-foreground">
          <span className="font-mono text-xs text-panel-muted">01 NOW{date && ` · ${date}`}</span>
          <h2 className="text-xl font-bold">{draft.title || "모임"}</h2>
          <p className="text-sm text-panel-muted">
            {draft.members.join(" ")} · {draft.members.length}명
          </p>
          <div className="flex items-center gap-4 pt-3">
            <Button
              className="h-11 rounded-full bg-background px-5 text-base text-foreground hover:bg-background/90"
              disabled={isFull}
              onClick={() => setOpen({ round: null })}
            >
              정산 추가 +
            </Button>
            <button className="text-sm text-panel-muted underline underline-offset-4" onClick={() => setOpen("meeting")}>
              모임 고치기
            </button>
          </div>
          {isFull && <p className="text-sm text-panel-muted">정산은 최대 {MAX_ROUNDS}개까지 넣을 수 있어요</p>}
        </section>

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
              결제할 때마다 위 &lsquo;정산 추가&rsquo;로 남겨요. 적은 순서대로 여기에 쌓여요.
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
          <button
            className="self-start pt-6 text-sm text-muted-foreground underline underline-offset-4"
            onClick={() => {
              if (confirm("적은 모임과 정산을 지우고 처음으로 돌아갈까요?")) saveDraft(null);
            }}
          >
            이 정산 그만두기
          </button>
        </section>
      </div>

      {draft.rounds.length > 0 && (
        <div className="sticky bottom-0 -mx-5 bg-background/95 px-5 pt-3 pb-6">
          <Button className={bigButton} onClick={() => setOpen("confirm")}>
            {draft.link ? "다시 정산하기" : "정산하기"}
          </Button>
        </div>
      )}
    </>
  );
}
