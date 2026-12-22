// docs/design.md 6. 컴포넌트 7. Illustration `spot`: 랜딩페이지 "혹시 이런 적 있나요?" 옆의 작은 그림.
// 굵은 검정 선 + 꽉 찬 검정 면. 장식이라 화면 읽기에서 숨긴다.

import type { ReactNode } from "react";

const INK = "var(--foreground)";
const PAPER = "var(--background)";

function Spot({ children }: { children: ReactNode }) {
  return (
    <svg viewBox="0 0 78 80" className="size-20 shrink-0" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      {children}
    </svg>
  );
}

/** 영수증을 보며 갸웃하는 사람 */
export function WhoArt() {
  return (
    <Spot>
      <path d="M5 78C5 62 12 55 23 54H33C44 55 50 62 51 78z" fill={INK} stroke={INK} strokeWidth="2"/>
      <path d="M22 46V55Q28 60 34 55V46" fill={PAPER} stroke={INK} strokeWidth="2"/>
      <g transform="rotate(-8 28 34)">
      <path d="M15 30C14 46 19 52 28 52C37 52 42 45 41 30C39 19 17 19 15 30z" fill={PAPER} stroke={INK} strokeWidth="2"/>
      <path d="M13 36C8 20 18 12 28 14C40 11 48 20 43 35C41 29 38 26 33 25C28 29 20 30 16 28C15 31 14 34 13 36z" fill={INK} stroke={INK} strokeWidth="2"/>
      <path d="M23 35v1.5M33 35v1.5" fill="none" stroke={INK} strokeWidth="2.8"/>
      <path d="M28 37q3 4 -1 5" fill="none" stroke={INK} strokeWidth="1.6"/>
      <path d="M24 47q3 -2 6 0" fill="none" stroke={INK} strokeWidth="1.8"/>
      <path d="M20 31l5 -1M31 29l5 2" fill="none" stroke={INK} strokeWidth="1.6"/>
      </g>
      <path d="M52 34H72V75L68.700 72L65.300 75L62 72L58.700 75L55.300 72L52 75z" fill={PAPER} stroke={INK} strokeWidth="2"/>
      <path d="M57 42h10M57 49h4M65 49h2M57 56h4M65 56h2M57 63h10" fill="none" stroke={INK} strokeWidth="1.8"/>
      <path d="M54 66C48 62 46 68 48 72C50 76 56 75 57 71C58 68 56 67 54 66z" fill={PAPER} stroke={INK} strokeWidth="2"/>
      <path d="M53 12C53 5 63 5 63 12C63 16 58 16 58 21M58 26v.5" fill="none" stroke={INK} strokeWidth="2.6"/>
    </Spot>
  );
}

/** 똑같이 자른 피자와 계산기 */
export function SplitArt() {
  return (
    <Spot>
      <ellipse cx="33" cy="42" rx="28" ry="28" fill={PAPER} stroke={INK} strokeWidth="2"/>
      <ellipse cx="33" cy="42" rx="22.5" ry="22.5" fill="none" stroke={INK} strokeWidth="1.6"/>
      <path d="M33 19.500V64.500M13.500 30.750L52.500 53.250M13.500 53.250L52.500 30.750" fill="none" stroke={INK} strokeWidth="2"/>
      <ellipse cx="26" cy="29" rx="3" ry="3" fill={INK} stroke={INK} strokeWidth="2"/>
      <ellipse cx="40" cy="29" rx="3" ry="3" fill={INK} stroke={INK} strokeWidth="2"/>
      <ellipse cx="48" cy="42" rx="3" ry="3" fill={INK} stroke={INK} strokeWidth="2"/>
      <ellipse cx="40" cy="55" rx="3" ry="3" fill={INK} stroke={INK} strokeWidth="2"/>
      <ellipse cx="26" cy="55" rx="3" ry="3" fill={INK} stroke={INK} strokeWidth="2"/>
      <ellipse cx="18" cy="42" rx="3" ry="3" fill={INK} stroke={INK} strokeWidth="2"/>
      <path d="M50 44H73Q75 44 75 46V74Q75 76 73 76H50Q48 76 48 74V46Q48 44 50 44z" fill={PAPER} stroke={INK} strokeWidth="2"/>
      <path d="M52.500 48.500H70.500V55H52.500z" fill={INK} stroke={INK} strokeWidth="2"/>
      <path d="M54 61h.1M61.500 61h.1M69 61h.1M54 66h.1M61.500 66h.1M54 71h.1M61.500 71h.1" fill="none" stroke={INK} strokeWidth="3.6"/>
      <path d="M69 66v5" fill="none" stroke={INK} strokeWidth="3.6"/>
    </Spot>
  );
}

