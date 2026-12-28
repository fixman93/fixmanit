import Image from "next/image";
import { cn } from "@/lib/utils";

/**
 * Illustrative interface compositions for case studies, drawn in HTML/CSS so they
 * are crisp, themeable and weigh nothing. They depict the product's purpose,
 * not real customer data. An uploaded cover image takes precedence.
 */
export function ProjectVisual({
  slug,
  coverImage,
  title,
  className,
  priority,
}: {
  slug: string;
  coverImage?: string;
  title: string;
  className?: string;
  priority?: boolean;
}) {
  if (coverImage) {
    return (
      <div
        className={cn(
          "rounded-card bg-surface-2 relative aspect-[16/10] overflow-hidden",
          className,
        )}
      >
        <Image
          src={coverImage}
          alt={title}
          fill
          sizes="(min-width: 1024px) 50vw, 100vw"
          className="object-cover"
          priority={priority}
        />
      </div>
    );
  }
  return (
    <div
      aria-hidden
      className={cn(
        "rounded-card border-line bg-surface-2 relative aspect-[16/10] overflow-hidden border",
        className,
      )}
    >
      <div className="bg-grid absolute inset-0 opacity-70" />
      {slug === "fixmanhr" ? (
        <ScheduleMock />
      ) : slug === "foodnesi" ? (
        <OfferMock />
      ) : (
        <GenericMock title={title} />
      )}
    </div>
  );
}

function ScheduleMock() {
  const rows = [
    {
      w: "w-14",
      blocks: [
        ["col-start-1 col-span-3", "bg-accent"],
        ["col-start-5 col-span-2", "bg-accent/40"],
      ],
    },
    {
      w: "w-10",
      blocks: [
        ["col-start-2 col-span-3", "bg-ink/80 dark:bg-ink/60"],
        ["col-start-6 col-span-2", "bg-accent"],
      ],
    },
    {
      w: "w-16",
      blocks: [
        ["col-start-1 col-span-2", "bg-accent/40"],
        ["col-start-4 col-span-3", "bg-accent"],
      ],
    },
    { w: "w-12", blocks: [["col-start-3 col-span-4", "bg-warning/60"]] },
    {
      w: "w-9",
      blocks: [
        ["col-start-1 col-span-2", "bg-accent"],
        ["col-start-5 col-span-3", "bg-ink/80 dark:bg-ink/60"],
      ],
    },
  ];
  return (
    <div className="border-line bg-surface absolute inset-[7%] flex flex-col rounded-xl border p-4 shadow-[0_24px_60px_-30px_rgb(14_22_36/0.45)] sm:p-5">
      <div className="flex items-center justify-between">
        <div className="bg-ink/80 h-2.5 w-24 rounded-full" />
        <div className="flex gap-1.5">
          <div className="bg-accent-soft h-5 w-12 rounded-full" />
          <div className="bg-surface-2 h-5 w-5 rounded-full" />
        </div>
      </div>
      <div className="mt-4 grid grid-cols-[4rem_1fr] gap-3 text-[0]">
        <div />
        <div className="grid grid-cols-7 gap-1.5">
          {Array.from({ length: 7 }).map((_, i) => (
            <div key={i} className="bg-line-strong h-1.5 rounded-full" />
          ))}
        </div>
        {rows.map((row, i) => (
          <div key={i} className="contents">
            <div className="flex items-center gap-2">
              <div className="bg-surface-2 ring-line size-4 rounded-full ring-1" />
              <div className={cn("bg-line-strong h-1.5 rounded-full", row.w)} />
            </div>
            <div className="grid grid-cols-7 gap-1.5">
              {row.blocks.map(([pos, color], j) => (
                <div key={j} className={cn("h-5 rounded-md sm:h-6", pos, color)} />
              ))}
            </div>
          </div>
        ))}
      </div>
      <div className="mt-auto grid grid-cols-3 gap-2 pt-4">
        {["bg-accent", "bg-warning/70", "bg-success/70"].map((c) => (
          <div key={c} className="border-line rounded-lg border p-2">
            <div className={cn("h-1.5 w-6 rounded-full", c)} />
            <div className="bg-ink/70 mt-2 h-2.5 w-10 rounded-full" />
          </div>
        ))}
      </div>
    </div>
  );
}

function OfferMock() {
  return (
    <div className="absolute inset-0 flex items-center justify-center gap-4 p-[6%]">
      <div className="border-line bg-surface w-[38%] min-w-0 rotate-[-4deg] rounded-[1.4rem] border p-2.5 shadow-[0_24px_60px_-30px_rgb(14_22_36/0.45)]">
        <div className="from-warning/50 via-warning/25 to-success/30 aspect-[4/3] rounded-2xl bg-gradient-to-br" />
        <div className="bg-ink/80 mt-3 h-2 w-3/4 rounded-full" />
        <div className="bg-line-strong mt-2 h-1.5 w-1/2 rounded-full" />
        <div className="mt-3 flex items-center justify-between">
          <div className="flex items-baseline gap-1.5">
            <div className="bg-success h-3 w-8 rounded-full" />
            <div className="bg-line-strong h-1.5 w-6 rounded-full" />
          </div>
          <div className="bg-ink dark:bg-accent h-6 w-14 rounded-full" />
        </div>
      </div>
      <div className="border-line bg-surface w-[38%] min-w-0 translate-y-4 rotate-[3deg] rounded-[1.4rem] border p-2.5 shadow-[0_24px_60px_-30px_rgb(14_22_36/0.45)]">
        <div className="space-y-2">
          {[0, 1, 2].map((i) => (
            <div key={i} className="border-line flex items-center gap-2 rounded-xl border p-2">
              <div className="from-success/50 to-warning/40 size-8 shrink-0 rounded-lg bg-gradient-to-br" />
              <div className="min-w-0 flex-1">
                <div className="bg-ink/70 h-1.5 w-3/4 rounded-full" />
                <div className="bg-line-strong mt-1.5 h-1.5 w-1/2 rounded-full" />
              </div>
              <div className="bg-success/80 h-3 w-6 rounded-full" />
            </div>
          ))}
        </div>
        <div className="bg-accent mt-3 h-7 rounded-full" />
      </div>
    </div>
  );
}

function GenericMock({ title }: { title: string }) {
  return (
    <div className="absolute inset-0 flex items-center justify-center">
      <span className="text-ink/80 text-4xl font-semibold tracking-tight">{title}</span>
    </div>
  );
}
