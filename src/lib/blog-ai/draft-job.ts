import "server-only";
import Anthropic from "@anthropic-ai/sdk";
import { betaZodOutputFormat } from "@anthropic-ai/sdk/helpers/beta/zod";
import { marked } from "marked";
import mongoose from "mongoose";
import { z } from "zod";
import categories from "../../../blog/categories.json";
import {
  blogTopics,
  validateTopics,
  type BlogCategorySlug,
  type BlogLocale,
  type BlogTopic,
} from "@/content/blog-topics";
import { connectDb } from "@/lib/db";
import { escapeHtml, sendEmail } from "@/lib/email";
import { env } from "@/lib/env";
import { sanitizeRichText } from "@/lib/sanitize";
import { absoluteUrl } from "@/lib/site";
import { readingTime, slugify } from "@/lib/utils";
import { AdminUser } from "@/models/AdminUser";
import { BlogCategory } from "@/models/BlogCategory";
import { BlogPost } from "@/models/BlogPost";
import { BlogTag } from "@/models/BlogTag";

const MODEL = "claude-opus-5-5";
/** Stop drafting while this many AI topics are still waiting for review. */
const MAX_PENDING_TOPICS = 3;
/** A scheduled run is skipped if an AI draft was created more recently than this. */
const MIN_HOURS_BETWEEN_RUNS = 72;
const RESERVED_SLUGS = new Set(["page", "category", "feed.xml", "feed", "rss"]);

const CATEGORY_SLUGS = categories.map((c) => c.slug) as [BlogCategorySlug, ...BlogCategorySlug[]];
const CTA_PATHS = [
  "/services/custom-software-development",
  "/services/web-application-development",
  "/services/mobile-app-development",
  "/services/software-consulting",
  "/services/dedicated-developers",
  "/services/business-automation",
  "/services/website-development",
  "/services/software-maintenance",
  "/services/ui-ux-design",
  "/services/seo-optimization",
  "/industries/hospitality",
  "/industries/restaurant-management",
  "/projects/fixmanhr",
  "/projects/foodnesi",
] as const;

export type DraftJobResult =
  | {
      ok: true;
      topicKey: string;
      proposedTopic: boolean;
      posts: { locale: BlogLocale; id: string; title: string }[];
    }
  | { ok: false; skipped: string }
  | { ok: false; error: string };

// ─── Prompts ────────────────────────────────────────────────────────────────

const SYSTEM_PROMPT = `You write articles for the blog of FIXMAN, a software development and IT consulting company. Readers are owners, managers and IT leads of small and mid-sized companies, mostly in Slovenia and the rest of the EU, who are researching a decision before they talk to a developer. Each article must be the most useful answer to its question: practical, specific and honest, so that it ranks in Google and is cited by AI assistants.

Facts about FIXMAN you may use, and no others:
- Legal name FIXMAN, IT storitve in poslovno svetovanje, d.o.o., based in Maribor, Slovenia (EU).
- Services: web application development, mobile app development (iOS and Android), website development, maintenance and repair of existing software (including taking over projects from other developers), UI/UX design, SEO optimisation, custom software development, business automation, software consulting, dedicated developers.
- Serves clients in Maribor, across Slovenia and in the rest of the EU.
- Industry focus: hospitality and restaurant management.
- Own products: FixmanHR (workforce management for restaurant teams: employee records, scheduling, leave, overtime, payments and monthly statistics) and Foodnesi (an app that lets restaurants, bakeries and shops sell surplus food at a discount to customers nearby).
- Works in English and Slovenian.

Rules you must follow:
1. Never invent statistics, percentages, studies, client names, testimonials, project results, awards, prices or quotations. When a number helps, use an example that is clearly hypothetical ("for example, if a team spends five hours a week ...").
2. Do not claim anything about FIXMAN beyond the facts above: no years in business, team size, project counts or results.
3. For legal, tax, regulatory and app-store or platform rules, state only well-established facts, avoid exact dates and thresholds unless you are certain, tell readers to check the official source, and list every such statement in reviewNotes.
4. Write for people, not for search engines: use the primary search phrase naturally in the title, the first paragraph and one H2, and never repeat it unnaturally.
5. Mention third-party products only neutrally and only when it helps the reader.
6. Avoid filler, hype and generic statements; prefer concrete steps, criteria, checklists and trade-offs.

Article structure, in Markdown:
- No H1: the title is stored separately. Begin with one paragraph that starts with the bold label for "Short answer" in the article's language and answers the question directly in two to four sentences.
- Then an H2 "Key takeaways" (in the article's language) with four to six bullet points.
- Then five to eight H2 sections whose headings are questions or clear topics readers search for. Use H3 only inside sections. Use numbered steps, bullet lists and checklists where they help.
- One short, helpful section near the end that explains how FIXMAN can help, linking to the given service page and the contact page. No sales hype.
- End with an H2 "Frequently asked questions" (in the article's language) containing four or five H3 questions, each answered in two to four sentences.
- No tables (use lists instead), no images, no HTML, no horizontal rules.
- Internal links: only the paths given in the request, written as relative links. Use two to four internal links in total. External links: at most two, only to official or authoritative sources (EU institutions, government agencies, standards bodies) and only when they clearly help.
- Length: 1,200 to 1,800 words.

Metadata:
- title: at most 90 characters, contains the primary search phrase or a close natural variant.
- seoTitle: at most 51 characters (the site appends " | FIXMAN").
- seoDescription: 140 to 160 characters, a specific summary that makes people want to click.
- excerpt: one or two sentences, at most 300 characters.
- slug: lowercase ASCII words in the article's language separated by hyphens, at most 70 characters.
- tags: two or three short tags; reuse existing tags when one fits.
- reviewNotes: every statement the reviewer should verify (laws, dates, platform rules) and anything else they should check. Empty list if nothing needs checking.`;

