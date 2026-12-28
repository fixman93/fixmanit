import { cn } from "@/lib/utils";

export function LogoMark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 32 32" aria-hidden className={cn("size-8", className)}>
      <rect width="32" height="32" rx="8" className="fill-ink" />
      <path d="M10 8h12v3.6h-8.2v3.2H20v3.6h-6.2V24H10z" className="fill-background" />
      <rect x="20.6" y="20.4" width="3.6" height="3.6" rx="1" className="fill-accent" />
    </svg>
  );
}

export function Logo({ className }: { className?: string }) {
  return (
    <span className={cn("inline-flex items-center gap-2.5", className)}>
      <LogoMark />
      <span className="text-ink text-[1.05rem] font-extrabold tracking-[0.08em]">FIXMAN</span>
    </span>
  );
}
