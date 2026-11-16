"use client";

import Image from "next/image";
import { useState } from "react";
import { MoveHorizontal } from "@/components/ui/icons";
import type { ResultCase } from "@/domain/types";

interface BeforeAfterSliderProps {
  result: ResultCase;
}

export function BeforeAfterSlider({ result }: BeforeAfterSliderProps) {
  const [position, setPosition] = useState(50);
  const sizes = "(min-width: 768px) 420px, 90vw";

  return (
    <div className="relative mx-auto aspect-[4/5] w-full max-w-md select-none overflow-hidden rounded-[2rem] bg-blush shadow-xl shadow-wine/10">
      <Image src={result.before.src} alt={result.before.alt} fill sizes={sizes} className="object-cover" />
      <div className="absolute inset-0" style={{ clipPath: `inset(0 0 0 ${position}%)` }}>
        <Image src={result.after.src} alt={result.after.alt} fill sizes={sizes} className="object-cover" />
      </div>

      <span className="absolute left-4 top-4 rounded-full bg-wine px-3 py-1.5 text-[10px] font-semibold uppercase tracking-[0.2em] text-cream">
        Antes
      </span>
      <span className="absolute right-4 top-4 rounded-full bg-cream/95 px-3 py-1.5 text-[10px] font-semibold uppercase tracking-[0.2em] text-wine">
        Depois
      </span>

      <div
        aria-hidden
        className="pointer-events-none absolute inset-y-0 w-px bg-cream"
        style={{ left: `${position}%` }}
      >
        <span className="absolute left-1/2 top-1/2 grid size-11 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-cream text-wine shadow-lg">
          <MoveHorizontal className="size-4" />
        </span>
      </div>

      <input
        type="range"
        min={0}
        max={100}
        step={1}
        value={position}
        onChange={(event) => setPosition(Number(event.target.value))}
        aria-label={`Comparar antes e depois: ${result.title}`}
        className="absolute inset-0 h-full w-full cursor-ew-resize touch-pan-y opacity-0"
      />
    </div>
  );
}
