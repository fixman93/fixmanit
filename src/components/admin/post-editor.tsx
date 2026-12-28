"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useState, useTransition } from "react";
import { Controller, useForm } from "react-hook-form";
import { Eye, Loader2, Save } from "lucide-react";
import { savePost, type PostInput } from "@/actions/admin/posts";
import { slugify } from "@/lib/utils";
import { siteConfig } from "@/lib/site";
import { Button } from "@/components/ui/button";
import { Checkbox, FieldError, Input, Label, Select, Textarea } from "@/components/ui/form";
import { RichTextEditor } from "@/components/admin/rich-text-editor";
import { ImageField } from "@/components/admin/image-field";

type Option = { id: string; name: string };

export type PostFormValues = {
  id?: string;
  locale: "en" | "sl";
  translationKey: string;
  title: string;
  slug: string;
  excerpt: string;
  content: string;
  featuredImageUrl: string;
  featuredImageAlt: string;
  categoryId: string;
  tagIds: string[];
  newTags: string;
  authorId: string;
  status: "draft" | "published";
  publishedAt: string; // ISO string (UTC) or ""
  seoTitle: string;
  seoDescription: string;
  canonicalUrl: string;
  ogImage: string;
  ogTitle: string;
  ogDescription: string;
  twitterTitle: string;
  twitterDescription: string;
  noIndex: boolean;
  noFollow: boolean;
};

