import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { Locale } from "@/i18n/config";
import type { ServiceContent } from "@/content/types";
import { localePath } from "@/lib/seo";
import { Icon } from "@/components/ui/icon";

export function ServiceCard({
  locale,
  service,
  index,
}: {
  locale: Locale;
  service: ServiceContent;
  index?: number;
}) {
  return (
    <Link
      href={localePath(locale, `/services/${service.slug}`)}
      className="group rounded-card border-line bg-surface hover:border-line-strong relative flex h-full flex-col border p-7 transition-[border-color,transform,box-shadow] duration-300 hover:-translate-y-0.5 hover:shadow-[0_18px_40px_-24px_rgb(14_22_36/0.35)]"
    >
      <div className="flex items-start justify-between">
        <span className="bg-accent-soft text-accent inline-flex size-11 items-center justify-center rounded-xl">
          <Icon name={service.icon} className="size-5" />
        </span>
        {typeof index === "number" ? (
          <span className="text-muted text-xs font-semibold tabular-nums">
            {String(index + 1).padStart(2, "0")}
          </span>
        ) : null}
      </div>
      <h3 className="text-ink mt-8 text-xl font-semibold">{service.name}</h3>
      <p className="text-muted mt-3 flex-1 leading-relaxed">{service.summary}</p>
      <ArrowUpRight
        aria-hidden
        className="text-muted group-hover:text-accent mt-6 size-5 transition-all duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
      />
    </Link>
  );
}
