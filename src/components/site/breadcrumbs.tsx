import Link from "next/link";
import { ChevronRight } from "lucide-react";
import type { Locale } from "@/i18n/config";
import { breadcrumbJsonLd, type Crumb } from "@/lib/jsonld";
import { localePath } from "@/lib/seo";
import { JsonLd } from "@/components/site/json-ld";

/** Visible breadcrumb trail plus matching BreadcrumbList structured data. */
export function Breadcrumbs({
  locale,
  items,
  label,
}: {
  locale: Locale;
  items: Crumb[];
  label: string;
}) {
  return (
    <>
      <nav aria-label={label} className="text-muted text-sm">
        <ol className="flex flex-wrap items-center gap-1.5">
          {items.map((item, i) => {
            const last = i === items.length - 1;
            return (
              <li key={item.path} className="flex items-center gap-1.5">
                {last ? (
                  <span aria-current="page" className="text-ink-soft">
                    {item.name}
                  </span>
                ) : (
                  <>
                    <Link href={localePath(locale, item.path)} className="hover:text-ink">
                      {item.name}
                    </Link>
                    <ChevronRight aria-hidden className="text-line-strong size-3.5" />
                  </>
                )}
              </li>
            );
          })}
        </ol>
      </nav>
      <JsonLd data={breadcrumbJsonLd(locale, items)} />
    </>
  );
}
