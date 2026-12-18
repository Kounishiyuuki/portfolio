import { cn } from "@/lib/utils";

// Marks a project that can be downloaded today, so it never reads like an app still in preparation.
export function ReleaseStatusPill({ className }: { className?: string }) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-pill border border-foreground/12 bg-foreground px-2.5 py-1 text-[10px] font-semibold tracking-[0.05em] text-white shadow-[0_10px_24px_rgba(0,0,0,0.14)]",
        className
      )}
    >
      <span aria-hidden="true" className="size-1.5 rounded-full bg-emerald-400" />
      App Store公開中
    </span>
  );
}
