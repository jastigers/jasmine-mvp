// 토스 미니앱: 링크로 연 정산 1건을 읽는다. 웹 링크 페이지(/s/주소)와 같은 내용이다.

import { readSettlement } from "../../../../_lib/readSettlement";
import { preflight, reply } from "../../_cors";

export const OPTIONS = preflight;

export async function GET(request: Request, ctx: RouteContext<"/api/toss/settlements/[slug]">) {
  const { slug } = await ctx.params;
  const result = await readSettlement(slug);
  return reply(request, result, result.status === "ok" ? 200 : 404);
}
