// 첫 주소(/) = 랜딩페이지. 시작 버튼을 누르면 서비스 홈(/home)으로 간다. (docs/design.md 5-6). 타겟: "그냥 내가 긁을게" 하는 결제 담당자 (docs/04_prd.md 2)
// 첫 화면 제목과 마지막 문장은 연말용이다. 1월이 지나면 바꾼다.

import type { Metadata } from "next";
import Link from "next/link";
import { CopyIcon } from "lucide-react";
import type { ReactNode } from "react";
import { buttonVariants } from "@/components/ui/button";
import { CoinsArt, SplitArt, WhoArt, WhyArt } from "./_components/PainArt";
import { PartyArt } from "./_components/PartyArt";
import { LineItem, ReceiptSection, TotalLine } from "./_components/parts";
import StartLink from "./_components/StartLink";

const DESCRIPTION = "1차, 2차, 3차. 갈 때마다 사람이 바뀌어도 누가 얼마를 왜 내는지 나눠 드려요. 가입도 설치도 없어요.";

export const metadata: Metadata = {
  title: "N의 정산 · 차수마다 사람이 바뀌는 모임 정산",
  description: DESCRIPTION,
  openGraph: { title: "연말 모임은 즐거운데, 돈 계산은 머리 아프지 않나요?", description: DESCRIPTION },
};

const PAINS = [
  { Art: WhoArt, line: "2차에 누가 있었더라?", more: "다음 날 영수증을 보며 떠올려요." },
  { Art: SplitArt, line: "계산이 복잡해서 그냥 똑같이 나눴어요.", more: "1차만 있다 간 친구한테 미안했어요." },
  { Art: CoinsArt, line: "끝전은 늘 내가 냈어요.", more: "몇백 원이라 말하기도 애매해서요." },
  { Art: WhyArt, line: "“나 왜 이 금액이야?”", more: "한마디에 처음부터 다시 설명했어요." },
];

const PROMISES = [
  { line: "계좌는 내 휴대폰에만 저장해요.", more: "서버로 보내지 않아요." },
  { line: "이름과 금액은 정산 링크를 만들 때 저장돼요.", more: "링크가 있는 사람은 볼 수 있어요." },
  { line: "이름은 별명으로 적어도 괜찮아요." },
];

// "예시 정산 보기"가 여는 정산. DB에서 이 예시를 지우면 버튼이 깨진다.
const EXAMPLE = "/s/example-3rounds-000001";