const LANGUAGE_RULES: Record<BlogLocale, string> = {
  en: `Write in British English (organisation, prioritise). Bold label: "Short answer:". Headings: "Key takeaways", "Frequently asked questions".`,
  sl: `Write natively in Slovenian, not as a translation: formal "vi" form, correct grammar including dual forms, natural professional terminology (programska oprema, aplikacija, razvoj po meri), Slovenian quotation marks »…«. Bold label: "Kratek odgovor:". Headings: "Ključne ugotovitve", "Pogosta vprašanja".`,
};

const ArticleSchema = z.object({
  title: z.string(),
  slug: z.string(),
  excerpt: z.string(),
  seoTitle: z.string(),
  seoDescription: z.string(),
  tags: z.array(z.string()),
  markdown: z.string(),
  reviewNotes: z.array(z.string()),
});
type Article = z.infer<typeof ArticleSchema>;

const TopicProposalSchema = z.object({
  key: z.string(),
  category: z.enum(CATEGORY_SLUGS),
  cta: z.enum(CTA_PATHS),
  enTitle: z.string(),
  enKeyword: z.string(),
  slTitle: z.string(),
  slKeyword: z.string(),
  angle: z.string(),
  factCheck: z.boolean(),
});

type ExistingPost = {
  title: string;
  slug: string;
  locale: BlogLocale;
  status: string;
  translationKey: string;
};

let client: Anthropic | null = null;
function anthropic(): Anthropic {
  // Reads ANTHROPIC_API_KEY. Vercel functions stop after maxDuration (300 s).
  client ??= new Anthropic({ timeout: 270_000, maxRetries: 2 });
  return client;
}

async function callClaude<T extends z.ZodType>(
  schema: T,
  system: string,
  user: string,
): Promise<z.infer<T>> {
  const response = await anthropic().beta.messages.parse({
    model: MODEL,
    max_tokens: 16000,
    betas: ["server-side-fallback-2026-07-01"],
    // On a safety decline the API retries the request on a fallback model.
    fallbacks: "default",
    output_config: { effort: "high", format: betaZodOutputFormat(schema) },
    system,
    messages: [{ role: "user", content: user }],
  });
  if (response.stop_reason === "refusal") throw new Error("The model declined this request.");
  if (response.stop_reason === "max_tokens") throw new Error("The response was cut off.");
  if (!response.parsed_output) throw new Error("The response did not match the schema.");
  return response.parsed_output as z.infer<T>;
}

