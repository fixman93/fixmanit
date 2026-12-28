import type { ComponentProps } from "react";
import { ChevronDown } from "lucide-react";
import { cn } from "@/lib/utils";

const field =
  "block w-full rounded-xl border border-line bg-surface px-4 text-[0.9375rem] text-ink placeholder:text-muted/70 transition-colors focus:border-accent focus:outline-none focus:ring-2 focus:ring-accent/20 aria-invalid:border-danger disabled:opacity-60";

export function Label({ className, ...props }: ComponentProps<"label">) {
  return (
    <label className={cn("text-ink mb-2 block text-sm font-semibold", className)} {...props} />
  );
}

export function Input({ className, ...props }: ComponentProps<"input">) {
  return <input className={cn(field, "h-12", className)} {...props} />;
}

export function Textarea({ className, ...props }: ComponentProps<"textarea">) {
  return <textarea className={cn(field, "min-h-36 py-3 leading-relaxed", className)} {...props} />;
}

export function Select({ className, ...props }: ComponentProps<"select">) {
  return (
    <div className="relative">
      <select className={cn(field, "h-12 appearance-none pr-10", className)} {...props} />
      <ChevronDown
        aria-hidden
        className="text-muted pointer-events-none absolute top-1/2 right-4 size-4 -translate-y-1/2"
      />
    </div>
  );
}

export function FieldError({ id, message }: { id?: string; message?: string }) {
  if (!message) return null;
  return (
    <p id={id} role="alert" className="text-danger mt-1.5 text-sm">
      {message}
    </p>
  );
}

export function Checkbox({ className, ...props }: ComponentProps<"input">) {
  return (
    <input
      type="checkbox"
      className={cn("border-line-strong size-4 rounded accent-[var(--accent)]", className)}
      {...props}
    />
  );
}
