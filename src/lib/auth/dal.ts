import "server-only";
import { cache } from "react";
import { redirect } from "next/navigation";
import { Types } from "mongoose";
import { connectDb } from "@/lib/db";
import { readSession } from "@/lib/auth/session";
import { AdminUser, type AdminRole } from "@/models/AdminUser";

export type CurrentAdmin = {
  id: string;
  email: string;
  name: string;
  role: AdminRole;
};

const roleRank: Record<AdminRole, number> = { author: 1, editor: 2, admin: 3 };

export function hasRole(user: Pick<CurrentAdmin, "role">, minimum: AdminRole): boolean {
  return roleRank[user.role] >= roleRank[minimum];
}

/**
 * Data Access Layer: validates the session cookie AND the user record on every
 * request (deduplicated per render with React cache). A token is rejected if the
 * user was deactivated or their sessionVersion changed (e.g. password change).
 */
export const getCurrentAdmin = cache(async (): Promise<CurrentAdmin | null> => {
  const session = await readSession();
  if (!session || !Types.ObjectId.isValid(session.sub)) return null;
  await connectDb();
  const user = await AdminUser.findById(session.sub)
    .select("email name role active sessionVersion")
    .lean();
  if (!user || !user.active || user.sessionVersion !== session.ver) return null;
  return { id: String(user._id), email: user.email, name: user.name, role: user.role };
});

/** For pages: redirects to the login screen when not authenticated. */
export async function requireAdminPage(minimum: AdminRole = "author"): Promise<CurrentAdmin> {
  const user = await getCurrentAdmin();
  if (!user) redirect("/admin/login");
  if (!hasRole(user, minimum)) redirect("/admin?denied=1");
  return user;
}

export class AuthError extends Error {
  constructor(message = "Unauthorized") {
    super(message);
    this.name = "AuthError";
  }
}

/** For Server Actions and Route Handlers: throws instead of redirecting. */
export async function requireAdmin(minimum: AdminRole = "author"): Promise<CurrentAdmin> {
  const user = await getCurrentAdmin();
  if (!user) throw new AuthError("Your session has expired. Please sign in again.");
  if (!hasRole(user, minimum)) throw new AuthError("You do not have permission to do that.");
  return user;
}
