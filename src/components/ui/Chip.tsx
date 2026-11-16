import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

type ChipTone = "outline" | "solid" | "soft";

const tones: Record<ChipTone, string> = {
  outline: "border border-wine/20 text-mauve",
  solid: "bg-wine text-cream",
  soft: "bg-cream/90 text-wine",
};

const chipBase =
  "inline-flex items-center rounded-full px-4 py-2 text-[10px] font-medium uppercase tracking-[0.18em]";

interface ChipProps {
  tone?: ChipTone;
  className?: string;
  children: ReactNode;
}

/** Etiqueta estática (categoria, status). */
export function Chip({ tone = "outline", className, children }: ChipProps) {
  return <span className={cn(chipBase, tones[tone], className)}>{children}</span>;
}

interface FilterChipProps {
  selected: boolean;
  onClick: () => void;
  children: ReactNode;
}

/** Chip clicável, usado em filtros. */
export function FilterChip({ selected, onClick, children }: FilterChipProps) {
  return (
    <button
      type="button"
      aria-pressed={selected}
      onClick={onClick}
      className={cn(
        chipBase,
        "min-h-11 px-5 transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-wine",
        selected
          ? "bg-wine text-cream"
          : "border border-wine/25 text-mauve hover:border-wine/60 hover:text-wine",
      )}
    >
      {children}
    </button>
  );
}