function toLocalInput(iso: string): string {
  if (!iso) return "";
  const d = new Date(iso);
  const pad = (n: number) => String(n).padStart(2, "0");
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}T${pad(d.getHours())}:${pad(d.getMinutes())}`;
}

function Counter({ value, max }: { value: string; max: number }) {
  const n = value.length;
  return (
    <span className={n > max ? "text-danger" : "text-muted"}>
      {n}/{max}
    </span>
  );
}

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="rounded-card border-line bg-surface border p-5">
      <h2 className="text-ink text-sm font-semibold">{title}</h2>
      <div className="mt-4 space-y-4">{children}</div>
    </section>
  );
}

export function PostEditor({
  initial,
  categories,
  tags,
  authors,
  canPublish,
}: {
  initial: PostFormValues;
  categories: Option[];
  tags: Option[];
  authors: Option[];
  canPublish: boolean;
}) {
  const router = useRouter();
  const [pending, startTransition] = useTransition();
  const [notice, setNotice] = useState<{ ok: boolean; text: string } | null>(null);
  const [slugTouched, setSlugTouched] = useState(Boolean(initial.id));
  const [publishLocal, setPublishLocal] = useState("");

  const { register, control, handleSubmit, watch, setValue, setError, formState } =
    useForm<PostFormValues>({
      defaultValues: initial,
    });
  const { errors, isDirty } = formState;

  // Convert the stored UTC timestamp to the editor's local time after hydration.
  useEffect(() => {
    // Timezone is only known in the browser.
    setPublishLocal(toLocalInput(initial.publishedAt));
  }, [initial.publishedAt]);

  // Warn before leaving with unsaved changes.
  useEffect(() => {
    if (!isDirty) return;
    const handler = (e: BeforeUnloadEvent) => e.preventDefault();
    window.addEventListener("beforeunload", handler);
    return () => window.removeEventListener("beforeunload", handler);
  }, [isDirty]);

  const title = watch("title");
  const slug = watch("slug");
  const locale = watch("locale");
  const status = watch("status");
  const seoTitle = watch("seoTitle");
  const seoDescription = watch("seoDescription");
  const excerpt = watch("excerpt");

  useEffect(() => {
    if (!slugTouched) setValue("slug", slugify(title ?? ""));
  }, [title, slugTouched, setValue]);

  const scheduled =
    status === "published" && publishLocal && new Date(publishLocal).getTime() > Date.now();

  function onSubmit(values: PostFormValues) {
    setNotice(null);
    const payload: PostInput = {
      ...values,
      id: values.id || undefined,
      publishedAt: publishLocal ? new Date(publishLocal).toISOString() : "",
      newTags: values.newTags
        .split(",")
        .map((t) => t.trim())
        .filter(Boolean),
    };
    startTransition(async () => {
      const result = await savePost(payload);
      if (result.errors) {
        for (const [field, message] of Object.entries(result.errors)) {
          setError(field as keyof PostFormValues, { message });
        }
      }
      setNotice({
        ok: !!result.ok,
        text: result.message ?? (result.ok ? "Saved." : "Could not save."),
      });
      if (result.ok && result.id) {
        if (!values.id) router.replace(`/admin/posts/${result.id}`);
        else router.refresh();
      }
    });
  }

  const serpTitle = (seoTitle || title || "Post title") + " | FIXMAN";
  const serpDescription = seoDescription || excerpt || "Meta description shown in search results.";

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      className="grid gap-6 xl:grid-cols-[1fr_22rem]"
      noValidate
    >
      <div className="min-w-0 space-y-6">
        <div>
          <Label htmlFor="title">Title</Label>
          <Input
            id="title"
            className="h-14 text-xl font-semibold"
            aria-invalid={!!errors.title}
            {...register("title")}
          />
          <FieldError message={errors.title?.message} />
        </div>
        <div>
          <Label htmlFor="slug">Slug</Label>
          <div className="flex items-center gap-2">
            <span className="text-muted hidden shrink-0 text-sm sm:inline">/{locale}/blog/</span>
            <Input
              id="slug"
              aria-invalid={!!errors.slug}
              {...register("slug", { onChange: () => setSlugTouched(true) })}
            />
          </div>
          <FieldError message={errors.slug?.message} />
        </div>
        <div>
          <Label htmlFor="excerpt">
            Excerpt{" "}
            <span className="text-muted font-normal">
              (<Counter value={excerpt ?? ""} max={400} />)
            </span>
          </Label>
          <Textarea id="excerpt" rows={3} className="min-h-0" {...register("excerpt")} />
        </div>
        <div>
          <span id="content-label" className="text-ink mb-2 block text-sm font-semibold">
            Content
          </span>
          <Controller
            name="content"
            control={control}
            render={({ field }) => (
              <RichTextEditor
                value={field.value}
                onChange={field.onChange}
                labelId="content-label"
              />
            )}
          />
        </div>

        <Section title="Search engine optimisation">
          <div className="border-line bg-background rounded-xl border p-4">
            <div className="text-muted text-xs">
              {siteConfig.domain} › {locale} › blog › {slug || "slug"}
            </div>
            <div className="dark:text-accent mt-1 truncate text-lg text-[#1a0dab]">{serpTitle}</div>
            <p className="text-ink-soft mt-1 line-clamp-2 text-sm">{serpDescription}</p>
          </div>
          <div>
            <Label htmlFor="seoTitle">
              SEO title{" "}
              <span className="text-muted font-normal">
                (<Counter value={seoTitle ?? ""} max={60} />, defaults to title)
              </span>
            </Label>
            <Input id="seoTitle" {...register("seoTitle")} aria-invalid={!!errors.seoTitle} />
            <FieldError message={errors.seoTitle?.message} />
          </div>
          <div>
            <Label htmlFor="seoDescription">
              Meta description{" "}
              <span className="text-muted font-normal">
                (<Counter value={seoDescription ?? ""} max={160} />, defaults to excerpt)
              </span>
            </Label>
            <Textarea
              id="seoDescription"
              rows={2}
              className="min-h-0"
              {...register("seoDescription")}
              aria-invalid={!!errors.seoDescription}
            />
            <FieldError message={errors.seoDescription?.message} />
          </div>
          <div>
            <Label htmlFor="canonicalUrl">
              Canonical URL{" "}
              <span className="text-muted font-normal">(leave empty for self-canonical)</span>
            </Label>
            <Input
              id="canonicalUrl"
              placeholder="https://…"
              {...register("canonicalUrl")}
              aria-invalid={!!errors.canonicalUrl}
            />
            <FieldError message={errors.canonicalUrl?.message} />
          </div>
          <div className="flex flex-wrap gap-6">
            <label className="text-ink flex items-center gap-2 text-sm">
              <Checkbox {...register("noIndex")} /> noindex (hide from search engines)
            </label>
            <label className="text-ink flex items-center gap-2 text-sm">
              <Checkbox {...register("noFollow")} /> nofollow
            </label>
          </div>
        </Section>

        <Section title="Social sharing (Open Graph & X / Twitter)">
          <Controller
            name="ogImage"
            control={control}
            render={({ field }) => (
              <ImageField
                label="Social image (1200×630, defaults to featured image)"
                value={field.value}
                onChange={field.onChange}
                error={errors.ogImage?.message}
              />
            )}
          />
          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <Label htmlFor="ogTitle">Open Graph title</Label>
              <Input id="ogTitle" {...register("ogTitle")} />
            </div>
            <div>
              <Label htmlFor="twitterTitle">X / Twitter title</Label>
              <Input id="twitterTitle" {...register("twitterTitle")} />
            </div>
            <div>
              <Label htmlFor="ogDescription">Open Graph description</Label>
              <Textarea
                id="ogDescription"
                rows={2}
                className="min-h-0"
                {...register("ogDescription")}
              />
            </div>
            <div>
              <Label htmlFor="twitterDescription">X / Twitter description</Label>
              <Textarea
                id="twitterDescription"
                rows={2}
                className="min-h-0"
                {...register("twitterDescription")}
              />
            </div>
          </div>
        </Section>
      </div>

      <aside className="space-y-6 xl:sticky xl:top-6 xl:self-start">
        <Section title="Publishing">
          <div>
            <Label htmlFor="status">Status</Label>
            <Select id="status" {...register("status")}>
              <option value="draft">Draft</option>
              <option value="published" disabled={!canPublish && initial.status !== "published"}>
                Published{!canPublish ? " (editors only)" : ""}
              </option>
            </Select>
          </div>
          <div>
            <Label htmlFor="publishedAt">Publish date</Label>
            <Input
              id="publishedAt"
              type="datetime-local"
              value={publishLocal}
              onChange={(e) => setPublishLocal(e.target.value)}
              aria-invalid={!!errors.publishedAt}
            />
            <p className="text-muted mt-1.5 text-xs">
              {scheduled
                ? "Scheduled: the post goes live automatically at this time (within ~15 minutes)."
                : "Leave empty to use the moment you publish. A future date schedules the post."}
            </p>
            <FieldError message={errors.publishedAt?.message} />
          </div>
          {notice ? (
            <p
              role="status"
              className={`rounded-xl px-3 py-2 text-sm ${notice.ok ? "bg-success/10 text-success" : "bg-danger/10 text-danger"}`}
            >
              {notice.text}
            </p>
          ) : null}
          <div className="flex flex-wrap gap-2">
            <Button type="submit" disabled={pending} className="flex-1">
              {pending ? (
                <Loader2 aria-hidden className="size-4 animate-spin" />
              ) : (
                <Save aria-hidden className="size-4" />
              )}
              Save
            </Button>
            {initial.id ? (
              <Link
                href={`/admin/posts/${initial.id}/preview`}
                target="_blank"
                className="border-line-strong text-ink hover:bg-surface-2 inline-flex h-11 items-center gap-2 rounded-full border px-4 text-sm font-semibold"
              >
                <Eye aria-hidden className="size-4" /> Preview
              </Link>
            ) : null}
          </div>
          {initial.id && isDirty ? (
            <p className="text-warning text-xs">Unsaved changes. Save before previewing.</p>
          ) : null}
        </Section>

        <Section title="Language & translations">
          <div>
            <Label htmlFor="locale">Language</Label>
            <Select id="locale" {...register("locale")}>
              <option value="en">English</option>
              <option value="sl">Slovenščina</option>
            </Select>
          </div>
          <div>
            <Label htmlFor="translationKey">Translation group key</Label>
            <Input
              id="translationKey"
              placeholder="e.g. custom-software-costs"
              {...register("translationKey")}
              aria-invalid={!!errors.translationKey}
            />
            <p className="text-muted mt-1.5 text-xs">
              Give an article and its human-reviewed translation the same key to link them with
              hreflang. Translations are never generated automatically.
            </p>
            <FieldError message={errors.translationKey?.message} />
          </div>
        </Section>

        <Section title="Organisation">
          <Controller
            name="featuredImageUrl"
            control={control}
            render={({ field }) => (
              <ImageField
                label="Featured image"
                value={field.value}
                onChange={field.onChange}
                error={errors.featuredImageUrl?.message}
              />
            )}
          />
          <div>
            <Label htmlFor="featuredImageAlt">Featured image alt text</Label>
            <Input
              id="featuredImageAlt"
              placeholder="Describe the image"
              {...register("featuredImageAlt")}
            />
          </div>
          <div>
            <Label htmlFor="categoryId">Category</Label>
            <Select id="categoryId" {...register("categoryId")}>
              <option value="">No category</option>
              {categories.map((c) => (
                <option key={c.id} value={c.id}>
                  {c.name}
                </option>
              ))}
            </Select>
          </div>
          <fieldset>
            <legend className="text-ink mb-2 block text-sm font-semibold">Tags</legend>
            {tags.length ? (
              <div className="flex max-h-40 flex-wrap gap-2 overflow-y-auto">
                {tags.map((tag) => (
                  <label
                    key={tag.id}
                    className="border-line has-checked:border-accent has-checked:bg-accent-soft flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-sm"
                  >
                    <Checkbox value={tag.id} {...register("tagIds")} /> {tag.name}
                  </label>
                ))}
              </div>
            ) : (
              <p className="text-muted text-xs">No tags yet.</p>
            )}
            {canPublish ? (
              <Input
                className="mt-3"
                placeholder="Add new tags, comma separated"
                {...register("newTags")}
              />
            ) : null}
          </fieldset>
          {canPublish ? (
            <div>
              <Label htmlFor="authorId">Author</Label>
              <Select id="authorId" {...register("authorId")}>
                {authors.map((a) => (
                  <option key={a.id} value={a.id}>
                    {a.name}
                  </option>
                ))}
              </Select>
              <FieldError message={errors.authorId?.message} />
            </div>
          ) : null}
        </Section>
      </aside>
    </form>
  );
}