/** 손바닥 위에 쌓인 동전 */
export function CoinsArt() {
  return (
    <Spot>
      <path d="M2 56H15V77H2z" fill={INK} stroke={INK} strokeWidth="2"/>
      <path d="M15 58C22 53 28 53 33 57H45C51 57 51 64 45 64H36H47L64 54C70 51 74 57 69 61L51 73C48 75 45 76 41 76H15z" fill={PAPER} stroke={INK} strokeWidth="2"/>
      <ellipse cx="38" cy="49" rx="11" ry="4" fill={PAPER} stroke={INK} strokeWidth="2"/>
      <ellipse cx="38" cy="44" rx="11" ry="4" fill={PAPER} stroke={INK} strokeWidth="2"/>
      <ellipse cx="38" cy="39" rx="11" ry="4" fill={PAPER} stroke={INK} strokeWidth="2"/>
      <path d="M34 39h8" fill="none" stroke={INK} strokeWidth="1.6"/>
      <ellipse cx="60" cy="34" rx="9" ry="9" fill={PAPER} stroke={INK} strokeWidth="2"/>
      <path d="M56 31l2 6l2 -5l2 5l2 -6" fill="none" stroke={INK} strokeWidth="1.6"/>
      <ellipse cx="36" cy="17" rx="8" ry="8" fill={INK} stroke={INK} strokeWidth="2"/>
      <path d="M32.500 14.500l1.700 5l1.800 -4l1.800 4l1.700 -5" fill="none" stroke={PAPER} strokeWidth="1.6"/>
      <path d="M60 15v5M52 21l2 3M23 25l3 3M22 14h4" fill="none" stroke={INK} strokeWidth="1.8"/>
    </Spot>
  );
}

/** 물음표 말풍선이 뜬 대화방 */
export function WhyArt() {
  return (
    <Spot>
      <path d="M16 6H46Q51 6 51 11V71Q51 76 46 76H16Q11 76 11 71V11Q11 6 16 6z" fill={PAPER} stroke={INK} strokeWidth="2"/>
      <path d="M27 11.500h8" fill="none" stroke={INK} strokeWidth="2"/>
      <path d="M17 47H34Q37 47 37 50V54Q37 57 34 57H21L17 60z" fill={PAPER} stroke={INK} strokeWidth="2"/>
      <path d="M22 52h10" fill="none" stroke={INK} strokeWidth="1.8"/>
      <path d="M28 63H42Q45 63 45 66V71H28Q25 71 25 68V66Q25 63 28 63z" fill={INK} stroke={INK} strokeWidth="2"/>
      <path d="M30 16H69Q75 16 75 22V34Q75 40 69 40H40L31 47V40H30Q24 40 24 34V22Q24 16 30 16z" fill={INK} stroke={INK} strokeWidth="2"/>
      <path d="M31 24.500C31 19.500 39 19.500 39 24.500C39 28 35 27.500 35 31M35 35v.3" fill="none" stroke={PAPER} strokeWidth="2.4"/>
      <path d="M45 24.500C45 19.500 53 19.500 53 24.500C53 28 49 27.500 49 31M49 35v.3" fill="none" stroke={PAPER} strokeWidth="2.4"/>
      <path d="M59 24.500C59 19.500 67 19.500 67 24.500C67 28 63 27.500 63 31M63 35v.3" fill="none" stroke={PAPER} strokeWidth="2.4"/>
    </Spot>
  );
}
