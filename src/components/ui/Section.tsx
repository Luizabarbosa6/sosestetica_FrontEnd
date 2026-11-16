import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

export type SectionTone = "cream" | "blush" | "sand" | "wine";

const tones: Record<SectionTone, string> = {
  cream: "bg-cream",
  blush: "bg-blush",
  sand: "bg-sand",
  wine: "bg-wine-deep text-cream",
};

interface SectionProps {
  id?: string;
  tone?: SectionTone;
  /** id do título da seção, para acessibilidade. */
  labelledBy?: string;
  className?: string;
  children: ReactNode;
}

export function Section({ id, tone = "cream", labelledBy, className, children }: SectionProps) {
  return (
    <section
      id={id}
      aria-labelledby={labelledBy}
      className={cn("py-20 md:py-28", tones[tone], className)}
    >
      {children}
    </section>
  );
}
