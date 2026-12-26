// 토스 미니앱에서 온 요청만 받는다 (docs/07_appintoss.md 4).
// 토스 화면은 우리 웹사이트와 주소가 달라서, 허용할 주소를 직접 적어 줘야 한다.

const APP_NAME = "n-jungsan"; // toss/apps-in-toss.config.ts의 appName과 같아야 한다

const ALLOWED = [
  `https://${APP_NAME}.apps.tossmini.com`, // 실제 서비스
  `https://${APP_NAME}.private-apps.tossmini.com`, // 콘솔 QR 테스트
  // 내 컴퓨터에서 만들 때만
  ...(process.env.NODE_ENV === "development" ? ["http://localhost:5173"] : []),
];

export const isAllowed = (request: Request) => ALLOWED.includes(request.headers.get("origin") ?? "");

function headers(request: Request): HeadersInit {
  const base = { Vary: "Origin", "Cache-Control": "no-store" };
  if (!isAllowed(request)) return base;
  return {
    ...base,
    "Access-Control-Allow-Origin": request.headers.get("origin")!,
    "Access-Control-Allow-Methods": "GET, POST, OPTIONS",
    "Access-Control-Allow-Headers": "Content-Type",
  };
}

export const reply = (request: Request, body: unknown, status = 200) =>
  Response.json(body, { status, headers: headers(request) });

/** 브라우저가 진짜 요청 전에 "보내도 되나요?" 하고 묻는 요청에 답한다 */
export const preflight = (request: Request) => new Response(null, { status: 204, headers: headers(request) });
