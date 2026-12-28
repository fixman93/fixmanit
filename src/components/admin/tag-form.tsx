"use client";

import { saveTag } from "@/actions/admin/taxonomy";
import { ActionForm, SubmitButton } from "@/components/admin/action-form";
import { FieldError, Input } from "@/components/ui/form";

export function TagForm({
  id = "",
  name = "",
  slug = "",
}: {
  id?: string;
  name?: string;
  slug?: string;
}) {
  return (
    <ActionForm action={saveTag} resetOnSuccess={!id} className="flex flex-wrap items-start gap-2">
      {(state) => (
        <>
          <input type="hidden" name="id" value={id} />
          <div className="min-w-40 flex-1">
            <Input
              name="name"
              defaultValue={name}
              placeholder="Tag name"
              aria-label="Tag name"
              className="h-10"
            />
            <FieldError message={state.errors?.name} />
          </div>
          <Input
            name="slug"
            defaultValue={slug}
            placeholder="slug (optional)"
            aria-label="Slug"
            className="h-10 w-44"
          />
          <SubmitButton size="sm" variant={id ? "secondary" : "primary"}>
            {id ? "Save" : "Add tag"}
          </SubmitButton>
        </>
      )}
    </ActionForm>
  );
}
