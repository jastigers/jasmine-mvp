// docs/design.md 6-7 Illustration `scene`: 위에서 내려다본 술자리 식탁.
// 굵은 검정 선 + 꽉 찬 검정 면. 장식이라 화면 읽기에서 숨긴다.
// 양옆은 카드 가장자리에서 잘리게 그렸다. 카드 위쪽에 여백 없이 꽉 채워서 쓴다.

const INK = "var(--foreground)";
const PAPER = "var(--card)";

export function TableArt() {
  return (
    <svg
      viewBox="0 10 320 180"
      className="block w-full border-b border-foreground"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden
    >
      <path d="M64.0 182.0L64.8 185.4L64.7 188.9L63.5 192.2L61.5 195.2L59.2 197.9L57.2 200.7L55.6 203.6L54.2 206.8L52.4 210.0L49.9 212.6L46.7 214.4L43.0 215.5L39.3 216.2L35.9 217.1L32.6 218.4L29.3 220.1L25.7 221.4L22.0 221.9L18.3 221.4L14.7 220.1L11.4 218.4L8.1 217.1L4.7 216.2L1.0 215.5L-2.7 214.4L-5.9 212.6L-8.4 210.0L-10.2 206.8L-11.6 203.6L-13.2 200.7L-15.2 197.9L-17.5 195.2L-19.5 192.2L-20.7 188.9L-20.8 185.4L-20.0 182.0L-18.9 178.7L-18.0 175.5L-17.6 172.2L-17.5 168.8L-17.0 165.3L-15.6 162.0L-13.2 159.3L-10.2 157.2L-7.0 155.3L-4.1 153.4L-1.5 151.1L1.0 148.5L3.8 146.2L7.2 144.5L10.9 143.8L14.7 143.9L18.4 144.4L22.0 144.6L25.6 144.4L29.3 143.9L33.1 143.8L36.8 144.5L40.2 146.2L43.0 148.5L45.5 151.1L48.1 153.4L51.0 155.3L54.2 157.2L57.2 159.3L59.6 162.0L61.0 165.3L61.5 168.8L61.6 172.2L62.0 175.5L62.9 178.7z" fill={PAPER} stroke={INK} strokeWidth="1.8"/>
      <ellipse cx="22" cy="182" rx="29" ry="26" fill="none" stroke={INK} strokeWidth="1.8"/>
      <path d="M4 172C10 164 24 166 28 174C34 184 20 192 10 188C2 186 0 178 4 172z" fill={INK} stroke={INK} strokeWidth="1.8"/>
      <path d="M36 190q5 -4 3 -10" fill="none" stroke={INK} strokeWidth="1.8"/>
      <path d="M212.0 116.0L213.1 120.6L212.0 125.1L209.4 129.2L207.3 133.2L206.5 137.7L205.5 142.3L202.8 146.1L198.5 148.8L194.6 151.5L191.7 155.1L188.7 159.0L184.6 161.6L179.6 162.5L174.7 163.2L170.3 165.1L165.9 167.6L161.0 168.5L156.0 167.5L151.2 166.1L146.4 165.9L141.3 166.4L136.4 165.6L132.2 162.9L128.6 159.7L124.5 157.4L119.7 155.8L115.4 153.3L112.7 149.4L111.0 145.0L108.6 141.2L105.0 137.9L102.1 134.1L101.2 129.5L101.7 124.8L101.5 120.4L100.0 116.0L98.9 111.4L100.0 106.9L102.6 102.8L104.7 98.8L105.5 94.3L106.5 89.7L109.2 85.9L113.5 83.2L117.4 80.5L120.3 76.9L123.3 73.0L127.4 70.4L132.4 69.5L137.3 68.8L141.7 66.9L146.1 64.4L151.0 63.5L156.0 64.5L160.8 65.9L165.6 66.1L170.7 65.6L175.6 66.4L179.8 69.1L183.4 72.3L187.5 74.6L192.3 76.2L196.6 78.7L199.3 82.6L201.0 87.0L203.4 90.8L207.0 94.1L209.9 97.9L210.8 102.5L210.3 107.2L210.5 111.6z" fill={PAPER} stroke={INK} strokeWidth="1.8"/>
      <ellipse cx="156" cy="116" rx="42" ry="38" fill="none" stroke={INK} strokeWidth="1.8"/>
      <g transform="translate(140 104) rotate(-24)">
      <path d="M-13 -4C-8 -9 6 -9 12 -5C16 0 12 7 4 7C-4 6 -10 9 -14 4C-16 1 -15 -2 -13 -4z" fill={INK} stroke={INK} strokeWidth="1.8"/>
      <path d="M-9 0Q-2 -4 7 -1" fill="none" stroke={PAPER} strokeWidth="1.4"/>
      <path d="M-6 4Q0 1 8 3" fill="none" stroke={PAPER} strokeWidth="1.2"/>
      </g>
      <g transform="translate(166 100) rotate(28)">
      <path d="M-13 -4C-8 -9 6 -9 12 -5C16 0 12 7 4 7C-4 6 -10 9 -14 4C-16 1 -15 -2 -13 -4z" fill={INK} stroke={INK} strokeWidth="1.8"/>
      <path d="M-9 0Q-2 -4 7 -1" fill="none" stroke={PAPER} strokeWidth="1.4"/>
      <path d="M-6 4Q0 1 8 3" fill="none" stroke={PAPER} strokeWidth="1.2"/>
      </g>
      <g transform="translate(142 122) rotate(12)">
      <path d="M-13 -4C-8 -9 6 -9 12 -5C16 0 12 7 4 7C-4 6 -10 9 -14 4C-16 1 -15 -2 -13 -4z" fill={INK} stroke={INK} strokeWidth="1.8"/>
      <path d="M-9 0Q-2 -4 7 -1" fill="none" stroke={PAPER} strokeWidth="1.4"/>
      <path d="M-6 4Q0 1 8 3" fill="none" stroke={PAPER} strokeWidth="1.2"/>
      </g>
      <g transform="translate(172 120) rotate(-14)">
      <path d="M-13 -4C-8 -9 6 -9 12 -5C16 0 12 7 4 7C-4 6 -10 9 -14 4C-16 1 -15 -2 -13 -4z" fill={INK} stroke={INK} strokeWidth="1.8"/>
      <path d="M-9 0Q-2 -4 7 -1" fill="none" stroke={PAPER} strokeWidth="1.4"/>
      <path d="M-6 4Q0 1 8 3" fill="none" stroke={PAPER} strokeWidth="1.2"/>
      </g>
      <g transform="translate(154 138) rotate(4)">
      <path d="M-13 -4C-8 -9 6 -9 12 -5C16 0 12 7 4 7C-4 6 -10 9 -14 4C-16 1 -15 -2 -13 -4z" fill={INK} stroke={INK} strokeWidth="1.8"/>
      <path d="M-9 0Q-2 -4 7 -1" fill="none" stroke={PAPER} strokeWidth="1.4"/>
      <path d="M-6 4Q0 1 8 3" fill="none" stroke={PAPER} strokeWidth="1.2"/>
      </g>
      <path d="M122 128q-2 -9 5 -12q5 7 -5 12zM126 132q8 -6 12 0q-6 6 -12 0z" fill={PAPER} stroke={INK} strokeWidth="1.8"/>
      <ellipse cx="290" cy="74" rx="29" ry="25" fill={PAPER} stroke={INK} strokeWidth="1.8"/>
      <ellipse cx="290" cy="74" rx="20" ry="16" fill={INK} stroke={INK} strokeWidth="1.8"/>
      <ellipse cx="284" cy="70" rx="5" ry="3.4" fill={PAPER} stroke={INK} strokeWidth="1.8"/>
      <ellipse cx="296" cy="77" rx="4" ry="3" fill={PAPER} stroke={INK} strokeWidth="1.8"/>
      <path d="M232 78L246 104" fill="none" stroke={INK} strokeWidth="4"/>
      <ellipse cx="249" cy="110" rx="6" ry="8.5" fill={PAPER} stroke={INK} strokeWidth="1.8"/>
      <path d="M123.0 16L126.9 52A11.1 4.4 0 0 0 149.1 52L153.0 16" fill={PAPER} stroke={INK} strokeWidth="1.8"/>
      <path d="M126.4 26.8L129.1 51.0A8.9 4.4 0 0 0 146.9 51.0L149.6 26.8z" fill={INK} stroke={INK} strokeWidth="1.8"/>
      <ellipse cx="138" cy="26.8" rx="11.6" ry="4.7" fill={INK} stroke={PAPER} strokeWidth="1.2"/>
      <ellipse cx="138" cy="16" rx="15.0" ry="6.0" fill={PAPER} stroke={INK} strokeWidth="1.8"/>
      <path d="M77.0 150L80.9 186A11.1 4.4 0 0 0 103.1 186L107.0 150" fill={PAPER} stroke={INK} strokeWidth="1.8"/>
      <path d="M80.4 160.8L83.1 185.0A8.9 4.4 0 0 0 100.9 185.0L103.6 160.8z" fill={INK} stroke={INK} strokeWidth="1.8"/>
      <ellipse cx="92" cy="160.8" rx="11.6" ry="4.7" fill={INK} stroke={PAPER} strokeWidth="1.2"/>
      <ellipse cx="92" cy="150" rx="15.0" ry="6.0" fill={PAPER} stroke={INK} strokeWidth="1.8"/>
      <path d="M56.0 130L58.6 150A7.4 3.0 0 0 0 73.4 150L76.0 130" fill={PAPER} stroke={INK} strokeWidth="1.8"/>
      <ellipse cx="66" cy="130" rx="10.0" ry="4.0" fill={PAPER} stroke={INK} strokeWidth="1.8"/>
      <path d="M107.0 174L109.9 196A8.1 3.3 0 0 0 126.1 196L129.0 174" fill={PAPER} stroke={INK} strokeWidth="1.8"/>
      <path d="M110.2 181.7L112.1 195.0A5.9 3.3 0 0 0 123.9 195.0L125.8 181.7z" fill={INK} stroke={INK} strokeWidth="1.8"/>
      <ellipse cx="118" cy="181.7" rx="7.8" ry="3.4" fill={INK} stroke={PAPER} strokeWidth="1.2"/>
      <ellipse cx="118" cy="174" rx="11.0" ry="4.4" fill={PAPER} stroke={INK} strokeWidth="1.8"/>
      <path d="M-8.0 104L-4.9 128A8.9 3.6 0 0 0 12.9 128L16.0 104" fill={PAPER} stroke={INK} strokeWidth="1.8"/>
      <path d="M-4.7 112.4L-2.7 127.0A6.7 3.6 0 0 0 10.7 127.0L12.7 112.4z" fill={INK} stroke={INK} strokeWidth="1.8"/>
      <ellipse cx="4" cy="112.4" rx="8.7" ry="3.7" fill={INK} stroke={PAPER} strokeWidth="1.2"/>
      <ellipse cx="4" cy="104" rx="12.0" ry="4.8" fill={PAPER} stroke={INK} strokeWidth="1.8"/>
      <g transform="translate(164 190) rotate(-10)">
      <path d="M-16 -26H16V30H-16z" fill={PAPER} stroke={INK} strokeWidth="1.8"/>
      <path d="M-10 -18H3M-10 -11H10M-10 -4H10" fill="none" stroke={INK} strokeWidth="1.4"/>
      <path d="M-10 4H10" fill="none" stroke={INK} strokeWidth="3"/>
      </g>
      <g transform="translate(70 74) rotate(6)">
      <path d="M-22 -14Q-10 -24 4 -23" fill="none" stroke={INK} strokeWidth="10.8"/>
      <path d="M-22 -14Q-10 -24 4 -23" fill="none" stroke={PAPER} strokeWidth="7.2"/>
      <path d="M-13 -50C-17 -26 -10 -17 0 -17C10 -17 17 -26 13 -50" fill={PAPER} stroke={INK} strokeWidth="1.8"/>
      <path d="M-14 -35C-13 -24 -7 -19 0 -19C7 -19 13 -24 14 -35z" fill={INK} stroke={INK} strokeWidth="1.8"/>
      <ellipse cx="0" cy="-35" rx="13.5" ry="3.6" fill={INK} stroke={PAPER} strokeWidth="1.2"/>
      <ellipse cx="0" cy="-50" rx="13" ry="4" fill="none" stroke={INK} strokeWidth="1.8"/>
      <path d="M0 -17V6" fill="none" stroke={INK} strokeWidth="1.8"/>
      <ellipse cx="0" cy="8" rx="11" ry="3.6" fill={PAPER} stroke={INK} strokeWidth="1.8"/>
      <path d="M-50 -16L-140 -34V34L-50 17Q-46 0 -50 -16z" fill={INK} stroke={INK} strokeWidth="1.8"/>
      <path d="M-57 -15Q-53 0 -57 16" fill="none" stroke={PAPER} strokeWidth="1.4"/>
      <path d="M-12 -18C-24 -21 -36 -14 -52 -12V13C-38 14 -26 20 -12 18" fill={PAPER} stroke={INK} strokeWidth="1.8"/>
      <path d="M-51 -11.2V12.2" fill="none" stroke={PAPER} strokeWidth="2.4"/>
      <path d="M-13 -12Q0 -15 9 -11" fill="none" stroke={INK} strokeWidth="10.200000000000001"/>
      <path d="M-22 -12L-13 -12Q0 -15 9 -11" fill="none" stroke={PAPER} strokeWidth="6.6000000000000005"/>
      <path d="M7.5 -14.2Q11.2 -13 10.2 -9.4" fill="none" stroke={INK} strokeWidth="1"/>
      <path d="M-13 -3.5Q0 -6.5 11 -2.5" fill="none" stroke={INK} strokeWidth="10.200000000000001"/>
      <path d="M-22 -3.5L-13 -3.5Q0 -6.5 11 -2.5" fill="none" stroke={PAPER} strokeWidth="6.6000000000000005"/>
      <path d="M9.5 -5.7Q13.2 -4.5 12.2 -0.8999999999999999" fill="none" stroke={INK} strokeWidth="1"/>
      <path d="M-13 5Q0 2 10 6" fill="none" stroke={INK} strokeWidth="10.200000000000001"/>
      <path d="M-22 5L-13 5Q0 2 10 6" fill="none" stroke={PAPER} strokeWidth="6.6000000000000005"/>
      <path d="M8.5 2.8Q12.2 4 11.2 7.6" fill="none" stroke={INK} strokeWidth="1"/>
      <path d="M-13 13Q0 10 7 14" fill="none" stroke={INK} strokeWidth="10.200000000000001"/>
      <path d="M-22 13L-13 13Q0 10 7 14" fill="none" stroke={PAPER} strokeWidth="6.6000000000000005"/>
      <path d="M5.5 10.8Q9.2 12 8.2 15.6" fill="none" stroke={INK} strokeWidth="1"/>
      </g>
      <g transform="translate(214 44) scale(-1 1) rotate(58)">
      <path d="M-22 -14Q-10 -24 4 -23" fill="none" stroke={INK} strokeWidth="10.8"/>
      <path d="M-22 -14Q-10 -24 4 -23" fill="none" stroke={PAPER} strokeWidth="7.2"/>
      <path d="M-4.5 -58V-40C-4.5 -32 -12 -30 -12 -20V34Q-12 38 -8 38H8Q12 38 12 34V-20C12 -30 4.5 -32 4.5 -40V-58z" fill={INK} stroke={INK} strokeWidth="1.8"/>
      <path d="M-5.5 -58H5.5V-52H-5.5z" fill={PAPER} stroke={INK} strokeWidth="1.8"/>
      <path d="M-7 -22C-7 -28 -2 -30 -1.5 -38" fill="none" stroke={PAPER} strokeWidth="1.4"/>
      <path d="M-50 -16L-140 -34V34L-50 17Q-46 0 -50 -16z" fill={INK} stroke={INK} strokeWidth="1.8"/>
      <path d="M-57 -15Q-53 0 -57 16" fill="none" stroke={PAPER} strokeWidth="1.4"/>
      <path d="M-12 -18C-24 -21 -36 -14 -52 -12V13C-38 14 -26 20 -12 18" fill={PAPER} stroke={INK} strokeWidth="1.8"/>
      <path d="M-51 -11.2V12.2" fill="none" stroke={PAPER} strokeWidth="2.4"/>
      <path d="M-13 -12Q0 -15 9 -11" fill="none" stroke={INK} strokeWidth="10.200000000000001"/>
      <path d="M-22 -12L-13 -12Q0 -15 9 -11" fill="none" stroke={PAPER} strokeWidth="6.6000000000000005"/>
      <path d="M7.5 -14.2Q11.2 -13 10.2 -9.4" fill="none" stroke={INK} strokeWidth="1"/>
      <path d="M-13 -3.5Q0 -6.5 11 -2.5" fill="none" stroke={INK} strokeWidth="10.200000000000001"/>
      <path d="M-22 -3.5L-13 -3.5Q0 -6.5 11 -2.5" fill="none" stroke={PAPER} strokeWidth="6.6000000000000005"/>
      <path d="M9.5 -5.7Q13.2 -4.5 12.2 -0.8999999999999999" fill="none" stroke={INK} strokeWidth="1"/>
      <path d="M-13 5Q0 2 10 6" fill="none" stroke={INK} strokeWidth="10.200000000000001"/>
      <path d="M-22 5L-13 5Q0 2 10 6" fill="none" stroke={PAPER} strokeWidth="6.6000000000000005"/>
      <path d="M8.5 2.8Q12.2 4 11.2 7.6" fill="none" stroke={INK} strokeWidth="1"/>
      <path d="M-13 13Q0 10 7 14" fill="none" stroke={INK} strokeWidth="10.200000000000001"/>
      <path d="M-22 13L-13 13Q0 10 7 14" fill="none" stroke={PAPER} strokeWidth="6.6000000000000005"/>
      <path d="M5.5 10.8Q9.2 12 8.2 15.6" fill="none" stroke={INK} strokeWidth="1"/>
      </g>
      <g transform="translate(246 154) rotate(24)">
      <path d="M-76 9L34 -13" fill="none" stroke={PAPER} strokeWidth="6"/>
      <path d="M-76 9L34 -13" fill="none" stroke={INK} strokeWidth="3.4"/>
      <path d="M52 -17L150 -36V36L52 18Q48 0 52 -17z" fill={INK} stroke={INK} strokeWidth="1.8"/>
      <path d="M59 -16Q55 0 59 17" fill="none" stroke={PAPER} strokeWidth="1.4"/>
      <path d="M8 -16C22 -24 36 -16 54 -13V13C38 14 26 24 8 20C0 17 -2 -8 8 -16z" fill={PAPER} stroke={INK} strokeWidth="1.8"/>
      <path d="M12 14Q-4 18 -12 11" fill="none" stroke={INK} strokeWidth="10.4"/>
      <path d="M12 14Q-4 18 -12 11" fill="none" stroke={PAPER} strokeWidth="6.8"/>
      <path d="M12 6Q-8 10 -22 3" fill="none" stroke={INK} strokeWidth="10.4"/>
      <path d="M12 6Q-8 10 -22 3" fill="none" stroke={PAPER} strokeWidth="6.8"/>
      <path d="M-76 3L34 -21" fill="none" stroke={PAPER} strokeWidth="6"/>
      <path d="M-76 3L34 -21" fill="none" stroke={INK} strokeWidth="3.4"/>
      <path d="M12 -9Q-10 -18 -28 -3" fill="none" stroke={INK} strokeWidth="10.600000000000001"/>
      <path d="M22 -6L12 -9Q-10 -18 -28 -3" fill="none" stroke={PAPER} strokeWidth="7.000000000000001"/>
      <path d="M24 7Q8 4 -8 -3" fill="none" stroke={INK} strokeWidth="10.8"/>
      <path d="M32 9L24 7Q8 4 -8 -3" fill="none" stroke={PAPER} strokeWidth="7.2"/>
      <path d="M53 -12V12" fill="none" stroke={PAPER} strokeWidth="2.6"/>
      </g>
    </svg>
  );
}
