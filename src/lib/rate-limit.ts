import "server-only";
import { createHmac } from "node:crypto";
import { headers } from "next/headers";
import { connectDb } from "@/lib/db";
import { RateLimit } from "@/models/RateLimit";

export type RateLimitResult = { ok: boolean; remaining: number; retryAfterSeconds: number };

/**
 * Fixed-window rate limiter backed by MongoDB, so limits hold across all
 * serverless instances. Counters expire automatically through a TTL index.
 */
export async function rateLimit(
  bucket: string,
  identifier: string,
  limit: number,
  windowSeconds: number,
): Promise<RateLimitResult> {
  await connectDb();
  const now = Date.now();
  const windowStart = Math.floor(now / (windowSeconds * 1000)) * windowSeconds * 1000;
  const expiresAt = new Date(windowStart + windowSeconds * 1000);
  const key = `${bucket}:${identifier}:${windowStart}`;

  const doc = await RateLimit.findOneAndUpdate(
    { key },
    { $inc: { count: 1 }, $setOnInsert: { expiresAt } },
    { upsert: true, returnDocument: "after", lean: true },
  );
  const count = doc?.count ?? 1;
  return {
    ok: count <= limit,
    remaining: Math.max(0, limit - count),
    retryAfterSeconds: Math.ceil((expiresAt.getTime() - now) / 1000),
  };
}

/** Best-effort client IP from proxy headers (Vercel sets x-forwarded-for). */
export async function getClientIp(): Promise<string> {
  const h = await headers();
  const forwarded = h.get("x-forwarded-for")?.split(",")[0]?.trim();
  return forwarded || h.get("x-real-ip") || "unknown";
}

/** One-way, keyed hash of an IP so raw addresses are never stored. */
export function hashIdentifier(value: string): string {
  const secret = process.env.AUTH_SECRET ?? "fixmanit";
  return createHmac("sha256", secret).update(value).digest("hex").slice(0, 32);
}
