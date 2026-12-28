"use client";

import { saveCategory } from "@/actions/admin/taxonomy";
import { ActionForm, SubmitButton } from "@/components/admin/action-form";
import { FieldError, Input, Label, Textarea } from "@/components/ui/form";

export type CategoryValues = {
  id: string;
  slug: string;
  nameEn: string;
  nameSl: string;
  descriptionEn: string;
  descriptionSl: string;
  order: number;
};

export function CategoryForm({ values }: { values?: CategoryValues }) {
  const v = values ?? {
    id: "",
    slug: "",
    nameEn: "",
    nameSl: "",
    descriptionEn: "",
    descriptionSl: "",
    order: 0,
  };
  return (
    <ActionForm action={saveCategory} resetOnSuccess={!v.id} className="grid gap-4 sm:grid-cols-2">
      {(state) => (
        <>
          <input type="hidden" name="id" value={v.id} />
          <div>
            <Label htmlFor={`nameEn-${v.id}`}>Name (English)</Label>
            <Input id={`nameEn-${v.id}`} name="nameEn" defaultValue={v.nameEn} required />
            <FieldError message={state.errors?.nameEn} />
          </div>
          <div>
            <Label htmlFor={`nameSl-${v.id}`}>Name (Slovenian)</Label>
            <Input id={`nameSl-${v.id}`} name="nameSl" defaultValue={v.nameSl} />
          </div>
          <div>
            <Label htmlFor={`descEn-${v.id}`}>Description (English)</Label>
            <Textarea
              id={`descEn-${v.id}`}
              name="descriptionEn"
              rows={2}
              className="min-h-0"
              defaultValue={v.descriptionEn}
            />
          </div>
          <div>
            <Label htmlFor={`descSl-${v.id}`}>Description (Slovenian)</Label>
            <Textarea
              id={`descSl-${v.id}`}
              name="descriptionSl"
              rows={2}
              className="min-h-0"
              defaultValue={v.descriptionSl}
            />
          </div>
          <div>
            <Label htmlFor={`slug-${v.id}`}>Slug (optional)</Label>
            <Input
              id={`slug-${v.id}`}
              name="slug"
              defaultValue={v.slug}
              placeholder="generated from name"
            />
            <FieldError message={state.errors?.slug} />
          </div>
          <div>
            <Label htmlFor={`order-${v.id}`}>Order</Label>
            <Input id={`order-${v.id}`} name="order" type="number" min={0} defaultValue={v.order} />
          </div>
          <div className="sm:col-span-2">
            <SubmitButton size="sm">{v.id ? "Save category" : "Create category"}</SubmitButton>
          </div>
        </>
      )}
    </ActionForm>
  );
}
