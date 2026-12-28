/** Cache lifetimes (seconds) shared by all cached data functions. */
export const LIFE = {
  /** Used when a query failed: retry soon so an outage is not cached for long. */
  failed: { stale: 300, revalidate: 60, expire: 3600 },
  /** Blog lists and posts: refresh every 15 minutes so scheduled posts go live on time. */
  content: { stale: 300, revalidate: 900, expire: 86_400 },
  /** Rarely changing data, invalidated on demand by tags from the admin panel. */
  stable: { stale: 300, revalidate: 86_400, expire: 604_800 },
} as const;
