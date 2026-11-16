import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

interface EyebrowProps {
  tone?: "default" | "on-dark";
  className?: string;
  children: ReactNode;
}

export function Eyebrow({ tone = "default", className, children }: EyebrowProps) {
  return (
    <p
      className={cn(
        "text-[11px] font-medium uppercase tracking-[0.3em]",
        tone === "on-dark" ? "text-sand" : "text-mauve",
        className,
      )}
    >
      {children}
    </p>
  );
}
