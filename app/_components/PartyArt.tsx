// docs/design.md 6. 컴포넌트 7. Illustration `scene`: 연말 식탁에 둘러앉은 사람들 (랜딩페이지).
// 굵은 검정 선 + 꽉 찬 검정 면. 장식이라 화면 읽기에서 숨긴다.

const INK = "var(--foreground)";
const PAPER = "var(--card)";

export function PartyArt() {
  return (
    <svg viewBox="0 0 360 240" className="block w-full" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      <path d="M-6 14Q60 46 122 20Q186 48 246 18Q306 46 368 12" fill="none" stroke={INK} strokeWidth="1.8"/>
      <path d="M18 23v3M15 26h6l1.5 6q-4.5 6 -9 0z" fill={PAPER} stroke={INK} strokeWidth="1.6"/>
      <path d="M46 30v3M43 33h6l1.5 6q-4.5 6 -9 0z" fill={PAPER} stroke={INK} strokeWidth="1.6"/>
      <path d="M78 31v3M75 34h6l1.5 6q-4.5 6 -9 0z" fill={PAPER} stroke={INK} strokeWidth="1.6"/>
      <path d="M106 25v3M103 28h6l1.5 6q-4.5 6 -9 0z" fill={PAPER} stroke={INK} strokeWidth="1.6"/>
      <path d="M140 27v3M137 30h6l1.5 6q-4.5 6 -9 0z" fill={INK} stroke={INK} strokeWidth="1.6"/>
      <path d="M168 33v3M165 36h6l1.5 6q-4.5 6 -9 0z" fill={INK} stroke={INK} strokeWidth="1.6"/>
      <path d="M202 33v3M199 36h6l1.5 6q-4.5 6 -9 0z" fill={PAPER} stroke={INK} strokeWidth="1.6"/>
      <path d="M230 25v3M227 28h6l1.5 6q-4.5 6 -9 0z" fill={PAPER} stroke={INK} strokeWidth="1.6"/>
      <path d="M264 26v3M261 29h6l1.5 6q-4.5 6 -9 0z" fill={INK} stroke={INK} strokeWidth="1.6"/>
      <path d="M294 31v3M291 34h6l1.5 6q-4.5 6 -9 0z" fill={PAPER} stroke={INK} strokeWidth="1.6"/>
      <path d="M326 28v3M323 31h6l1.5 6q-4.5 6 -9 0z" fill={PAPER} stroke={INK} strokeWidth="1.6"/>
      <path d="M350 19v3M347 22h6l1.5 6q-4.5 6 -9 0z" fill={PAPER} stroke={INK} strokeWidth="1.6"/>
      <g transform="translate(42 104)">
      <path d="M-7 14V32H7V14" fill={PAPER} stroke={INK} strokeWidth="2"/>
      <path d="M-8 30C-24 33 -34 42 -37 110H37C34 42 24 33 8 30Q0 38 -8 30z" fill={PAPER} stroke={INK} strokeWidth="2"/>
      <path d="M-30 48Q0 56 30 48M-33 60Q0 68 33 60M-35 72Q0 80 35 72M-36 84Q0 92 36 84" fill="none" stroke={INK} strokeWidth="3"/>
      </g>
      <g transform="translate(42 102) rotate(6)">
      <path d="M-15 -8C-17 8 -13 21 -1 23C11 23 17 10 15 -8C12 -22 -12 -22 -15 -8z" fill={PAPER} stroke={INK} strokeWidth="2"/>
      <path d="M-19 10C-28 6 -26 -4 -22 -7C-27 -16 -17 -24 -12 -22C-8 -31 6 -30 9 -23C18 -25 25 -14 21 -8C28 -2 25 8 19 11C10 14 14 -4 8 -9C0 -4 -10 -6 -13 -8C-14 0 -12 10 -19 10z" fill={INK} stroke={INK} strokeWidth="2"/>
      <path d="M-6 0v1.5M6 -1v1.5" fill="none" stroke={INK} strokeWidth="2.8"/>
      <path d="M0 0q5 6 -1 7" fill="none" stroke={INK} strokeWidth="1.6"/>
      <path d="M-6 11q6 9 11 0z" fill="none" stroke={INK} strokeWidth="1.8"/>
      </g>
      <g transform="translate(110 96)">
      <path d="M-7 14V32H7V14" fill={PAPER} stroke={INK} strokeWidth="2"/>
      <path d="M-8 30C-24 33 -34 42 -37 110H37C34 42 24 33 8 30Q0 38 -8 30z" fill={PAPER} stroke={INK} strokeWidth="2"/>
      </g>
      <g transform="translate(110 92) rotate(-5)">
      <path d="M-19 -6C-22 -30 20 -32 20 -6C22 14 24 30 28 42C10 48 -12 48 -27 42C-22 28 -20 12 -19 -6z" fill={INK} stroke={INK} strokeWidth="2"/>
      <path d="M-15 -8C-17 8 -13 21 -1 23C11 23 17 10 15 -8C12 -22 -12 -22 -15 -8z" fill={PAPER} stroke={INK} strokeWidth="2"/>
      <path d="M-15 -6C-10 -8 -4 -14 -2 -20C2 -12 10 -8 15 -7C14 -24 -14 -25 -15 -6z" fill={INK} stroke={INK} strokeWidth="2"/>
      <path d="M-8 0q2 -3 4 0M4 -1q2 -3 4 0" fill="none" stroke={INK} strokeWidth="2.8"/>
      <path d="M0 0q5 6 -1 7" fill="none" stroke={INK} strokeWidth="1.6"/>
      <path d="M-6 13q6 6 12 -1" fill="none" stroke={INK} strokeWidth="1.8"/>
      </g>
      <path d="M103 124V128M118 124V127" fill="none" stroke={INK} strokeWidth="1.4"/>
      <g transform="translate(182 88)">
      <path d="M-7 14V32H7V14" fill={PAPER} stroke={INK} strokeWidth="2"/>
      <path d="M-8 30C-24 33 -34 42 -37 110H37C34 42 24 33 8 30Q0 38 -8 30z" fill={PAPER} stroke={INK} strokeWidth="2"/>
      <ellipse cx="-20" cy="48" rx="1.6" ry="1.6" fill={INK} stroke={INK} strokeWidth="1"/>
      <ellipse cx="-6" cy="46" rx="1.6" ry="1.6" fill={INK} stroke={INK} strokeWidth="1"/>
      <ellipse cx="9" cy="47" rx="1.6" ry="1.6" fill={INK} stroke={INK} strokeWidth="1"/>
      <ellipse cx="22" cy="50" rx="1.6" ry="1.6" fill={INK} stroke={INK} strokeWidth="1"/>
      <ellipse cx="-26" cy="62" rx="1.6" ry="1.6" fill={INK} stroke={INK} strokeWidth="1"/>
      <ellipse cx="-13" cy="60" rx="1.6" ry="1.6" fill={INK} stroke={INK} strokeWidth="1"/>
      <ellipse cx="2" cy="60" rx="1.6" ry="1.6" fill={INK} stroke={INK} strokeWidth="1"/>
      <ellipse cx="16" cy="61" rx="1.6" ry="1.6" fill={INK} stroke={INK} strokeWidth="1"/>
      <ellipse cx="28" cy="64" rx="1.6" ry="1.6" fill={INK} stroke={INK} strokeWidth="1"/>
      <ellipse cx="-20" cy="75" rx="1.6" ry="1.6" fill={INK} stroke={INK} strokeWidth="1"/>
      <ellipse cx="-6" cy="74" rx="1.6" ry="1.6" fill={INK} stroke={INK} strokeWidth="1"/>
      <ellipse cx="9" cy="75" rx="1.6" ry="1.6" fill={INK} stroke={INK} strokeWidth="1"/>
      <ellipse cx="23" cy="77" rx="1.6" ry="1.6" fill={INK} stroke={INK} strokeWidth="1"/>
      </g>
      <g transform="translate(182 84) rotate(4)">
      <path d="M-16 -6C-20 -18 -8 -26 2 -24C14 -26 21 -16 16 -4" fill={PAPER} stroke={INK} strokeWidth="2"/>
      <path d="M-15 -8C-17 8 -13 21 -1 23C11 23 17 10 15 -8C12 -22 -12 -22 -15 -8z" fill={PAPER} stroke={INK} strokeWidth="2"/>
      <path d="M-15 -8C-10 -16 -6 -12 -2 -16C4 -12 8 -16 15 -9M-12 -14l3 5M-5 -18l2 6M4 -18l1 6M10 -15l0 6" fill="none" stroke={INK} strokeWidth="2"/>
      <path d="M-10 -18L3 -46L13 -18Q1 -12 -10 -18z" fill={PAPER} stroke={INK} strokeWidth="2"/>
      <path d="M-6 -28L8 -24M-1 -38L7 -36" fill="none" stroke={INK} strokeWidth="2"/>
      <ellipse cx="3" cy="-48" rx="3" ry="3" fill={INK} stroke={INK} strokeWidth="2"/>
      <path d="M-6 0v1.5M6 -1v1.5" fill="none" stroke={INK} strokeWidth="2.8"/>
      <path d="M0 5q3 4 -1 4" fill="none" stroke={INK} strokeWidth="1.6"/>
      <path d="M-6 13q7 7 12 -1z" fill="none" stroke={INK} strokeWidth="1.8"/>
      <ellipse cx="-7" cy="1" rx="5.5" ry="5" fill="none" stroke={INK} strokeWidth="1.8"/>
      <ellipse cx="7" cy="0" rx="5.5" ry="5" fill="none" stroke={INK} strokeWidth="1.8"/>
      <path d="M-1.5 0h3" fill="none" stroke={INK} strokeWidth="1.8"/>
      </g>
      <g transform="translate(252 96)">
      <path d="M-7 14V32H7V14" fill={PAPER} stroke={INK} strokeWidth="2"/>
      <path d="M-8 30C-24 33 -34 42 -37 110H37C34 42 24 33 8 30Q0 38 -8 30z" fill={PAPER} stroke={INK} strokeWidth="2"/>
      <path d="M-26 40V108M-13 34V108M13 34V108M26 40V108M-33 56H33M-36 74H36M-37 92H37" fill="none" stroke={INK} strokeWidth="1.5"/>
      </g>
      <g transform="translate(252 92) rotate(-4)">
      <path d="M-15 -8C-17 8 -13 21 -1 23C11 23 17 10 15 -8C12 -22 -12 -22 -15 -8z" fill={PAPER} stroke={INK} strokeWidth="2"/>
      <path d="M-16 -2C-22 -24 -6 -30 4 -26C18 -28 22 -12 16 -2C14 -8 12 -12 6 -13C-2 -10 -10 -12 -13 -10z" fill={INK} stroke={INK} strokeWidth="2"/>
      <path d="M-14 9l2 5M-10 16l1 4M-4 19v4M3 19v4M9 15l2 4M12 9l3 3" fill="none" stroke={INK} strokeWidth="1.8"/>
      <path d="M-6 0v1.5M6 -1v1.5" fill="none" stroke={INK} strokeWidth="2.8"/>
      <path d="M0 0q5 6 -1 7" fill="none" stroke={INK} strokeWidth="1.6"/>
      <path d="M-6 13q6 6 12 -1" fill="none" stroke={INK} strokeWidth="1.8"/>
      </g>
      <g transform="translate(320 104)">
      <path d="M-7 14V32H7V14" fill={PAPER} stroke={INK} strokeWidth="2"/>
      <path d="M-8 30C-24 33 -34 42 -37 110H37C34 42 24 33 8 30Q0 38 -8 30z" fill={INK} stroke={INK} strokeWidth="2"/>
      </g>
      <g transform="translate(320 102) rotate(-8)">
      <ellipse cx="4" cy="-29" rx="10" ry="9" fill={INK} stroke={INK} strokeWidth="2"/>
      <path d="M-15 -8C-17 8 -13 21 -1 23C11 23 17 10 15 -8C12 -22 -12 -22 -15 -8z" fill={PAPER} stroke={INK} strokeWidth="2"/>
      <path d="M-16 -2C-20 -20 -8 -25 2 -24C16 -24 20 -12 16 0C12 -6 8 -12 -2 -16C-6 -8 -12 -6 -16 -2z" fill={INK} stroke={INK} strokeWidth="2"/>
      <path d="M-8 0q2 -3 4 0M4 -1q2 -3 4 0" fill="none" stroke={INK} strokeWidth="2.8"/>
      <path d="M0 0q5 6 -1 7" fill="none" stroke={INK} strokeWidth="1.6"/>
      <path d="M-6 13q6 6 12 -1" fill="none" stroke={INK} strokeWidth="1.8"/>
      <ellipse cx="-16" cy="10" rx="1.6" ry="3" fill={PAPER} stroke={INK} strokeWidth="1.4"/>
      <ellipse cx="16" cy="8" rx="1.6" ry="3" fill={PAPER} stroke={INK} strokeWidth="1.4"/>
      </g>
      <path d="M-10 186Q90 178 180 180Q280 178 372 187V300H-10z" fill={PAPER} stroke={INK} strokeWidth="2"/>
      <path d="M-10 226Q180 218 372 227" fill="none" stroke={INK} strokeWidth="2"/>
      <path d="M30 232q-4 14 2 32M92 230q5 16 -1 34M160 229q-4 14 1 26M226 229q4 18 -2 34M292 231q-5 14 1 34M338 234q3 10 0 24" fill="none" stroke={INK} strokeWidth="1.5"/>
      <path d="M137 134Q138 164 156 146" fill="none" stroke={INK} strokeWidth="17"/>
      <path d="M126 143L137 134Q138 164 156 146" fill="none" stroke={PAPER} strokeWidth="13"/>
      <g transform="translate(161 124) rotate(10)">
      <path d="M-8 -16C-10 -2 -6 4 0 4C6 4 10 -2 8 -16z" fill={PAPER} stroke={INK} strokeWidth="2"/>
      <path d="M-8.4 -8C-8 -1 -5 3 0 3C5 3 8 -1 8.4 -8z" fill={INK} stroke={INK} strokeWidth="1"/>
      <path d="M0 4V17M-6 18Q0 16 6 18" fill="none" stroke={INK} strokeWidth="2"/>
      </g>
      <path d="M152 134C151 129 165 128 167 134C169 141 165 147 158 147C151 147 150 140 152 134z" fill={PAPER} stroke={INK} strokeWidth="2"/>
      <path d="M157 136h7M157 140h7" fill="none" stroke={INK} strokeWidth="1.4"/>
      <path d="M225 134Q224 164 208 148" fill="none" stroke={INK} strokeWidth="17"/>
      <path d="M238 126L225 134Q224 164 208 148" fill="none" stroke={PAPER} strokeWidth="13"/>
      <path d="M219 151l5 7M226 144l7 2" fill="none" stroke={INK} strokeWidth="1.4"/>
      <g transform="translate(203 126) rotate(-10)">
      <path d="M-7 -12L-5.5 11H5.5L7 -12z" fill={PAPER} stroke={INK} strokeWidth="2"/>
      <path d="M-5.3 -3L-4.4 9.6H4.4L5.3 -3z" fill={INK} stroke={INK} strokeWidth="1"/>
      <path d="M-7 -12Q0 -9 7 -12" fill="none" stroke={INK} strokeWidth="2"/>
      </g>
      <path d="M198 136C197 131 211 130 213 136C215 143 211 149 204 149C197 149 196 142 198 136z" fill={PAPER} stroke={INK} strokeWidth="2"/>
      <path d="M203 138h7M203 142h7" fill="none" stroke={INK} strokeWidth="1.4"/>
      <path d="M15 148Q12 184 46 184" fill="none" stroke={INK} strokeWidth="17"/>
      <path d="M26 138L15 148Q12 184 46 184" fill="none" stroke={PAPER} strokeWidth="13"/>
      <path d="M9 160l12 -1M14 174l9 -7" fill="none" stroke={INK} strokeWidth="3"/>
      <path d="M45 179C44 174 58 173 60 179C62 186 58 192 51 192C44 192 43 185 45 179z" fill={PAPER} stroke={INK} strokeWidth="2"/>
      <path d="M50 181h7M50 185h7" fill="none" stroke={INK} strokeWidth="1.4"/>
      <g transform="translate(54 172) rotate(-6)">
      <path d="M-7 -12L-5.5 11H5.5L7 -12z" fill={PAPER} stroke={INK} strokeWidth="2"/>
      <path d="M-5.3 -3L-4.4 9.6H4.4L5.3 -3z" fill={INK} stroke={INK} strokeWidth="1"/>
      <path d="M-7 -12Q0 -9 7 -12" fill="none" stroke={INK} strokeWidth="2"/>
      </g>
      <path d="M342 146Q346 184 318 186" fill="none" stroke={INK} strokeWidth="17"/>
      <path d="M342 146Q346 184 318 186" fill="none" stroke={INK} strokeWidth="13"/>
      <path d="M327 181l1 8" fill="none" stroke={PAPER} strokeWidth="1.6"/>
      <path d="M303 181C302 176 316 175 318 181C320 188 316 194 309 194C302 194 301 187 303 181z" fill={PAPER} stroke={INK} strokeWidth="2"/>
      <path d="M308 183h7M308 187h7" fill="none" stroke={INK} strokeWidth="1.4"/>
      <ellipse cx="110" cy="206" rx="30" ry="10.799999999999999" fill={PAPER} stroke={INK} strokeWidth="2"/>
      <ellipse cx="110" cy="205" rx="20.400000000000002" ry="6.6" fill="none" stroke={INK} strokeWidth="1.4"/>
      <path d="M95 203c2 -8 12 -8 13 -1M108 202c2 -9 14 -8 15 1M98 205h26" fill="none" stroke={INK} strokeWidth="2"/>
      <ellipse cx="102" cy="203" rx="5" ry="3" fill={INK} stroke={INK} strokeWidth="2"/>
      <ellipse cx="117" cy="203" rx="5" ry="3" fill={INK} stroke={INK} strokeWidth="2"/>
      <ellipse cx="228" cy="208" rx="32" ry="11.52" fill={PAPER} stroke={INK} strokeWidth="2"/>
      <ellipse cx="228" cy="207" rx="21.76" ry="7.04" fill="none" stroke={INK} strokeWidth="1.4"/>
      <path d="M210 206Q228 184 246 206z" fill={INK} stroke={INK} strokeWidth="2"/>
      <path d="M218 203l6 -9M227 203l5 -10M236 203l3 -6" fill="none" stroke={PAPER} strokeWidth="1.6"/>
      <g transform="translate(172 205)">
      <path d="M-3 -34V-24C-3 -19 -8 -18 -8 -11V12H8V-11C8 -18 3 -19 3 -24V-34z" fill={INK} stroke={INK} strokeWidth="2"/>
      <path d="M-8 -7H8V4H-8z" fill={PAPER} stroke={INK} strokeWidth="2"/>
      <path d="M-4 -2H4" fill="none" stroke={INK} strokeWidth="1.4"/>
      </g>
      <g transform="translate(290 206)">
      <path d="M-3 -34V-24C-3 -19 -8 -18 -8 -11V12H8V-11C8 -18 3 -19 3 -24V-34z" fill={INK} stroke={INK} strokeWidth="2"/>
      <path d="M-8 -7H8V4H-8z" fill={PAPER} stroke={INK} strokeWidth="2"/>
      <path d="M-4 -2H4" fill="none" stroke={INK} strokeWidth="1.4"/>
      </g>
      <g transform="translate(24 206) rotate(0)">
      <path d="M-7 -12L-5.5 11H5.5L7 -12z" fill={PAPER} stroke={INK} strokeWidth="2"/>
      <path d="M-7 -12Q0 -9 7 -12" fill="none" stroke={INK} strokeWidth="2"/>
      </g>
      <g transform="translate(70 210) rotate(0)">
      <path d="M-7 -12L-5.5 11H5.5L7 -12z" fill={PAPER} stroke={INK} strokeWidth="2"/>
      <path d="M-5.3 -3L-4.4 9.6H4.4L5.3 -3z" fill={INK} stroke={INK} strokeWidth="1"/>
      <path d="M-7 -12Q0 -9 7 -12" fill="none" stroke={INK} strokeWidth="2"/>
      </g>
      <g transform="translate(340 208) rotate(0)">
      <path d="M-7 -12L-5.5 11H5.5L7 -12z" fill={PAPER} stroke={INK} strokeWidth="2"/>
      <path d="M-5.3 -3L-4.4 9.6H4.4L5.3 -3z" fill={INK} stroke={INK} strokeWidth="1"/>
      <path d="M-7 -12Q0 -9 7 -12" fill="none" stroke={INK} strokeWidth="2"/>
      </g>
      <path d="M196 214v-16h6v16zM199 198v-3" fill={PAPER} stroke={INK} strokeWidth="1.6"/>
      <path d="M199 194q-4 -4 0 -9q4 5 0 9z" fill={INK} stroke={INK} strokeWidth="1"/>
      <path d="M142 213l14 -9M146 216l14 -9" fill="none" stroke={INK} strokeWidth="1.8"/>
    </svg>
  );
}
