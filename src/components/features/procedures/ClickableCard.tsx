"use client";

import { useRef, type MouseEvent, type ReactNode } from "react";

interface ClickableCardProps {
  children: ReactNode;
  className?: string;
  "aria-labelledby"?: string;
}


export function ClickableCard({ children, className, "aria-labelledby": labelledBy }: ClickableCardProps) {
  const ref = useRef<HTMLElement>(null);

  function handleClick(event: MouseEvent<HTMLElement>) {
    const target = event.target as HTMLElement;
    // Se o toque já foi no botão ou em um link, ele mesmo cuida do clique.
    if (target.closest("a, button, input, select, textarea")) return;
    ref.current?.querySelector<HTMLButtonElement>("button")?.click();
  }

  return (
    <article ref={ref} onClick={handleClick} aria-labelledby={labelledBy} className={className}>
      {children}
    </article>
  );
}