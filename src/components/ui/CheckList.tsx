import { cn } from "@/lib/cn";
import { Check } from "./icons";

interface CheckListProps {
  items: readonly string[];
  className?: string;
  columns?: 1 | 2;
}

export function CheckList({ items, className, columns = 1 }: CheckListProps) {
  return (
    <ul className={cn("grid gap-x-8 gap-y-3", columns === 2 && "sm:grid-cols-2", className)}>
      {items.map((item) => (
        <li key={item} className="flex items-start gap-3 text-sm leading-relaxed">
          <Check aria-hidden className="mt-0.5 size-4 shrink-0 text-gold" />
          <span>{item}</span>
        </li>
      ))}
    </ul>
  );
}
