// 화면 확인용 예시 데이터 (모두 지어낸 이름과 금액)
// supabase/examples/insert_examples.sql 과 내용이 같아야 한다.

import type { Draft } from "../../_lib/localStore";

/** 예시라는 표시. delete_examples.sql이 이 기기 ID로 찾아 지운다. */
export const EXAMPLE_DEVICE_ID = "00000000-0000-4000-8000-00000000e5a1";

export type Example = Omit<Draft, "link" | "rounding" | "date"> & {
  slug: string;
  date: string;
  createdAt: string;
  rounding: "up" | "down";
};

export const YEAR_END: Example = {
  slug: "example-3rounds-000001",
  date: "2026-12-19",
  createdAt: "2026-12-20T11:00:00+09:00",
  title: "12/19 송년회",
  members: ["민수", "민지", "서연", "지훈", "하늘", "유나", "태오"],
  rounding: "down",
  rounds: [
    { amount: 120000, memo: "삼겹살집", attendees: ["민수", "민지", "서연", "지훈", "하늘", "유나", "태오"] },
    { amount: 60000, memo: "맥주집", attendees: ["민수", "민지", "지훈", "유나"] },
    { amount: 45000, memo: "코인노래방", attendees: ["민수", "지훈", "유나"] },
  ],
};

export const CLUB: Example = {
  slug: "example-6rounds-000002",
  date: "2026-12-12",
  createdAt: "2026-12-13T12:00:00+09:00",
  title: "동아리 종강 뒤풀이",
  members: ["민수", "민지", "서연", "지훈", "하늘", "유나", "태오", "도윤", "수아", "준호"],
  rounding: "up",
  rounds: [
    { amount: 238000, memo: "갈비집", attendees: ["민수", "민지", "서연", "지훈", "하늘", "유나", "태오", "도윤"] },
    { amount: 96500, memo: "호프", attendees: ["민수", "민지", "지훈", "하늘", "유나", "태오", "도윤", "수아"] },
    { amount: 54000, memo: "코인노래방", attendees: ["민수", "민지", "지훈", "유나", "수아", "준호"] },
    { amount: 71000, memo: "이자카야", attendees: ["민수", "지훈", "유나", "수아", "준호"] },
    { amount: 38000, memo: "국밥집", attendees: ["민수", "지훈", "수아", "준호"] },
    { amount: 13500, memo: "카페", attendees: ["민수", "지훈", "준호"] },
  ],
};

export const LUNCH: Example = {
  slug: "example-1rounds-000003",
  date: "2026-12-08",
  createdAt: "2026-12-08T13:30:00+09:00",
  title: "점심 번개",
  members: ["민수", "서연", "태오"],
  rounding: "up",
  rounds: [{ amount: 36000, memo: "국밥집", attendees: ["민수", "서연", "태오"] }],
};
