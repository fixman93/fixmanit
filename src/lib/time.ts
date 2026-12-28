import { cacheLife } from "next/cache";

/** Current year, cached so it can be part of prerendered output. */
export async function getCurrentYear(): Promise<number> {
  "use cache";
  cacheLife("days");
  return new Date().getFullYear();
}
