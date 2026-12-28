import "server-only";
import sanitizeHtml from "sanitize-html";
import { slugify } from "@/lib/utils";

/**
 * Strict allow-list sanitiser for rich text from the CMS editor. Applied when a
 * post is saved AND when it is rendered (defence in depth). Scripts, event
 * handlers, inline styles, iframes and javascript: URLs are always removed.
 */
const options: sanitizeHtml.IOptions = {
  allowedTags: [
    "h2",
    "h3",
    "h4",
    "p",
    "br",
    "hr",
    "strong",
    "b",
    "em",
    "i",
    "u",
    "s",
    "code",
    "pre",
    "blockquote",
    "ul",
    "ol",
    "li",
    "a",
    "img",
    "figure",
    "figcaption",
    "table",
    "thead",
    "tbody",
    "tr",
    "th",
    "td",
  ],
  allowedAttributes: {
    a: ["href", "title", "rel", "target"],
    img: ["src", "alt", "title", "width", "height", "loading"],
    th: ["colspan", "rowspan"],
    td: ["colspan", "rowspan"],
    h2: ["id"],
    h3: ["id"],
    h4: ["id"],
    code: ["class"],
  },
  allowedClasses: { code: [/^language-[a-z0-9-]+$/] },
  allowedSchemes: ["http", "https", "mailto", "tel"],
  allowedSchemesByTag: { img: ["https", "http"] },
  allowProtocolRelative: false,
  disallowedTagsMode: "discard",
  transformTags: {
    h1: "h2",
    a: (tagName, attribs) => {
      const href = attribs.href ?? "";
      const external =
        /^https?:\/\//i.test(href) && !/^https?:\/\/(www\.)?fixmanit\.com/i.test(href);
      return {
        tagName,
        attribs: {
          ...attribs,
          ...(external ? { rel: "noopener noreferrer", target: "_blank" } : {}),
        },
      };
    },
    img: (tagName, attribs) => ({ tagName, attribs: { ...attribs, loading: "lazy" } }),
  },
};

export function sanitizeRichText(html: string): string {
  return sanitizeHtml(html, options);
}

export type TocEntry = { id: string; text: string; level: 2 | 3 };

/** Adds stable ids to h2/h3 headings and returns a table of contents. */
export function addHeadingIds(html: string): { html: string; toc: TocEntry[] } {
  const toc: TocEntry[] = [];
  const used = new Set<string>();
  const out = html.replace(
    /<h([23])(?:\s+id="[^"]*")?>([\s\S]*?)<\/h\1>/g,
    (_m, level: string, inner: string) => {
      const text = inner
        .replace(/<[^>]+>/g, "")
        .replace(/&amp;/g, "&")
        .trim();
      let id = slugify(text) || "section";
      let n = 2;
      while (used.has(id)) id = `${slugify(text)}-${n++}`;
      used.add(id);
      toc.push({ id, text, level: Number(level) as 2 | 3 });
      return `<h${level} id="${id}">${inner}</h${level}>`;
    },
  );
  return { html: out, toc };
}
