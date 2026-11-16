import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

/** Selo de destaque sobre imagens. */
export function Badge({ className, children }: { className?: string; children: ReactNode }) {
  return (
    <span
      className={cn(
        "rounded-full bg-wine px-4 py-2 text-[10px] font-semibold uppercase tracking-[0.25em] text-cream",
        className,
      )}
    >
      {children}
    </span>
  );
}
