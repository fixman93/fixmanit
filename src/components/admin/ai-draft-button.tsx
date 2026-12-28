"use client";

import { Sparkles } from "lucide-react";
import { generateDraftNow } from "@/actions/admin/blog-ai";
import { ActionForm, SubmitButton } from "@/components/admin/action-form";

/** Panel on the posts page: shows the next planned topic and drafts it on demand. */
export function AiDraftPanel({
  nextTopic,
  pending,
}: {
  nextTopic: string | null;
  pending: number;
}) {
  return (
    <ActionForm
      action={generateDraftNow}
      className="border-line bg-surface mb-5 rounded-2xl border px-4 py-3"
    >
      {() => (
        <div className="flex flex-wrap items-center justify-between gap-3">
          <p className="text-ink-soft text-sm">
            <span className="text-ink font-semibold">AI drafts</span> · every 4 days, saved as
            drafts for your review. {pending ? `${pending} waiting for review. ` : ""}
            Next topic: <span className="text-ink">{nextTopic ?? "proposed automatically"}</span>
          </p>
          <SubmitButton size="sm" variant="secondary">
            <Sparkles aria-hidden className="size-4" /> Write next draft now
          </SubmitButton>
        </div>
      )}
    </ActionForm>
  );
}
