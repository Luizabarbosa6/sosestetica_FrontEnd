import type { ReactNode } from "react";

interface ClickableCardProps {
  children: ReactNode;
  className?: string;
  "aria-labelledby"?: string;
}

export function ClickableCard({
  children,
  className,
  "aria-labelledby": labelledBy,
}: ClickableCardProps) {
  return (
    <article aria-labelledby={labelledBy} className={className}>
      {children}
    </article>
  );
}