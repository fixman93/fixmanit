"use client";

import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { saveProject } from "@/actions/admin/projects";
import type { ProjectData, ProjectTranslation } from "@/content/types";
import { serviceSlugs, industrySlugs } from "@/content/types";
import { ActionForm, SubmitButton } from "@/components/admin/action-form";
import { ImageField } from "@/components/admin/image-field";
import { Checkbox, FieldError, Input, Label, Select, Textarea } from "@/components/ui/form";
import type { FormState } from "@/lib/admin/form-state";

function TranslationFields({
  lang,
  t,
  errors,
}: {
  lang: "en" | "sl";
  t: ProjectTranslation;
  errors?: Record<string, string>;
}) {
  const f = (name: keyof ProjectTranslation) => `${lang}.${name}`;
  return (
    <fieldset className="rounded-card border-line bg-surface space-y-4 border p-5">
      <legend className="text-ink px-1 text-sm font-semibold">
        {lang === "en" ? "English" : "Slovenian"} content
      </legend>
      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <Label htmlFor={f("title")}>Title</Label>
          <Input id={f("title")} name={f("title")} defaultValue={t.title} />
          <FieldError message={errors?.[f("title")]} />
        </div>
        <div>
          <Label htmlFor={f("category")}>Category label</Label>
          <Input id={f("category")} name={f("category")} defaultValue={t.category} />
        </div>
      </div>
      <div>
        <Label htmlFor={f("tagline")}>Tagline</Label>
        <Input id={f("tagline")} name={f("tagline")} defaultValue={t.tagline} />
      </div>
      <div>
        <Label htmlFor={f("summary")}>Summary</Label>
        <Textarea
          id={f("summary")}
          name={f("summary")}
          rows={3}
          className="min-h-0"
          defaultValue={t.summary}
        />
      </div>
      {(["challenge", "approach", "outcome"] as const).map((key) => (
        <div key={key}>
          <Label htmlFor={f(key)}>
            {key[0]?.toUpperCase() + key.slice(1)}{" "}
            <span className="text-muted font-normal">(blank line between paragraphs)</span>
          </Label>
          <Textarea id={f(key)} name={f(key)} rows={5} defaultValue={t[key].join("\n\n")} />
        </div>
      ))}
      <div>
        <Label htmlFor={f("features")}>
          Features{" "}
          <span className="text-muted font-normal">(one per line: Title :: Description)</span>
        </Label>
        <Textarea
          id={f("features")}
          name={f("features")}
          rows={6}
          defaultValue={t.features.map((x) => `${x.title} :: ${x.description}`).join("\n")}
        />
      </div>
      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <Label htmlFor={f("seoTitle")}>SEO title</Label>
          <Input id={f("seoTitle")} name={f("seoTitle")} defaultValue={t.seoTitle} />
          <FieldError message={errors?.[f("seoTitle")]} />
        </div>
        <div>
          <Label htmlFor={f("seoDescription")}>Meta description</Label>
          <Input
            id={f("seoDescription")}
            name={f("seoDescription")}
            defaultValue={t.seoDescription}
          />
          <FieldError message={errors?.[f("seoDescription")]} />
        </div>
      </div>
    </fieldset>
  );
}

function Redirector({ state, isNew }: { state: FormState; isNew: boolean }) {
  const router = useRouter();
  useEffect(() => {
    if (state.ok && state.id && isNew) router.replace(`/admin/projects/${state.id}`);
  }, [state, isNew, router]);
  return null;
}

export function ProjectForm({ project }: { project: ProjectData }) {
  const [cover, setCover] = useState(project.coverImage);
  return (
    <ActionForm action={saveProject} className="space-y-6">
      {(state) => (
        <>
          <Redirector state={state} isNew={!project.id} />
          <input type="hidden" name="id" value={project.id ?? ""} />
          <input type="hidden" name="coverImage" value={cover} />
          <div className="rounded-card border-line bg-surface grid gap-6 border p-5 lg:grid-cols-3">
            <div className="space-y-4 lg:col-span-2">
              <div className="grid gap-4 sm:grid-cols-3">
                <div>
                  <Label htmlFor="slug">Slug</Label>
                  <Input id="slug" name="slug" defaultValue={project.slug} />
                  <FieldError message={state.errors?.slug} />
                </div>
                <div>
                  <Label htmlFor="status">Status</Label>
                  <Select id="status" name="status" defaultValue={project.status}>
                    <option value="draft">Draft</option>
                    <option value="published">Published</option>
                  </Select>
                </div>
                <div>
                  <Label htmlFor="order">Order</Label>
                  <Input
                    id="order"
                    name="order"
                    type="number"
                    min={0}
                    defaultValue={project.order}
                  />
                </div>
              </div>
              <label className="text-ink flex items-center gap-2 text-sm">
                <Checkbox name="featured" defaultChecked={project.featured} /> Feature on the
                homepage
              </label>
              <div>
                <Label htmlFor="services">
                  Services{" "}
                  <span className="text-muted font-normal">({serviceSlugs.join(", ")})</span>
                </Label>
                <Input id="services" name="services" defaultValue={project.services.join(", ")} />
              </div>
              <div>
                <Label htmlFor="industries">
                  Industries{" "}
                  <span className="text-muted font-normal">({industrySlugs.join(", ")})</span>
                </Label>
                <Input
                  id="industries"
                  name="industries"
                  defaultValue={project.industries.join(", ")}
                />
              </div>
              <div>
                <Label htmlFor="technologies">Technologies (comma separated)</Label>
                <Input
                  id="technologies"
                  name="technologies"
                  defaultValue={project.technologies.join(", ")}
                />
              </div>
              <div>
                <Label htmlFor="websiteUrl">Website URL</Label>
                <Input
                  id="websiteUrl"
                  name="websiteUrl"
                  defaultValue={project.websiteUrl}
                  placeholder="https://…"
                />
                <FieldError message={state.errors?.websiteUrl} />
              </div>
            </div>
            <ImageField
              label="Cover image (optional)"
              value={cover}
              onChange={setCover}
              error={state.errors?.coverImage}
            />
          </div>
          <TranslationFields lang="en" t={project.translations.en} errors={state.errors} />
          <TranslationFields lang="sl" t={project.translations.sl} errors={state.errors} />
          <SubmitButton>Save project</SubmitButton>
        </>
      )}
    </ActionForm>
  );
}
