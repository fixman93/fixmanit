import { timingSafeEqual } from "node:crypto";
import { env } from "@/lib/env";
import { runDraftJob } from "@/lib/blog-ai/draft-job";

// Two articles are written in parallel; each Claude call can take a couple of minutes.
export const maxDuration = 300;

function authorized(header: string | null, secret: string): boolean {
  const expected = Buffer.from(`Bearer ${secret}`);
  const given = Buffer.from(header ?? "");
  return given.length === expected.length && timingSafeEqual(given, expected);
}

/**
 * Called by Vercel Cron (see vercel.json). Vercel sends
 * "Authorization: Bearer <CRON_SECRET>" when CRON_SECRET is set for the project.
 * Writes the next blog topic as drafts; nothing is published automatically.
 */
export async function GET(request: Request) {
  const secret = env.cronSecret;
  if (!secret) return Response.json({ error: "CRON_SECRET is not configured." }, { status: 503 });
  if (!authorized(request.headers.get("authorization"), secret)) {
    return Response.json({ error: "Unauthorized." }, { status: 401 });
  }
  try {
    const result = await runDraftJob();
    if (!result.ok && "error" in result) console.error("[cron/draft-post]", result.error);
    return Response.json(result, { status: !result.ok && "error" in result ? 500 : 200 });
  } catch (error) {
    console.error("[cron/draft-post]", error);
    return Response.json({ ok: false, error: "Draft generation failed." }, { status: 500 });
  }
}
