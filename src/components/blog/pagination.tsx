import Link from "next/link";
import { cn } from "@/lib/utils";

/** Crawlable pagination with rel prev/next semantics and real URLs per page. */
export function Pagination({
  page,
  totalPages,
  hrefFor,
  labels,
}: {
  page: number;
  totalPages: number;
  hrefFor: (page: number) => string;
  labels: { previous: string; next: string; page: string };
}) {
  if (totalPages <= 1) return null;
  const pages = Array.from({ length: totalPages }, (_, i) => i + 1);
  const item =
    "inline-flex h-10 min-w-10 items-center justify-center rounded-full px-3 text-sm font-semibold";
  return (
    <nav aria-label="Pagination" className="mt-16 flex flex-wrap items-center justify-center gap-2">
      {page > 1 ? (
        <Link
          rel="prev"
          href={hrefFor(page - 1)}
          className={cn(item, "border-line hover:bg-surface-2 border")}
        >
          ← {labels.previous}
        </Link>
      ) : null}
      {pages.map((p) =>
        p === page ? (
          <span key={p} aria-current="page" className={cn(item, "bg-ink text-background")}>
            {p}
          </span>
        ) : (
          <Link
            key={p}
            href={hrefFor(p)}
            aria-label={`${labels.page} ${p}`}
            className={cn(item, "text-ink-soft hover:bg-surface-2")}
          >
            {p}
          </Link>
        ),
      )}
      {page < totalPages ? (
        <Link
          rel="next"
          href={hrefFor(page + 1)}
          className={cn(item, "border-line hover:bg-surface-2 border")}
        >
          {labels.next} →
        </Link>
      ) : null}
    </nav>
  );
}
