import { Plus } from "lucide-react";
import type { Faq as FaqItem } from "@/content/types";
import { faqJsonLd } from "@/lib/jsonld";
import { JsonLd } from "@/components/site/json-ld";

/** Accessible accordion using native <details>: works without JavaScript. */
export function Faq({ items, withSchema = true }: { items: FaqItem[]; withSchema?: boolean }) {
  return (
    <>
      <div className="divide-line border-line divide-y border-y">
        {items.map((item) => (
          <details key={item.question} className="group py-1">
            <summary className="text-ink flex cursor-pointer list-none items-start justify-between gap-6 py-5 text-left text-lg font-semibold [&::-webkit-details-marker]:hidden">
              <span>{item.question}</span>
              <Plus
                aria-hidden
                className="text-muted mt-1 size-5 shrink-0 transition-transform duration-200 group-open:rotate-45"
              />
            </summary>
            <p className="text-muted max-w-3xl pb-6 leading-relaxed">{item.answer}</p>
          </details>
        ))}
      </div>
      {withSchema ? <JsonLd data={faqJsonLd(items)} /> : null}
    </>
  );
}
