"use client";

import Link from "next/link";
import { localIso, shortDate } from "../_lib/format";
import { KEYS, parseCreated, parseDraft, useStoredString } from "../_lib/localStore";

export default function History() {
  const rawCreated = useStoredString(KEYS.created);
  const rawDraft = useStoredString(KEYS.draft);

  const header = (
    <header className="flex h-14 items-center gap-3">
      <Link href="/" className="-ml-1 px-1 text-xl" aria-label="홈으로">
        ←
      </Link>
      <h1 className="text-lg font-bold">지난 정산</h1>
    </header>
  );

  if (rawCreated === undefined) {
    return (
      <>
        {header}
        <p className="text-sm text-muted-foreground">불러오는 중…</p>
      </>
    );
  }

  const created = parseCreated(rawCreated);
  const draft = parseDraft(rawDraft);
  // 진행 중인 정산이 이미 링크를 만들었다면 목록에도 있다 → 위에 한 번만 보여 준다
  const ongoing = draft && !draft.link ? draft : null;

  return (
    <>
      {header}
      <p className="pb-1 text-sm text-muted-foreground">이 휴대폰에서 만든 정산이에요</p>
      <ul>
        {ongoing && (
          <li>
            <Link href="/" className="flex items-center gap-3 border-b border-border py-3.5">
              <span className="flex-1 truncate">{ongoing.title || "모임"}</span>
              <span className="text-sm text-muted-foreground">진행 중 · {ongoing.members.length}명</span>
              <span className="font-mono">{ongoing.rounds.length}차</span>
            </Link>
          </li>
        )}
        {created.map((c) => (
          <li key={c.slug}>
            <Link href={`/s/${c.slug}`} className="flex items-center gap-3 border-b border-border py-3.5">
              <span className="flex flex-1 flex-col truncate">
                <span className="truncate">{c.title || "모임"}</span>
                <span className="text-xs text-muted-foreground">
                  {shortDate(c.date) || shortDate(localIso(new Date(c.createdAt)))}
                </span>
              </span>
              <span className="text-sm text-muted-foreground">
                링크{c.memberCount ? ` · ${c.memberCount}명` : ""}
              </span>
              {c.roundCount ? <span className="font-mono">{c.roundCount}차</span> : null}
            </Link>
          </li>
        ))}
      </ul>
      {!ongoing && created.length === 0 && (
        <p className="py-6 text-sm text-muted-foreground">아직 만든 정산이 없어요.</p>
      )}
    </>
  );
}
