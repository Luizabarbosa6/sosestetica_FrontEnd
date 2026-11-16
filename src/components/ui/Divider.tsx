import { cn } from "@/lib/cn";

export function Divider({ className }: { className?: string }) {
  return <span aria-hidden className={cn("mx-auto block h-px w-14 bg-sand", className)} />;
}
