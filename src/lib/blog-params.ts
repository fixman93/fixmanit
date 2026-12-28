/** Placeholder used by generateStaticParams when no content exists at build time. */
export const PLACEHOLDER = "__placeholder__";

/** Slugs that collide with blog sub-routes and are therefore reserved. */
export const RESERVED_POST_SLUGS = ["page", "category", "feed.xml", "feed", "rss", PLACEHOLDER];

export function parsePage(value: string): number | null {
  if (!/^[1-9]\d{0,3}$/.test(value)) return null;
  return Number(value);
}
