import type { Item } from "@/content/types";

export function ProcessSteps({ steps }: { steps: Item[] }) {
  return (
    <ol className="rounded-card border-line bg-line grid gap-px overflow-hidden border sm:grid-cols-2 lg:grid-cols-5">
      {steps.map((step, i) => (
        <li key={step.title} className="reveal bg-surface flex flex-col p-6">
          <span className="text-accent text-sm font-semibold tabular-nums">
            {String(i + 1).padStart(2, "0")}
          </span>
          <h3 className="text-ink mt-6 text-lg font-semibold">{step.title}</h3>
          <p className="text-muted mt-2 text-[0.9375rem] leading-relaxed">{step.description}</p>
        </li>
      ))}
    </ol>
  );
}
