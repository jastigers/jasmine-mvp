"use client";

import Link from "next/link";
import { SHOW_BACK } from "@/app/_lib/platform";
import { buttonVariants } from "@/components/ui/button";
import { IconCircle } from "../_components/Illustration";
import { EmptyState } from "../_components/parts";
import { localIso, shortDate } from "../_lib/format";
import { KEYS, parseCreated, parseDraft, useStoredString } from "../_lib/localStore";

export default function History() {
  const rawCreated = useStoredString(KEYS.created);
  const rawDraft = useStoredString(KEYS.draft);

  const header = (
    <header className="flex h-16 items-center gap-2">
      {SHOW_BACK && (
        <Link
          href="/home"
          className="-ml-3 flex size-11 items-center justify-center rounded-card text-title outline-none focus-visible:outline-2 focus-visible:outline-foreground active:bg-muted"
          aria-label="홈으로"
        >
          ←
        </Link>
      )}
      <h1 className="text-body font-bold">지난 기록</h1>
    </header>
  );

  if (rawCreated === undefined) {
    return (
      <>
        {header}
        <p className="text-label text-muted-foreground">불러오는 중…</p>
      </>
    );
  }

  const created = parseCreated(rawCreated);
  const draft = parseDraft(rawDraft);
  // 진행 중인 정산이 이미 링크를 만들었다면 목록에도 있다 → 위에 한 번만 보여 준다
  const ongoing = draft && !draft.link ? draft : null;

  const rowClass =
    "flex items-center gap-4 border-b border-border py-4 outline-none focus-visible:outline-2 focus-visible:outline-foreground active:bg-muted";

  return (
    <>
      {header}
      <div className="flex flex-col gap-2 pt-2 pb-10">
        <div className="flex items-baseline justify-between border-b-2 border-foreground pb-2">
          <h2 className="text-label font-bold">이 휴대폰에서 만든 정산</h2>
          <span className="text-label text-muted-foreground">{created.length + (ongoing ? 1 : 0)}개</span>
        </div>
        {!ongoing && created.length === 0 ? (
          <div className="pt-2">
            <EmptyState
              action={
                <Link href="/home" className={buttonVariants()}>
                  첫 모임 정산 시작하기
                </Link>
              }
            >
              아직 만든 정산이 없어요.
            </EmptyState>
          </div>
        ) : (
          <ul>
            {ongoing && (
              <li>
                <Link href="/home" className={rowClass}>
                  <IconCircle name="receipt" />
                  <span className="flex min-w-0 flex-1 flex-col">
                    <span className="truncate text-body font-medium">{ongoing.title || "모임"}</span>
                    <span className="text-label text-muted-foreground">진행 중 · {ongoing.members.length}명</span>
                  </span>
                  <span className="shrink-0 text-body">{ongoing.rounds.length}차</span>
                </Link>
              </li>
            )}
            {created.map((c) => (
              <li key={c.slug}>
                <Link href={`/s/${c.slug}`} className={rowClass}>
                  <IconCircle name="receipt" />
                  <span className="flex min-w-0 flex-1 flex-col">
                    <span className="truncate text-body font-medium">{c.title || "모임"}</span>
                    <span className="text-label text-muted-foreground">
                      {shortDate(c.date) || shortDate(localIso(new Date(c.createdAt)))}
                      {c.memberCount ? ` · ${c.memberCount}명` : ""}
                    </span>
                  </span>
                  {c.roundCount ? <span className="shrink-0 text-body">{c.roundCount}차</span> : null}
                </Link>
              </li>
            ))}
          </ul>
        )}
      </div>
    </>
  );
}
