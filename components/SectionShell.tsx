import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

export default function SectionShell({
  index,
  total,
  id,
  eyebrow,
  children,
  className,
  bleed = false,
}: {
  index: number;
  total: number;
  id: string;
  eyebrow: string;
  children: ReactNode;
  className?: string;
  bleed?: boolean;
}) {
  return (
    <section
      id={id}
      className={cn(
        "relative min-h-screen w-full border-t border-rail/60 bg-void",
        className
      )}
    >
      <div className="pointer-events-none absolute inset-0 bg-grid-overlay bg-grid opacity-[0.35] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,black,transparent)]" />

      <div className="relative mx-auto flex min-h-screen max-w-[1400px]">
        {/* index rail */}
        <div className="hidden w-20 shrink-0 flex-col items-center justify-between border-r border-rail/60 py-10 md:flex">
          <span className="font-mono text-[10px] tracking-[0.3em] text-mist-dim">MZX</span>
          <div className="flex flex-col items-center gap-3">
            <span className="font-mono text-xs text-signal-blue tabular">
              {String(index).padStart(2, "0")}
            </span>
            <span className="h-16 w-px bg-rail" />
            <span className="font-mono text-xs text-mist-dim tabular">
              {String(total).padStart(2, "0")}
            </span>
          </div>
          <span
            className="font-mono text-[10px] tracking-[0.3em] text-mist-dim"
            style={{ writingMode: "vertical-rl" }}
          >
            {eyebrow}
          </span>
        </div>

        <div
          className={cn(
            "flex-1",
            bleed ? "" : "px-6 py-20 sm:px-10 lg:px-16 lg:py-28"
          )}
        >
          <p className="mb-6 font-mono text-xs tracking-[0.3em] text-signal-blue md:hidden">
            {String(index).padStart(2, "0")} / {String(total).padStart(2, "0")} — {eyebrow}
          </p>
          {children}
        </div>
      </div>
    </section>
  );
}
