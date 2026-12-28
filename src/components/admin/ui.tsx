import Link from "next/link";
import type { ComponentProps, ReactNode } from "react";
import { cn } from "@/lib/utils";
import { Badge } from "@/components/ui/badge";

export function AdminPage({
  title,
  description,
  actions,
  children,
}: {
  title: string;
  description?: string;
  actions?: ReactNode;
  children: ReactNode;
}) {
  return (
    <div className="mx-auto w-full max-w-6xl px-4 py-8 sm:px-8 sm:py-10">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <h1 className="text-ink text-2xl font-semibold sm:text-3xl">{title}</h1>
          {description ? <p className="text-muted mt-1.5 text-sm">{description}</p> : null}
        </div>
        {actions ? <div className="flex flex-wrap gap-2">{actions}</div> : null}
      </div>
      <div className="mt-8">{children}</div>
    </div>
  );
}

export function Panel({
  title,
  children,
  className,
  actions,
}: {
  title?: string;
  children: ReactNode;
  className?: string;
  actions?: ReactNode;
}) {
  return (
    <section className={cn("rounded-card border-line bg-surface border", className)}>
      {title ? (
        <div className="border-line flex items-center justify-between border-b px-5 py-4">
          <h2 className="text-ink text-sm font-semibold">{title}</h2>
          {actions}
        </div>
      ) : null}
      <div className="p-5">{children}</div>
    </section>
  );
}

export function Table({ className, ...props }: ComponentProps<"table">) {
  return (
    <div className="rounded-card border-line bg-surface overflow-x-auto border">
      <table className={cn("w-full min-w-[40rem] text-left text-sm", className)} {...props} />
    </div>
  );
}

export function Th({ className, ...props }: ComponentProps<"th">) {
  return (
    <th
      scope="col"
      className={cn(
        "border-line text-muted border-b px-4 py-3 text-xs font-semibold tracking-wide uppercase",
        className,
      )}
      {...props}
    />
  );
}

export function Td({ className, ...props }: ComponentProps<"td">) {
  return (
    <td
      className={cn("border-line text-ink-soft border-b px-4 py-3 align-middle", className)}
      {...props}
    />
  );
}

export function PostStatusBadge({
  status,
  publishedAt,
}: {
  status: string;
  publishedAt?: Date | string | null;
}) {
  // eslint-disable-next-line react-hooks/purity -- admin pages are rendered per request
  const now = Date.now();
  if (status === "published" && publishedAt && new Date(publishedAt).getTime() > now) {
    return <Badge tone="warning">Scheduled</Badge>;
  }
  if (status === "published") return <Badge tone="success">Published</Badge>;
  return <Badge>Draft</Badge>;
}

export function EmptyState({ children }: { children: ReactNode }) {
  return (
    <p className="rounded-card border-line-strong text-muted border border-dashed p-8 text-center text-sm">
      {children}
    </p>
  );
}

export function AdminPagination({
  page,
  totalPages,
  hrefFor,
}: {
  page: number;
  totalPages: number;
  hrefFor: (p: number) => string;
}) {
  if (totalPages <= 1) return null;
  return (
    <nav aria-label="Pagination" className="mt-6 flex items-center justify-between text-sm">
      <span className="text-muted">
        Page {page} of {totalPages}
      </span>
      <div className="flex gap-2">
        {page > 1 ? (
          <Link
            href={hrefFor(page - 1)}
            className="border-line hover:bg-surface-2 rounded-full border px-3 py-1.5 font-medium"
          >
            ← Previous
          </Link>
        ) : null}
        {page < totalPages ? (
          <Link
            href={hrefFor(page + 1)}
            className="border-line hover:bg-surface-2 rounded-full border px-3 py-1.5 font-medium"
          >
            Next →
          </Link>
        ) : null}
      </div>
    </nav>
  );
}
