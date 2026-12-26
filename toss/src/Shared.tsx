// 토스 링크로 들어온 사람이 보는 화면. 내용은 웹 링크 페이지와 같은 SettlementView를 쓴다.

import { useEffect, useState } from "react";
import { Deleted, Message, NotFound, SettlementView } from "@/app/_components/SettlementView";
import type { ReadResult } from "@/app/_lib/readSettlement";
import { Button } from "@/components/ui/button";
import { readShared } from "./platform";

export default function Shared({ slug, person }: { slug: string; person?: string }) {
  const [result, setResult] = useState<ReadResult | "loading" | "failed">("loading");
  const [attempt, setAttempt] = useState(0);

  useEffect(() => {
    let alive = true;
    readShared(slug).then(
      (r) => alive && setResult(r),
      () => alive && setResult("failed"),
    );
    return () => {
      alive = false;
    };
  }, [slug, attempt]);

  if (result === "loading") return <p className="text-label text-muted-foreground">불러오는 중…</p>;
  if (result === "failed") {
    return (
      <Message
        title="정산을 불러오지 못했어요"
        body="인터넷 연결을 확인하고 다시 시도해 주세요."
        action={
          <Button
            onClick={() => {
              setResult("loading");
              setAttempt(attempt + 1);
            }}
          >
            다시 시도
          </Button>
        }
      />
    );
  }
  if (result.status === "not-found") return <NotFound />;
  if (result.status === "deleted") return <Deleted />;
  return <SettlementView slug={slug} settlement={result.settlement} person={person} />;
}
