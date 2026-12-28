import { randomBytes } from "node:crypto";
import { mkdir, writeFile } from "node:fs/promises";
import path from "node:path";
import { put } from "@vercel/blob";
import { AuthError, requireAdmin } from "@/lib/auth/dal";
import { env } from "@/lib/env";
import { rateLimit } from "@/lib/rate-limit";

const MAX_BYTES = 4 * 1024 * 1024; // stays under the 4.5 MB serverless body limit

/** Detect the real file type from magic bytes; the client-declared MIME type is not trusted. */
function sniff(bytes: Uint8Array): { ext: string; mime: string } | null {
  const b = bytes;
  if (b[0] === 0xff && b[1] === 0xd8 && b[2] === 0xff) return { ext: "jpg", mime: "image/jpeg" };
  if (b[0] === 0x89 && b[1] === 0x50 && b[2] === 0x4e && b[3] === 0x47)
    return { ext: "png", mime: "image/png" };
  if (b[0] === 0x47 && b[1] === 0x49 && b[2] === 0x46 && b[3] === 0x38)
    return { ext: "gif", mime: "image/gif" };
  const ascii = (from: number, to: number) => String.fromCharCode(...b.slice(from, to));
  if (ascii(0, 4) === "RIFF" && ascii(8, 12) === "WEBP") return { ext: "webp", mime: "image/webp" };
  if (ascii(4, 8) === "ftyp" && ["avif", "avis"].includes(ascii(8, 12)))
    return { ext: "avif", mime: "image/avif" };
  return null; // SVG and everything else are rejected (SVG can carry scripts).
}

function json(body: unknown, status = 200) {
  return Response.json(body, { status, headers: { "Cache-Control": "no-store" } });
}

export async function POST(request: Request) {
  // CSRF: only same-origin requests may upload (the session cookie is also SameSite=Strict).
  const origin = request.headers.get("origin");
  const host = request.headers.get("x-forwarded-host") ?? request.headers.get("host");
  if (!origin || !host || new URL(origin).host !== host)
    return json({ error: "Invalid origin." }, 403);

  let user;
  try {
    user = await requireAdmin("author");
  } catch (e) {
    return json({ error: e instanceof AuthError ? e.message : "Unauthorized" }, 401);
  }

  const limit = await rateLimit("upload", user.id, 60, 60 * 60);
  if (!limit.ok) return json({ error: "Upload limit reached. Try again later." }, 429);

  const form = await request.formData().catch(() => null);
  const file = form?.get("file");
  if (!(file instanceof File)) return json({ error: "No file received." }, 400);
  if (file.size === 0 || file.size > MAX_BYTES)
    return json({ error: "Images must be smaller than 4 MB." }, 413);

  const bytes = new Uint8Array(await file.arrayBuffer());
  const type = sniff(bytes);
  if (!type) return json({ error: "Only JPEG, PNG, WebP, AVIF or GIF images are allowed." }, 415);

  const now = new Date();
  const name = `${now.getUTCFullYear()}/${String(now.getUTCMonth() + 1).padStart(2, "0")}/${randomBytes(12).toString("hex")}.${type.ext}`;

  if (env.blobToken) {
    const blob = await put(`uploads/${name}`, Buffer.from(bytes), {
      access: "public",
      contentType: type.mime,
      token: env.blobToken,
      cacheControlMaxAge: 60 * 60 * 24 * 365,
    });
    return json({ url: blob.url });
  }

  if (process.env.NODE_ENV === "production") {
    return json({ error: "File storage is not configured (BLOB_READ_WRITE_TOKEN)." }, 500);
  }
  // Development fallback: write into /public/uploads.
  const target = path.join(process.cwd(), "public", "uploads", name);
  await mkdir(path.dirname(target), { recursive: true });
  await writeFile(target, bytes);
  return json({ url: `/uploads/${name}` });
}
