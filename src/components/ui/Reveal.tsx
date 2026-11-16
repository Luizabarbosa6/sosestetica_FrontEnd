"use client";

import { useRef, type ReactNode } from "react";
import { useInView } from "@/hooks/useInView";
import { cn } from "@/lib/cn";

interface RevealProps {
  delayMs?: number;
  className?: string;
  children: ReactNode;
}

/** Entrada suave ao rolar. Respeita prefers-reduced-motion (veja globals.css). */
export function Reveal({ delayMs = 0, className, children }: RevealProps) {
  const ref = useRef<HTMLDivElement>(null);
  const visible = useInView(ref);

  return (
    <div
      ref={ref}
      data-visible={visible}
      style={delayMs ? { transitionDelay: `${delayMs}ms` } : undefined}
      className={cn("reveal", className)}
    >
      {children}
    </div>
  );
}
