// 토스 미니앱: 정산을 저장하고 링크 주소를 받는다. 검사와 저장은 웹과 같은 함수가 한다.

import { createSettlement } from "../../../_actions/createSettlement";
import { isAllowed, preflight, reply } from "../_cors";

const MAX_BODY = 50_000; // 글자 수. 30명 × 10차를 꽉 채워도 넘지 않는다

export const OPTIONS = preflight;

export async function POST(request: Request) {
  if (!isAllowed(request)) return reply(request, { ok: false, error: "허용되지 않은 요청이에요" }, 403);

  const text = await request.text();
  if (text.length > MAX_BODY) return reply(request, { ok: false, error: "보낸 내용이 너무 길어요" }, 413);

  let input;
  try {
    input = JSON.parse(text);
  } catch {
    return reply(request, { ok: false, error: "보낸 내용이 올바르지 않아요" }, 400);
  }
  return reply(request, await createSettlement(input));
}
