import { locales, isLocale, type Locale } from "@/i18n/config";
import { getDictionary } from "@/i18n/get-dictionary";
import { getFeedPosts } from "@/data/blog";
import { absoluteUrl, siteConfig } from "@/lib/site";
import { localePath } from "@/lib/seo";

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

function xml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&apos;");
}

async function buildFeed(locale: Locale): Promise<string> {
  const t = getDictionary(locale);
  const posts = await getFeedPosts(locale, 30);
  const channelUrl = absoluteUrl(localePath(locale, "/blog"));
  const selfUrl = absoluteUrl(localePath(locale, "/blog/feed.xml"));
  const items = posts
    .map((post) => {
      const url = absoluteUrl(localePath(locale, `/blog/${post.slug}`));
      return `    <item>
      <title>${xml(post.title)}</title>
      <link>${url}</link>
      <guid isPermaLink="true">${url}</guid>
      <pubDate>${new Date(post.publishedAt).toUTCString()}</pubDate>
      ${post.excerpt ? `<description>${xml(post.excerpt)}</description>` : ""}
      ${post.category ? `<category>${xml(post.category.name)}</category>` : ""}
      ${post.author ? `<dc:creator>${xml(post.author.name)}</dc:creator>` : ""}
    </item>`;
    })
    .join("\n");
  return `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom" xmlns:dc="http://purl.org/dc/elements/1.1/">
  <channel>
    <title>${xml(`${siteConfig.name} – ${t.blog.title}`)}</title>
    <link>${channelUrl}</link>
    <description>${xml(t.blog.seoDescription)}</description>
    <language>${locale === "sl" ? "sl-SI" : "en-GB"}</language>
    <atom:link href="${selfUrl}" rel="self" type="application/rss+xml" />
${items}
  </channel>
</rss>`;
}

export async function GET(_request: Request, { params }: RouteContext<"/[locale]/blog/feed.xml">) {
  const { locale } = await params;
  if (!isLocale(locale)) return new Response("Not found", { status: 404 });
  return new Response(await buildFeed(locale), {
    headers: {
      "Content-Type": "application/rss+xml; charset=utf-8",
      "Cache-Control": "public, max-age=0, s-maxage=900, stale-while-revalidate=86400",
    },
  });
}
