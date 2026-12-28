import { Check } from "lucide-react";
import type { Item } from "@/content/types";
import { cn } from "@/lib/utils";

export function ItemGrid({
  items,
  variant = "plain",
  className,
}: {
  items: Item[];
  variant?: "plain" | "check";
  className?: string;
}) {
  return (
    <ul className={cn("grid gap-x-10 gap-y-9 sm:grid-cols-2", className)}>
      {items.map((item) => (
        <li key={item.title} className="reveal flex gap-4">
          {variant === "check" ? (
            <span className="bg-accent-soft text-accent mt-0.5 inline-flex size-6 shrink-0 items-center justify-center rounded-full">
              <Check aria-hidden className="size-3.5" strokeWidth={2.5} />
            </span>
          ) : (
            <span aria-hidden className="bg-accent mt-2.5 h-px w-5 shrink-0" />
          )}
          <div>
            <h3 className="text-ink text-lg font-semibold">{item.title}</h3>
            <p className="text-muted mt-1.5 leading-relaxed">{item.description}</p>
          </div>
        </li>
      ))}
    </ul>
  );
}
