// docs/design.md 4 · 6-7 Illustration: 검정 한 줄 그림. 장식이라 화면 읽기에서 숨긴다.
// 차수를 적을 때 따로 고르지 않고, 장소 이름 낱말로 자동으로 고른다 [가정].

export type IconName = "meat" | "glass" | "mic" | "cup" | "bowl" | "receipt";

const WORDS: [IconName, RegExp][] = [
  ["mic", /노래|코인|가라오케|karaoke/i],
  ["cup", /카페|커피|디저트|빵|베이커리|케이크|cafe|coffee/i],
  ["glass", /맥주|호프|술|포차|포장마차|와인|이자카야|펍|소주|막걸리|bar|beer|pub/i],
  ["meat", /고기|삼겹|갈비|곱창|막창|닭|치킨|족발|보쌈|구이|양꼬치|bbq/i],
  ["bowl", /국밥|라면|면|밥|식당|한식|중식|일식|분식|국수|찌개|탕|파스타|피자|초밥/i],
];

export function pickIcon(memo: string | undefined): IconName {
  for (const [name, re] of WORDS) if (memo && re.test(memo)) return name;
  return "receipt";
}

const PATHS: Record<IconName, React.ReactNode> = {
  receipt: (
    <>
      <path d="M6 3h12v18l-2-1.5-2 1.5-2-1.5-2 1.5-2-1.5L6 21z" />
      <path d="M9 8h6M9 12h6M9 16h3" />
    </>
  ),
  glass: (
    <>
      <path d="M6 8h9v11a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2z" />
      <path d="M15 11h2a2 2 0 0 1 2 2v2a2 2 0 0 1-2 2h-2" />
      <path d="M6 8a2 2 0 0 1 2-3 2.5 2.5 0 0 1 4 0 2 2 0 0 1 3 3" />
      <path d="M9.5 12v5M12 12v5" />
    </>
  ),
  mic: (
    <>
      <rect x="9" y="3" width="6" height="11" rx="3" />
      <path d="M6 11a6 6 0 0 0 12 0M12 17v4M9 21h6" />
    </>
  ),
  cup: (
    <>
      <path d="M5 9h11v5a5 5 0 0 1-5 5h-1a5 5 0 0 1-5-5z" />
      <path d="M16 10.5h1.5a2.5 2.5 0 0 1 0 5H16" />
      <path d="M9 3.5v2.5M12 3.5v2.5" />
      <path d="M4 21h13" />
    </>
  ),
  bowl: (
    <>
      <path d="M3 12h18a9 8 0 0 1-18 0z" />
      <path d="M14 3l-3 9M19 4l-5 8M9 20h6" />
    </>
  ),
  meat: (
    <>
      <path d="M7 6.5c3-2.5 9.5-2.5 11.5 1.5s-.5 9-5.5 10S4.5 18 4 14s0-5.5 3-7.5z" />
      <circle cx="14.5" cy="10.5" r="2" />
      <path d="M8 14c1 1 2.5 1.5 4 1.2" />
    </>
  ),
};

export function Icon({ name, size = 24 }: { name: IconName; size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.6}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden
    >
      {PATHS[name]}
    </svg>
  );
}

/** circle: RoundRow 왼쪽 지름 40 동그라미 */
export function IconCircle({ name }: { name: IconName }) {
  return (
    <span className="flex size-10 shrink-0 items-center justify-center rounded-full bg-muted text-foreground" aria-hidden>
      <Icon name={name} />
    </span>
  );
}

/** card: 모임 카드 위쪽 그림. 차수 그림을 순서대로 선으로 잇는다 (1차 → 2차 → 3차). */
export function JourneyArt({ icons }: { icons: IconName[] }) {
  const list = icons.length > 0 ? icons.slice(0, 5) : (["receipt"] as IconName[]);
  return (
    <span className="relative flex h-30 items-center justify-center rounded-card bg-background" aria-hidden>
      {list.length > 1 && <span className="absolute inset-x-10 top-1/2 border-t border-dashed border-foreground" />}
      <span className="relative flex w-full items-center justify-around px-4">
        {list.map((n, i) => (
          <span key={i} className="flex size-14 items-center justify-center rounded-full bg-card text-foreground shadow-[inset_0_0_0_1.5px_var(--foreground)]">
            <Icon name={n} size={28} />
          </span>
        ))}
      </span>
    </span>
  );
}