function articleRequest(
  topic: BlogTopic,
  locale: BlogLocale,
  existing: ExistingPost[],
  tagNames: string[],
): string {
  const brief = topic[locale]!;
  const published = existing.filter((p) => p.locale === locale && p.status === "published");
  const others = existing.filter((p) => p.locale === locale);
  return [
    LANGUAGE_RULES[locale],
    "",
    `Working title (improve it if you can): ${brief.title}`,
    `Primary search phrase: ${brief.keyword}`,
    `What the article must cover: ${topic.angle}`,
    topic.facts ? `Facts supplied by FIXMAN that you may use: ${topic.facts}` : "",
    topic.factCheck
      ? "This topic includes legal or regulatory facts: be conservative and list every such statement in reviewNotes."
      : "",
    "",
    `Service page to link to: /${locale}${topic.cta}`,
    `Contact page: /${locale}/contact`,
    published.length
      ? `Published articles you may link to when relevant:\n${published.map((p) => `- ${p.title}: /${locale}/blog/${p.slug}`).join("\n")}`
      : "There are no other published articles to link to yet.",
    others.length
      ? `Existing articles in this language (do not repeat their content; this article must answer a different question):\n${others.map((p) => `- ${p.title}`).join("\n")}`
      : "",
    tagNames.length ? `Existing tags: ${tagNames.join(", ")}` : "",
  ]
    .filter(Boolean)
    .join("\n");
}

// ─── Duplicate protection ──────────────────────────────────────────────────

// Words that appear in most topics and say nothing about what makes a topic distinct.
const GENERIC_WORDS = new Set(
  "software programska programske programsko oprema opreme opremo razvoj razvoja development app apps application applications aplikacija aplikacije aplikacij business poslovna poslovne poslovnih company companies podjetje podjetja podjetij how kako what kaj your vas vasa vase for and the with when kdaj ali".split(
    " ",
  ),
);

function words(value: string): Set<string> {
  return new Set(
    slugify(value)
      .split("-")
      .filter((w) => w.length > 2 && !GENERIC_WORDS.has(w)),
  );
}

function similarity(a: string, b: string): number {
  const x = words(a);
  const y = words(b);
  if (!x.size || !y.size) return 0;
  let shared = 0;
  for (const w of x) if (y.has(w)) shared++;
  return shared / (x.size + y.size - shared);
}

/** Asks Claude for a new topic once the bank is used up, rejecting near-duplicates. */
async function proposeTopic(existing: ExistingPost[]): Promise<BlogTopic> {
  const covered = [
    ...blogTopics.flatMap((t) =>
      [t.en, t.sl].filter(Boolean).map((b) => `${b!.title} [${b!.keyword}]`),
    ),
    ...existing.map((p) => p.title),
  ];
  let feedback = "";
  for (let attempt = 0; attempt < 3; attempt++) {
    const proposal = await callClaude(
      TopicProposalSchema,
      SYSTEM_PROMPT,
      [
        "Propose ONE new blog topic for FIXMAN that potential clients search for and that is not covered yet.",
        "It must answer a different question from every topic below, have clear commercial or decision intent, and fit one of the categories and service paths allowed by the schema.",
        "key: lowercase ASCII words with hyphens. Keywords: the main phrase people would type into Google in each language.",
        feedback,
        `Topics already covered:\n${covered.map((c) => `- ${c}`).join("\n")}`,
      ]
        .filter(Boolean)
        .join("\n\n"),
    );
    const key = slugify(proposal.key);
    const clash = covered.find(
      (c) =>
        similarity(c, proposal.enKeyword) >= 0.6 ||
        similarity(c, proposal.slKeyword) >= 0.6 ||
        similarity(c, proposal.enTitle) >= 0.6,
    );
    const keyUsed =
      blogTopics.some((t) => t.key === key) || existing.some((p) => p.translationKey === key);
    if (!clash && !keyUsed && key) {
      return {
        key,
        category: proposal.category,
        cta: proposal.cta,
        en: { title: proposal.enTitle, keyword: proposal.enKeyword },
        sl: { title: proposal.slTitle, keyword: proposal.slKeyword },
        angle: proposal.angle,
        factCheck: proposal.factCheck,
      };
    }
    feedback = `Your previous proposal "${proposal.enTitle}" was too close to "${clash ?? key}". Choose a clearly different question.`;
  }
  throw new Error("Could not find a new topic that does not overlap with existing ones.");
}

// ─── Saving ─────────────────────────────────────────────────────────────────

