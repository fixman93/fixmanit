#!/usr/bin/env node
/**
 * Imports blog posts written as Markdown files into MongoDB.
 *
 *   blog/categories.json                     categories (localized names)
 *   blog/posts/<translationKey>/<locale>.md  one file per language version
 *
 * Usage:
 *   npm run blog:import                       # dry run: validate and show what would change
 *   npm run blog:import -- --apply            # write new posts to the database
 *   npm run blog:import -- --apply --update   # also overwrite posts that already exist
 *   Options: --only=<translationKey>  --author=<email> (or BLOG_AUTHOR_EMAIL)
 *
 * A post with `publishAt` becomes a published post with that date: it stays hidden
 * until then and goes live automatically (public pages refresh every 15 minutes).
 * Without `publishAt`, or with `status: draft`, it is imported as a draft.
 *
 * Requires MONGODB_URI (read from .env.local automatically). Without it, files are
 * only validated.
 */
import { readdir, readFile } from "node:fs/promises";
import path from "node:path";
import { exit } from "node:process";
import mongoose from "mongoose";
import { marked } from "marked";

const ROOT = path.resolve(import.meta.dirname, "..", "blog");
const LOCALES = ["en", "sl"];
const RESERVED = new Set(["page", "category", "feed.xml", "feed", "rss", "__placeholder__"]);
const MAX = { title: 200, slug: 120, excerpt: 400, seoTitle: 70, seoDescription: 170 };
// The site appends " | FIXMAN" to titles; Google shows roughly 60 characters.
const IDEAL = { seoTitle: 51, seoDescription: 160 };

const args = process.argv.slice(2);
const flag = (name) => args.includes(`--${name}`);
const option = (name) => args.find((a) => a.startsWith(`--${name}=`))?.slice(name.length + 3);
const apply = flag("apply");
const update = flag("update");
const only = option("only");
const authorEmail = (option("author") || process.env.BLOG_AUTHOR_EMAIL || "").toLowerCase();