export default function Landing() {
  return (
    <main className="mx-auto flex w-full max-w-4xl flex-1 flex-col px-4">
      <header className="flex h-16 items-center">
        <span className="text-body font-bold">N의 정산</span>
      </header>

      {/* 1. 첫 화면 */}
      <section className="grid items-center gap-8 pt-4 pb-8 md:grid-cols-2">
        <div className="flex flex-col gap-6">
          <h1 className="text-display font-bold break-keep">
            연말 모임은 즐거운데,
            <br />
            돈 계산은 <br className="md:hidden" />
            머리 아프지 않나요?
          </h1>
          <p className="text-body break-keep text-muted-foreground">
            먼저 긁은 사람이 설명까지 떠안지 않게.
            <br />
            차수마다 있던 사람끼리 나누고, 이유까지 적어 드려요.
          </p>
          <StartLink />
        </div>
        <div className="overflow-hidden rounded-card bg-card">
          <PartyArt />
        </div>
      </section>

      {/* 2. 공감 */}
      <Block title="혹시 이런 적 있나요?">
        <ul className="grid md:grid-cols-2 md:gap-x-8">
          {PAINS.map(({ Art, line, more }) => (
            <li key={line} className="flex items-center gap-4 border-b border-border py-4 break-keep">
              <Art />
              <span className="flex flex-col">
                <span className="text-body font-bold">{line}</span>
                <span className="text-label text-muted-foreground">{more}</span>
              </span>
            </li>
          ))}
        </ul>
        <p className="text-title font-bold break-keep">
          “그냥 내가 긁을게.”
          <br />그 말 한 사람이 계산에 설명까지 떠안지 않아도 돼요.
        </p>
      </Block>

      {/* 3. 방법. 안의 작은 화면은 보여 주기용이라 눌리지 않고, 화면 읽기에서도 숨긴다 */}
      <Block title="이렇게 하면 돼요">
        <ol className="grid gap-4 md:grid-cols-3">
          <Step no={1} title="그 자리에서 남겨요" text="금액을 적고, 있던 사람만 눌러요. 내일 기억을 더듬지 않아도 돼요.">
            <Pill on>✓ 민지</Pill>
            <Pill on>✓ 지훈</Pill>
            <Pill>+ 서연</Pill>
          </Step>
          <Step no={2} title="끝전을 어떻게 할지 골라요" text="올릴지 내릴지, 그 차이가 누구 몫인지 모두에게 보여요.">
            <Pill>올림</Pill>
            <Pill on>✓ 내림</Pill>
          </Step>
          <Step no={3} title="써 둔 글을 복사해 보내요" text="각자 보낼 금액과 이유가 적혀 있어요. 대화방에 붙여 넣기만 해요.">
            <span className="flex items-center gap-2 text-body">
              <b>민지</b>
              <CopyIcon className="size-4" />
              <span>
                <span className="font-num">32,100</span>원
              </span>
            </span>
          </Step>
        </ol>
      </Block>

      {/* 4. 받는 사람 화면 */}
      <Block title="받는 사람은 이렇게 봐요">
        <div className="grid items-center gap-8 md:grid-cols-2">
          <div className="flex flex-col gap-6 rounded-card bg-card p-6">
            <p className="text-title font-bold">
              민지님은
              <br />
              <span className="font-num font-semibold">32,100</span>원 보내면 돼요
            </p>
            <ReceiptSection title="내가 있던 차수" aside="2차">
              <LineItem label="1차 · 삼겹살집" note="120,000 ÷ 7명" amount={17143} />
              <LineItem label="2차 · 맥주집" note="60,000 ÷ 4명" amount={15000} />
              <LineItem label="끝전 내림" note="100원 단위 내림 · 차액은 민수 부담" amount={43} sign="-" />
              <TotalLine label="보낼 금액" amount={32100} />
            </ReceiptSection>
          </div>
          <div className="flex flex-col gap-6 md:items-start">
            <p className="text-body break-keep">
              <b>“나 왜 이 금액이야?”에는 링크가 답해요.</b>
              <br />
              <span className="text-muted-foreground">
                내가 있던 차수와 나눈 인원이 다 보여요. 받는 사람도 가입할 필요가 없어요.
              </span>
            </p>
            <Link href={EXAMPLE} className={buttonVariants({ variant: "secondary", className: "w-full md:w-auto" })}>
              예시 정산 보기
            </Link>
          </div>
        </div>
      </Block>

      {/* 5. 안심. 저장 방식(D3·D11)이 바뀌면 이 글도 같이 고친다 */}
      <Block title="안심하고 쓰세요">
        <ul className="grid md:grid-cols-3 md:gap-x-8">
          {PROMISES.map(({ line, more }) => (
            <li key={line} className="flex flex-col gap-1 border-b border-border py-4 break-keep">
              <span className="text-body font-bold">{line}</span>
              {more && <span className="text-label text-muted-foreground">{more}</span>}
            </li>
          ))}
        </ul>
      </Block>

      {/* 6. 이름 이야기 */}
      <Block title="N은 누구나 될 수 있어요">
        <p className="text-body break-keep">
          오늘은 내가, 다음엔 네가.
          <br />
          먼저 결제한 누구든 N이 돼요.
        </p>
      </Block>

      {/* 7. 마지막 */}
      <section className="flex flex-col gap-6 border-t-2 border-foreground py-8">
        <div className="flex flex-col gap-2 break-keep">
          <h2 className="text-display font-bold">
            올해 마지막 모임,
            <br />
            계산은 가볍게 끝내요.
          </h2>
          <p className="text-body text-muted-foreground">기억이 있을 때 남기면 내일이 편해요.</p>
        </div>
        <StartLink />
      </section>
    </main>
  );
}

function Block({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="flex flex-col gap-6 border-t border-border py-8">
      <h2 className="text-title font-bold break-keep">{title}</h2>
      {children}
    </section>
  );
}

function Step({ no, title, text, children }: { no: number; title: string; text: string; children: ReactNode }) {
  return (
    <li className="flex flex-col gap-4 rounded-card bg-card p-6">
      <span className="flex flex-col gap-1 break-keep">
        <span className="text-body font-bold">
          {no}. {title}
        </span>
        <span className="text-label text-muted-foreground">{text}</span>
      </span>
      <span className="mt-auto flex min-h-11 flex-wrap items-center gap-2" aria-hidden>
        {children}
      </span>
    </li>
  );
}

function Pill({ on, children }: { on?: boolean; children: ReactNode }) {
  return (
    <span
      className={`inline-flex h-8 items-center rounded-full px-4 text-label font-medium ${on ? "bg-primary text-primary-foreground" : "border border-border"}`}
    >
      {children}
    </span>
  );
}
