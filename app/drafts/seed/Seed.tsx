"use client";

// 화면 확인용: 이 브라우저의 홈 화면을 예시 상태로 바꾼다.
// 홈의 진행 중인 정산은 서버가 아니라 브라우저에만 있어서(D3) SQL로는 넣을 수 없다.
// 처음 누를 때 원래 내용을 따로 보관하고, "원래대로 되돌리기"로 복구한다.

import Link from "next/link";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { ReceiptSection } from "../../_components/parts";
import { KEYS, draftSnapshot, useStoredString, writeString, type Draft } from "../../_lib/localStore";
import { CLUB, EXAMPLE_DEVICE_ID, LUNCH, YEAR_END, type Example } from "./examples";

const BACKUP = "nchasan.exampleBackup";
const ALL_KEYS = Object.values(KEYS);

function backupOnce() {
  if (window.localStorage.getItem(BACKUP) !== null) return; // 이미 예시 상태면 원본을 덮어쓰지 않는다
  const saved = Object.fromEntries(ALL_KEYS.map((k) => [k, window.localStorage.getItem(k)]));
  writeString(BACKUP, JSON.stringify(saved));
}

function clearToExample() {
  backupOnce();
  for (const k of ALL_KEYS) writeString(k, null);
  // 예시 상태에서 만든 정산도 delete_examples.sql로 함께 지워지도록
  writeString(KEYS.deviceId, EXAMPLE_DEVICE_ID);
}

const toDraft = (e: Example): Draft => ({
  date: e.date,
  title: e.title,
  members: e.members,
  rounds: e.rounds,
  rounding: e.rounding,
});

const toCreated = (e: Example) => ({
  slug: e.slug,
  editKey: "", // 예시는 고치거나 지울 수 없다
  title: e.title,
  createdAt: e.createdAt,
  date: e.date,
  roundCount: e.rounds.length,
  memberCount: e.members.length,
});

export default function Seed() {
  const router = useRouter();
  const backup = useStoredString(BACKUP);

  function empty() {
    clearToExample();
    router.push("/home");
  }

  function stacked() {
    clearToExample();
    writeString(KEYS.myName, CLUB.members[0]);
    writeString(KEYS.draft, JSON.stringify(toDraft(CLUB)));
    router.push("/home");
  }

  function sent() {
    clearToExample();
    const draft = toDraft(YEAR_END);
    writeString(KEYS.myName, YEAR_END.members[0]);
    writeString(KEYS.created, JSON.stringify([YEAR_END, CLUB, LUNCH].map(toCreated)));
    writeString(
      KEYS.draft,
      JSON.stringify({ ...draft, link: { slug: YEAR_END.slug, snapshot: draftSnapshot(draft) } }),
    );
    router.push("/home");
  }

  function restore() {
    if (!backup) return;
    const saved = JSON.parse(backup) as Record<string, string | null>;
    for (const k of ALL_KEYS) writeString(k, saved[k] ?? null);
    writeString(BACKUP, null);
    router.push("/home");
  }

  return (
    <>
      <div className="flex flex-col gap-2">
        <h1 className="text-title font-bold">예시 화면 바꾸기</h1>
        <p className="text-label text-muted-foreground">
          이 브라우저의 홈 화면만 바뀌어요. 원래 내용은 따로 보관해 두고 아래에서 되돌릴 수 있어요.
        </p>
      </div>

      <ReceiptSection title="홈 화면">
        <div className="flex flex-col gap-2 pt-4">
          <Button variant="secondary" size="sm" onClick={empty}>
            아무것도 없는 상태
          </Button>
          <Button variant="secondary" size="sm" onClick={stacked}>
            6차까지 쌓인 상태
          </Button>
          <Button variant="secondary" size="sm" onClick={sent}>
            정산을 만든 뒤 (SQL 먼저 넣기)
          </Button>
        </div>
      </ReceiptSection>

      <ReceiptSection title="참석자 페이지" aside="SQL 먼저 넣기">
        <ul>
          {[YEAR_END, CLUB, LUNCH].map((e) => (
            <li key={e.slug}>
              <Link
                href={`/s/${e.slug}`}
                className="flex justify-between border-b border-border py-4 text-body outline-none focus-visible:outline-2 focus-visible:outline-foreground active:bg-muted"
              >
                <span>{e.title}</span>
                <span className="text-muted-foreground">{e.rounds.length}차</span>
              </Link>
            </li>
          ))}
        </ul>
      </ReceiptSection>

      <div className="flex flex-col gap-2">
        <Button disabled={!backup} onClick={restore}>
          원래대로 되돌리기
        </Button>
        <p className="text-label text-muted-foreground">
          {backup
            ? "지금 예시 상태예요. 되돌리면 예시 상태에서 적은 내용은 사라져요."
            : "지금은 원래 내용이에요. 되돌릴 것이 없어요."}
        </p>
      </div>
    </>
  );
}
