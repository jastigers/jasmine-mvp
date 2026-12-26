// 토스 미니앱: 글을 복사·공유하면 "처음 보낸 시각"을 한 번 남긴다 (D4, D12)

import { markSent } from "../../../../../_actions/markSent";
import { isAllowed, preflight, reply } from "../../../_cors";

export const OPTIONS = preflight;

export async function POST(request: Request, ctx: RouteContext<"/api/toss/settlements/[slug]/sent">) {
  if (!isAllowed(request)) return reply(request, { ok: false }, 403);
  const { slug } = await ctx.params;
  return reply(request, await markSent(slug));
}
