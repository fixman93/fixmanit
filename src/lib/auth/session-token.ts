/**
 * Session token primitives. Runtime-agnostic (used by Proxy and by the server),
 * so this module must not import Node-only or database code.
 */
import { SignJWT, jwtVerify } from "jose";

export const SESSION_COOKIE =
  process.env.NODE_ENV === "production" ? "__Host-fixman_admin" : "fixman_admin";
export const SESSION_TTL_SECONDS = 60 * 60 * 8; // 8 hours

export type SessionPayload = {
  sub: string; // AdminUser id
  role: "admin" | "editor" | "author";
  ver: number; // AdminUser.sessionVersion at sign-in
};

function key(secret: string): Uint8Array {
  return new TextEncoder().encode(secret);
}

export async function signSession(payload: SessionPayload, secret: string): Promise<string> {
  return new SignJWT({ role: payload.role, ver: payload.ver })
    .setProtectedHeader({ alg: "HS256" })
    .setSubject(payload.sub)
    .setIssuedAt()
    .setIssuer("fixmanit-admin")
    .setAudience("fixmanit-admin")
    .setExpirationTime(`${SESSION_TTL_SECONDS}s`)
    .sign(key(secret));
}

export async function readSessionToken(
  token: string | undefined,
  secret: string | undefined,
): Promise<SessionPayload | null> {
  if (!token || !secret) return null;
  try {
    const { payload } = await jwtVerify(token, key(secret), {
      algorithms: ["HS256"],
      issuer: "fixmanit-admin",
      audience: "fixmanit-admin",
    });
    const role = payload.role;
    if (
      typeof payload.sub !== "string" ||
      typeof payload.ver !== "number" ||
      (role !== "admin" && role !== "editor" && role !== "author")
    ) {
      return null;
    }
    return { sub: payload.sub, role, ver: payload.ver };
  } catch {
    return null;
  }
}
