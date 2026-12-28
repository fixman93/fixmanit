/**
 * Abstract "system blueprint": the layers a typical FIXMAN project spans.
 * Decorative only, hidden from assistive technology.
 */
export function HeroVisual() {
  const node =
    "rounded-xl border border-line bg-surface px-4 py-3 shadow-[0_16px_40px_-28px_rgb(14_22_36/0.5)]";
  return (
    <div aria-hidden className="relative mx-auto aspect-square w-full max-w-[30rem]">
      <div className="border-line bg-surface-2/60 absolute inset-0 rounded-[2rem] border" />
      <div className="bg-grid absolute inset-0 rounded-[2rem] opacity-80" />
      <svg viewBox="0 0 400 400" className="absolute inset-0 size-full" fill="none">
        <g className="stroke-line-strong" strokeWidth="1.2" strokeDasharray="4 5">
          <path d="M110 112 V178 H200" />
          <path d="M290 112 V178 H200" />
          <path d="M200 178 V238" />
          <path d="M200 270 V300 H110 V318" />
          <path d="M200 270 V300 H290 V318" />
        </g>
        <circle cx="200" cy="178" r="4" className="fill-accent" />
        <circle cx="200" cy="300" r="4" className="fill-accent" />
      </svg>
      <div className={`${node} absolute top-[14%] left-[10%] w-[34%]`}>
        <div className="text-muted text-[10px] font-semibold tracking-[0.14em] uppercase">Web</div>
        <div className="bg-ink/80 mt-2 h-1.5 w-4/5 rounded-full" />
        <div className="bg-line-strong mt-1.5 h-1.5 w-1/2 rounded-full" />
      </div>
      <div className={`${node} absolute top-[14%] right-[10%] w-[34%]`}>
        <div className="text-muted text-[10px] font-semibold tracking-[0.14em] uppercase">
          Mobile
        </div>
        <div className="bg-ink/80 mt-2 h-1.5 w-3/5 rounded-full" />
        <div className="bg-line-strong mt-1.5 h-1.5 w-2/5 rounded-full" />
      </div>
      <div className="bg-ink text-background dark:bg-accent dark:text-accent-ink absolute top-[56%] left-1/2 w-[46%] -translate-x-1/2 -translate-y-1/2 rounded-xl px-4 py-3 shadow-[0_24px_60px_-24px_rgb(31_71_214/0.55)]">
        <div className="flex items-center justify-between">
          <div className="text-[10px] font-semibold tracking-[0.14em] uppercase opacity-70">
            API · Business logic
          </div>
          <span className="bg-success size-1.5 animate-pulse rounded-full" />
        </div>
        <div className="mt-2.5 space-y-1.5 font-mono text-[10px] leading-none opacity-90">
          <div>
            <span className="opacity-60">POST</span> /schedules
          </div>
          <div>
            <span className="opacity-60">GET&nbsp;</span> /reports/monthly
          </div>
        </div>
      </div>
      <div className={`${node} absolute bottom-[8%] left-[10%] w-[34%]`}>
        <div className="text-muted text-[10px] font-semibold tracking-[0.14em] uppercase">Data</div>
        <div className="mt-2 grid grid-cols-4 gap-1">
          {Array.from({ length: 8 }).map((_, i) => (
            <div
              key={i}
              className={`h-2 rounded-sm ${i % 3 === 0 ? "bg-accent/70" : "bg-line-strong"}`}
            />
          ))}
        </div>
      </div>
      <div className={`${node} absolute right-[10%] bottom-[8%] w-[34%]`}>
        <div className="text-muted text-[10px] font-semibold tracking-[0.14em] uppercase">
          Integrations
        </div>
        <div className="mt-2 flex gap-1.5">
          {["bg-warning/70", "bg-success/70", "bg-accent/70"].map((c) => (
            <div key={c} className={`size-4 rounded-md ${c}`} />
          ))}
        </div>
      </div>
    </div>
  );
}