// Same rules as src/lib/utils.ts so slugs and reading times match the admin.
function slugify(value) {
  return value
    .normalize("NFKD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 96);
}
function readingTime(html) {
  const text = html
    .replace(/<[^>]*>/g, " ")
    .replace(/\s+/g, " ")
    .trim();
  return Math.max(1, Math.round(text.split(" ").filter(Boolean).length / 225));
}

function parseFile(file, raw) {
  const match = raw.match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n([\s\S]*)$/);
  if (!match) throw new Error("missing front matter (--- … ---)");
  const meta = {};
  for (const line of match[1].split(/\r?\n/)) {
    if (!line.trim() || line.trim().startsWith("#")) continue;
    const i = line.indexOf(":");
    if (i < 1) throw new Error(`invalid front matter line: "${line}"`);
    meta[line.slice(0, i).trim()] = line
      .slice(i + 1)
      .trim()
      .replace(/^"(.*)"$/, "$1");
  }
  // The title comes from front matter; drop a leading "# Title" line if present.
  const body = match[2].replace(/^\s*#\s+[^\n]*\n/, "");
  return { meta, body };
}

const errors = [];
const warnings = [];

const categories = JSON.parse(await readFile(path.join(ROOT, "categories.json"), "utf8"));
const categorySlugs = new Set(categories.map((c) => c.slug));

const posts = [];
const seen = new Set();
const keys = (await readdir(path.join(ROOT, "posts"), { withFileTypes: true }))
  .filter((d) => d.isDirectory() && (!only || d.name === only))
  .map((d) => d.name)
  .sort();
if (only && keys.length === 0) errors.push(`No post folder named "${only}".`);

for (const key of keys) {
  for (const locale of LOCALES) {
    const rel = `posts/${key}/${locale}.md`;
    let raw;
    try {
      raw = await readFile(path.join(ROOT, rel), "utf8");
    } catch {
      continue; // this language version does not exist
    }
    const problem = (msg) => errors.push(`${rel}: ${msg}`);
    const note = (msg) => warnings.push(`${rel}: ${msg}`);
    let parsed;
    try {
      parsed = parseFile(rel, raw);
    } catch (e) {
      problem(e.message);
      continue;
    }
    const { meta, body } = parsed;
    for (const field of ["title", "slug", "excerpt", "seoTitle", "seoDescription", "category"]) {
      if (!meta[field]) problem(`"${field}" is required`);
    }
    for (const [field, max] of Object.entries(MAX)) {
      if (meta[field] && meta[field].length > max)
        problem(`"${field}" is ${meta[field].length} characters (max ${max})`);
    }
    for (const [field, ideal] of Object.entries(IDEAL)) {
      if (meta[field] && meta[field].length > ideal)
        note(`"${field}" is ${meta[field].length} characters; ≤ ${ideal} avoids truncation`);
    }
    if (meta.slug && !/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(meta.slug))
      problem(`slug "${meta.slug}" must use lowercase letters, numbers and hyphens`);
    if (RESERVED.has(meta.slug)) problem(`slug "${meta.slug}" is reserved`);
    if (seen.has(`${locale}/${meta.slug}`)) problem(`duplicate slug "${meta.slug}" in ${locale}`);
    seen.add(`${locale}/${meta.slug}`);
    if (meta.category && !categorySlugs.has(meta.category))
      problem(`unknown category "${meta.category}" (see blog/categories.json)`);
    let publishedAt = null;
    if (meta.publishAt) {
      publishedAt = new Date(meta.publishAt);
      if (Number.isNaN(publishedAt.getTime())) problem(`invalid publishAt "${meta.publishAt}"`);
    }
    if (meta.status && !["draft", "published"].includes(meta.status))
      problem(`status must be "draft" or "published"`);

    const content = marked.parse(body, { gfm: true, async: false }).trim();
    if (/<h1[\s>]/.test(content)) note("contains an h1; the post title is the only h1");
    if (/<table[\s>]/.test(content))
      note("contains a table; the admin editor does not support tables and drops them on save");
    if (content.length < 2000) note("content is very short");

    const tags = (meta.tags || "")
      .split(",")
      .map((t) => t.trim())
      .filter(Boolean);
    posts.push({
      file: rel,
      translationKey: key,
      locale,
      title: meta.title,
      slug: meta.slug,
      excerpt: meta.excerpt,
      seoTitle: meta.seoTitle,
      seoDescription: meta.seoDescription,
      category: meta.category,
      tags,
      content,
      readingTime: readingTime(content),
      status: meta.status === "draft" || !publishedAt ? "draft" : "published",
      publishedAt,
      noIndex: meta.noIndex === "true",
    });
  }
}

for (const w of warnings) console.warn(`⚠ ${w}`);
if (errors.length) {
  for (const e of errors) console.error(`✖ ${e}`);
  console.error(`\n${errors.length} error(s). Nothing was imported.`);
  exit(1);
}

const fmt = (d) => (d ? d.toISOString().replace("T", " ").slice(0, 16) + " UTC" : "—");
console.log(`\n${posts.length} post file(s) valid.\n`);

const uri = process.env.MONGODB_URI;
if (!uri) {
  for (const p of posts)
    console.log(`  ${p.locale}  ${p.slug}  ${p.status}  ${fmt(p.publishedAt)}`);
  console.log("\nMONGODB_URI is not set: validated files only.");
  exit(0);
}

await mongoose.connect(uri, {
  dbName: process.env.MONGODB_DB || "fixmanit",
  serverSelectionTimeoutMS: 10000,
});
const db = mongoose.connection;
const users = db.collection("adminusers");
const postsCol = db.collection("blogposts");
const categoriesCol = db.collection("blogcategories");
const tagsCol = db.collection("blogtags");

try {
  const author = authorEmail
    ? await users.findOne({ email: authorEmail, active: true })
    : await users.findOne({ role: "admin", active: true }, { sort: { createdAt: 1 } });
  if (!author) {
    throw new Error(
      authorEmail
        ? `No active user with email ${authorEmail}.`
        : "No active admin user. Run `npm run admin:create` first.",
    );
  }
  console.log(`Author: ${author.name}${apply ? "" : "   (dry run, nothing is written)"}\n`);

  const now = new Date();
  const categoryIds = new Map();
  for (const [order, c] of categories.entries()) {
    const existing = await categoriesCol.findOne({ slug: c.slug });
    if (existing) {
      categoryIds.set(c.slug, existing._id);
      if (apply && update)
        await categoriesCol.updateOne(
          { _id: existing._id },
          { $set: { name: c.name, description: c.description, order, updatedAt: now } },
        );
      continue;
    }
    console.log(`  + category ${c.slug}`);
    if (apply) {
      const { insertedId } = await categoriesCol.insertOne({
        slug: c.slug,
        name: c.name,
        description: c.description,
        order,
        createdAt: now,
        updatedAt: now,
      });
      categoryIds.set(c.slug, insertedId);
    }
  }

  async function tagIds(names) {
    const ids = [];
    for (const name of names) {
      const slug = slugify(name);
      if (!apply) continue;
      const tag = await tagsCol.findOneAndUpdate(
        { slug },
        { $setOnInsert: { slug, name, createdAt: now, updatedAt: now } },
        { upsert: true, returnDocument: "after" },
      );
      ids.push(tag._id);
    }
    return ids;
  }

  const counts = { created: 0, updated: 0, skipped: 0 };
  for (const p of posts) {
    const existing = await postsCol.findOne({ locale: p.locale, slug: p.slug });
    const label = `${p.locale}  ${p.slug}  ${p.status}  ${fmt(p.publishedAt)}`;
    if (existing && !update) {
      counts.skipped++;
      console.log(`  = ${label}  (exists, use --update to overwrite)`);
      continue;
    }
    const fields = {
      locale: p.locale,
      translationKey: p.translationKey,
      title: p.title,
      slug: p.slug,
      excerpt: p.excerpt,
      content: p.content,
      category: categoryIds.get(p.category) ?? null,
      tags: await tagIds(p.tags),
      status: p.status,
      publishedAt: p.publishedAt,
      seoTitle: p.seoTitle,
      seoDescription: p.seoDescription,
      noIndex: p.noIndex,
      readingTime: p.readingTime,
      source: "import",
      updatedAt: now,
    };
    if (existing) {
      counts.updated++;
      console.log(`  ~ ${label}`);
      if (apply) await postsCol.updateOne({ _id: existing._id }, { $set: fields });
    } else {
      counts.created++;
      console.log(`  + ${label}`);
      if (apply)
        await postsCol.insertOne({
          ...fields,
          author: author._id,
          featuredImage: { url: "", alt: "" },
          canonicalUrl: "",
          ogImage: "",
          ogTitle: "",
          ogDescription: "",
          twitterTitle: "",
          twitterDescription: "",
          noFollow: false,
          createdAt: now,
        });
    }
  }

  console.log(
    `\n${apply ? "Done" : "Would do"}: ${counts.created} created, ${counts.updated} updated, ${counts.skipped} skipped.`,
  );
  if (apply) console.log("Public pages pick up changes within 15 minutes.");
  else console.log("Run again with --apply to write these changes.");
} catch (error) {
  console.error(`✖ ${error.message}`);
  process.exitCode = 1;
} finally {
  await mongoose.disconnect();
}
