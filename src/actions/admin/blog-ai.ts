"use server";

import { AuthError, requireAdmin } from "@/lib/auth/dal";
import type { FormState } from "@/lib/admin/form-state";
import { runDraftJob } from "@/lib/blog-ai/draft-job";

/** Lets an editor draft the next topic now instead of waiting for the cron. */
export async function generateDraftNow(): Promise<FormState> {
  try {
    await requireAdmin("editor");
  } catch (error) {
    if (error instanceof AuthError) return { ok: false, message: error.message };
    throw error;
  }
  try {
    const result = await runDraftJob({ force: true });
    if (result.ok) {
      const titles = result.posts.map((p) => `${p.locale.toUpperCase()}: ${p.title}`).join(" · ");
      return { ok: true, message: `Draft created for review. ${titles}` };
    }
    return { ok: false, message: "skipped" in result ? result.skipped : result.error };
  } catch (error) {
    console.error("[admin/blog-ai]", error);
    return { ok: false, message: "Draft generation failed. Please try again later." };
  }
}
