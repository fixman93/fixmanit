"use server";

import { redirect } from "next/navigation";
import { z } from "zod";
import { connectDb } from "@/lib/db";
import { createSession, destroySession } from "@/lib/auth/session";
import { DUMMY_HASH, verifyPassword } from "@/lib/auth/password";
import { getClientIp, hashIdentifier, rateLimit } from "@/lib/rate-limit";
import type { FormState } from "@/lib/admin/form-state";
import { AdminUser } from "@/models/AdminUser";

const LoginSchema = z.object({
  email: z.string().trim().toLowerCase().max(254).pipe(z.email()),
  password: z.string().min(1).max(200),
});

const MAX_FAILED = 5;
const LOCK_MINUTES = 15;
const GENERIC_ERROR = "Invalid email or password.";

export async function login(_prev: FormState, formData: FormData): Promise<FormState> {
  const parsed = LoginSchema.safeParse({
    email: formData.get("email"),
    password: formData.get("password"),
  });
  if (!parsed.success) return { ok: false, message: GENERIC_ERROR };
  const { email, password } = parsed.data;

  try {
    await connectDb();
    const ip = hashIdentifier(await getClientIp());
    const [byIp, byEmail] = await Promise.all([
      rateLimit("login-ip", ip, 20, 15 * 60),
      rateLimit("login-email", hashIdentifier(email), 10, 15 * 60),
    ]);
    if (!byIp.ok || !byEmail.ok) {
      return {
        ok: false,
        message: "Too many sign-in attempts. Please wait a few minutes and try again.",
      };
    }

    const user = await AdminUser.findOne({ email }).select(
      "+passwordHash role active sessionVersion lockedUntil failedLoginCount",
    );
    // Always run bcrypt so response time does not reveal whether the account exists.
    const valid = await verifyPassword(password, user?.passwordHash ?? DUMMY_HASH);

    if (!user || !user.active) return { ok: false, message: GENERIC_ERROR };
    if (user.lockedUntil && user.lockedUntil.getTime() > Date.now()) {
      return { ok: false, message: "This account is temporarily locked. Please try again later." };
    }
    if (!valid) {
      const failed = (user.failedLoginCount ?? 0) + 1;
      await AdminUser.updateOne(
        { _id: user._id },
        failed >= MAX_FAILED
          ? { failedLoginCount: 0, lockedUntil: new Date(Date.now() + LOCK_MINUTES * 60_000) }
          : { failedLoginCount: failed },
      );
      return { ok: false, message: GENERIC_ERROR };
    }

    await AdminUser.updateOne(
      { _id: user._id },
      { failedLoginCount: 0, $unset: { lockedUntil: 1 }, lastLoginAt: new Date() },
    );
    await createSession({ sub: String(user._id), role: user.role, ver: user.sessionVersion ?? 1 });
  } catch (error) {
    console.error("[auth] login failed:", error instanceof Error ? error.message : error);
    return { ok: false, message: "Sign-in is temporarily unavailable. Please try again." };
  }
  redirect("/admin");
}

export async function logout(): Promise<void> {
  await destroySession();
  redirect("/admin/login");
}