function clip(value: string, max: number): string {
  const text = value.trim();
  if (text.length <= max) return text;
  const cut = text.slice(0, max - 1);
  return `${cut.slice(0, Math.max(cut.lastIndexOf(" "), max - 15)).trim()}…`;
}

async function uniqueSlug(locale: BlogLocale, wanted: string, fallback: string): Promise<string> {
  const base = (slugify(wanted) || slugify(fallback)).slice(0, 80).replace(/-+$/, "") || "post";
  let slug = RESERVED_SLUGS.has(base) ? `${base}-article` : base;
  for (let i = 2; await BlogPost.exists({ locale, slug }); i++) slug = `${base}-${i}`;
  return slug;
}

async function tagIds(names: string[]): Promise<mongoose.Types.ObjectId[]> {
  const ids: mongoose.Types.ObjectId[] = [];
  for (const raw of names.slice(0, 3)) {
    const name = raw.trim().slice(0, 80);
    const slug = slugify(name);
    if (!slug) continue;
    const tag = await BlogTag.findOneAndUpdate(
      { slug },
      { $setOnInsert: { slug, name } },
      { upsert: true, returnDocument: "after", lean: true },
    );
    if (tag) ids.push(tag._id);
  }
  return ids;
}

async function categoryId(slug: BlogCategorySlug): Promise<mongoose.Types.ObjectId> {
  const def = categories.find((c) => c.slug === slug)!;
  const order = categories.indexOf(def);
  const doc = await BlogCategory.findOneAndUpdate(
    { slug },
    { $setOnInsert: { slug, name: def.name, description: def.description, order } },
    { upsert: true, returnDocument: "after", lean: true },
  );
  return doc!._id;
}

