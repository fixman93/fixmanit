import type { ComponentProps } from "react";
import { cn } from "@/lib/utils";

export function Container({ className, ...props }: ComponentProps<"div">) {
  return <div className={cn("max-w-site mx-auto w-full px-5 sm:px-8", className)} {...props} />;
}

export function Section({ className, ...props }: ComponentProps<"section">) {
  return <section className={cn("py-20 sm:py-28", className)} {...props} />;
}

export function Eyebrow({
  className,
  children,
  index,
}: {
  className?: string;
  children: React.ReactNode;
  index?: string;
}) {
  return (
    <p
      className={cn(
        "text-muted flex items-center gap-3 text-xs font-semibold tracking-[0.16em] uppercase",
        className,
      )}
    >
      {index ? <span className="text-accent tabular-nums">{index}</span> : null}
      {index ? <span aria-hidden className="bg-line-strong h-px w-8" /> : null}
      <span>{children}</span>
    </p>
  );
}

export function SectionHeading({
  eyebrow,
  index,
  title,
  body,
  className,
  as: Tag = "h2",
}: {
  eyebrow?: string;
  index?: string;
  title: React.ReactNode;
  body?: string;
  className?: string;
  as?: "h1" | "h2";
}) {
  return (
    <div className={cn("max-w-3xl", className)}>
      {eyebrow ? <Eyebrow index={index}>{eyebrow}</Eyebrow> : null}
      <Tag
        className={cn(
          "text-ink mt-5 font-semibold",
          Tag === "h1"
            ? "text-4xl sm:text-5xl lg:text-6xl"
            : "text-3xl sm:text-4xl lg:text-[2.75rem] lg:leading-[1.1]",
        )}
      >
        {title}
      </Tag>
      {body ? <p className="text-muted mt-5 text-lg leading-relaxed">{body}</p> : null}
    </div>
  );
}
