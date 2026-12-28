import type { MetadataRoute } from "next";
import { locales, type Locale } from "@/i18n/config";
import { industrySlugs, serviceSlugs } from "@/content/types";
import { getAllPostRefs, getCategories } from "@/data/blog";
import { getPublishedProjects } from "@/data/projects";
import { languageAlternates, localePath } from "@/lib/seo";
import { absoluteUrl } from "@/lib/site";

type Entry = MetadataRoute.Sitemap[number];

function entry(
  path: string,
  available: { locale: Locale; path: string }[],
  options: Partial<Entry> = {},
): Entry[] {
  return available.map((alt) => ({
    url: absoluteUrl(localePath(alt.locale, alt.path)),
    alternates: { languages: languageAlternates(available) },
    ...options,
  }));
}

const all = (path: string) => locales.map((locale) => ({ locale, path }));

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const [posts, projects, ...categoryLists] = await Promise.all([
    getAllPostRefs(),
    getPublishedProjects(),
    ...locales.map((l) => getCategories(l)),
  ]);

  const staticPaths: [string, Entry["changeFrequency"], number][] = [
    ["/", "weekly", 1],
    ["/services", "monthly", 0.9],
    ["/industries", "monthly", 0.7],
    ["/projects", "monthly", 0.8],
    ["/about", "yearly", 0.6],
    ["/contact", "yearly", 0.7],
    ["/blog", "daily", 0.7],
    ["/privacy-policy", "yearly", 0.2],
    ["/terms-and-conditions", "yearly", 0.2],
  ];

  const entries: Entry[] = [
    ...staticPaths.flatMap(([path, changeFrequency, priority]) =>
      entry(path, all(path), { changeFrequency, priority }),
    ),
    ...serviceSlugs.flatMap((s) =>
      entry(`/services/${s}`, all(`/services/${s}`), { changeFrequency: "monthly", priority: 0.9 }),
    ),
    ...industrySlugs.flatMap((s) =>
      entry(`/industries/${s}`, all(`/industries/${s}`), {
        changeFrequency: "monthly",
        priority: 0.7,
      }),
    ),
    ...projects.flatMap((p) => {
      const available = locales
        .filter((l) => p.translations[l].title)
        .map((l) => ({ locale: l, path: `/projects/${p.slug}` }));
      return entry(`/projects/${p.slug}`, available, {
        changeFrequency: "monthly",
        priority: 0.8,
        ...(p.updatedAt ? { lastModified: p.updatedAt } : {}),
      });
    }),
  ];

  // Blog posts: grouped by translationKey so translations reference each other.
  const indexable = posts.filter((p) => !p.noIndex);
  for (const post of indexable) {
    const siblings = post.translationKey
      ? indexable.filter((p) => p.translationKey === post.translationKey)
      : [post];
    const languages = languageAlternates(
      siblings.map((s) => ({ locale: s.locale, path: `/blog/${s.slug}` })),
    );
    entries.push({
      url: absoluteUrl(localePath(post.locale, `/blog/${post.slug}`)),
      lastModified: post.updatedAt,
      changeFrequency: "monthly",
      priority: 0.6,
      ...(siblings.length > 1 ? { alternates: { languages } } : {}),
    });
  }

  locales.forEach((locale, i) => {
    for (const c of categoryLists[i] ?? []) {
      if (c.postCount > 0) {
        entries.push({
          url: absoluteUrl(localePath(locale, `/blog/category/${c.slug}`)),
          changeFrequency: "weekly",
          priority: 0.4,
        });
      }
    }
  });

  return entries;
}