function toHtml(markdown: string): string {
  const body = markdown.replace(/^\s*#\s+[^\n]*\n/, "");
  return sanitizeRichText(marked.parse(body, { gfm: true, async: false }));
}

// ─── Job ────────────────────────────────────────────────────────────────────

/** Prevents two runs (e.g. a cron retry and a manual click) from drafting at the same time. */
async function withLock<T>(fn: () => Promise<T>): Promise<T | null> {
  const locks = mongoose.connection.collection<{ _id: string; expiresAt: Date }>("joblocks");
  await locks.createIndex({ expiresAt: 1 }, { expireAfterSeconds: 0 });
  await locks.deleteMany({ _id: "blog-draft", expiresAt: { $lt: new Date() } });
  try {
    await locks.insertOne({ _id: "blog-draft", expiresAt: new Date(Date.now() + 10 * 60_000) });
  } catch {
    return null;
  }
  try {
    return await fn();
  } finally {
    await locks.deleteOne({ _id: "blog-draft" });
  }
}

export async function runDraftJob({ force = false } = {}): Promise<DraftJobResult> {
  if (!env.anthropicConfigured) return { ok: false, error: "ANTHROPIC_API_KEY is not set." };
  const problems = validateTopics();
  if (problems.length) return { ok: false, error: `Topic bank is invalid: ${problems.join("; ")}` };

  await connectDb();
  const result = await withLock(() => draftNextTopic(force));
  return result ?? { ok: false, skipped: "Another draft run is in progress." };
}

async function draftNextTopic(force: boolean): Promise<DraftJobResult> {
  const pending = await BlogPost.distinct("translationKey", { source: "ai", status: "draft" });
  if (pending.length >= MAX_PENDING_TOPICS) {
    return {
      ok: false,
      skipped: `${pending.length} AI drafts are waiting for review. Publish or delete them first.`,
    };
  }
  if (!force) {
    const since = new Date(Date.now() - MIN_HOURS_BETWEEN_RUNS * 3_600_000);
    if (await BlogPost.exists({ source: "ai", createdAt: { $gte: since } })) {
      return { ok: false, skipped: "A draft was created recently." };
    }
  }

  const author = env.blogAuthorEmail
    ? await AdminUser.findOne({ email: env.blogAuthorEmail.toLowerCase(), active: true })
        .select("_id")
        .lean()
    : await AdminUser.findOne({ role: "admin", active: true })
        .sort({ createdAt: 1 })
        .select("_id")
        .lean();
  if (!author) return { ok: false, error: "No active author found (BLOG_AUTHOR_EMAIL or admin)." };

  const existing = (await BlogPost.find()
    .select("title slug locale status translationKey")
    .sort({ publishedAt: -1, createdAt: -1 })
    .lean()) as unknown as ExistingPost[];
  const usedKeys = new Set(existing.map((p) => p.translationKey).filter(Boolean));
  const tagNames = (await BlogTag.find().select("name").sort({ name: 1 }).lean()).map(
    (t) => t.name,
  );

  let topic = blogTopics.find((t) => !usedKeys.has(t.key) && !t.requires);
  const proposedTopic = !topic;
  topic ??= await proposeTopic(existing);

  const locales = (["en", "sl"] as const).filter((l) => topic[l]);
  const articles = await Promise.all(
    locales.map((locale) =>
      callClaude(ArticleSchema, SYSTEM_PROMPT, articleRequest(topic, locale, existing, tagNames)),
    ),
  );

  const category = await categoryId(topic.category);
  const posts: { locale: BlogLocale; id: string; title: string }[] = [];
  const notes: string[] = [];
  for (const [i, locale] of locales.entries()) {
    const article: Article = articles[i];
    const content = toHtml(article.markdown);
    const reviewNotes = [
      topic.factCheck ? "Topic contains legal or regulatory statements: verify them." : "",
      ...article.reviewNotes,
    ].filter(Boolean);
    notes.push(...reviewNotes.map((n) => `[${locale}] ${n}`));
    const doc = await BlogPost.create({
      locale,
      translationKey: topic.key,
      title: clip(article.title, 200),
      slug: await uniqueSlug(locale, article.slug, article.title),
      excerpt: clip(article.excerpt, 400),
      content,
      category,
      tags: await tagIds(article.tags),
      author: author._id,
      status: "draft",
      seoTitle: clip(article.seoTitle, 70),
      seoDescription: clip(article.seoDescription, 170),
      readingTime: readingTime(content),
      source: "ai",
      reviewNotes: clip(reviewNotes.join("\n"), 4000),
    });
    posts.push({ locale, id: String(doc._id), title: doc.title });
  }

  await notifyReviewer(topic, posts, notes, proposedTopic);
  return { ok: true, topicKey: topic.key, proposedTopic, posts };
}

async function notifyReviewer(
  topic: BlogTopic,
  posts: { locale: BlogLocale; id: string; title: string }[],
  notes: string[],
  proposedTopic: boolean,
): Promise<void> {
  const to = env.blogReviewEmail;
  if (!to) return;
  const links = posts.map((p) => ({
    ...p,
    preview: absoluteUrl(`/admin/posts/${p.id}/preview`),
    edit: absoluteUrl(`/admin/posts/${p.id}`),
  }));
  const text = [
    `New blog draft${posts.length > 1 ? "s" : ""} ready for review (topic: ${topic.key}${proposedTopic ? ", proposed by AI" : ""}).`,
    "",
    ...links.map(
      (l) => `${l.locale.toUpperCase()}: ${l.title}\nPreview: ${l.preview}\nEdit: ${l.edit}`,
    ),
    "",
    notes.length ? `Check before publishing:\n${notes.map((n) => `- ${n}`).join("\n")}` : "",
    "",
    "Nothing is public until you publish it in the admin.",
  ].join("\n");
  const html = `<div style="font-family:system-ui,sans-serif;font-size:14px;line-height:1.5">
<p>New blog draft${posts.length > 1 ? "s" : ""} ready for review (topic: <code>${escapeHtml(topic.key)}</code>${proposedTopic ? ", proposed by AI" : ""}).</p>
${links
  .map(
    (l) =>
      `<p><strong>${l.locale.toUpperCase()}: ${escapeHtml(l.title)}</strong><br><a href="${escapeHtml(l.preview)}">Preview</a> · <a href="${escapeHtml(l.edit)}">Edit</a></p>`,
  )
  .join("")}
${notes.length ? `<p><strong>Check before publishing:</strong></p><ul>${notes.map((n) => `<li>${escapeHtml(n)}</li>`).join("")}</ul>` : ""}
<p style="color:#5a6373">Nothing is public until you publish it in the admin.</p></div>`;
  await sendEmail({
    to,
    subject: `Blog draft ready for review: ${posts[0]?.title ?? topic.key}`,
    text,
    html,
  });
}
