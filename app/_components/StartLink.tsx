"use client";

// 랜딩페이지의 시작 버튼 (docs/design.md 5-6)
// 처음 왔거나 지난 정산을 끝냈으면 → "모임 정산 시작하기"
// 이 휴대폰에 적던 정산이 있으면 → "적던 정산 이어서 하기" + 작은 "새 모임 시작하기"

import Link from "next/link";
import { buttonVariants } from "@/components/ui/button";
import { KEYS, isFinished, parseDraft, useStoredString } from "../_lib/localStore";

export default function StartLink() {
  // 저장소를 읽기 전(undefined)에는 처음 온 사람과 같은 버튼을 보여 준다
  const draft = parseDraft(useStoredString(KEYS.draft));
  const ongoing = draft && !isFinished(draft);

  return (
    <div className="flex flex-col gap-2 md:items-start">
      <Link href={draft && !ongoing ? "/home?new=1" : "/home"} className={buttonVariants({ className: "w-full md:w-auto" })}>
        {ongoing ? "적던 정산 이어서 하기" : "모임 정산 시작하기"}
      </Link>
      {ongoing ? (
        <Link href="/home?new=1" className={buttonVariants({ variant: "ghost", className: "w-full md:w-auto" })}>
          새 모임 시작하기
        </Link>
      ) : (
        <span className="text-center text-label text-muted-foreground">무료예요. 가입도 설치도 없어요</span>
      )}
    </div>
  );
}
