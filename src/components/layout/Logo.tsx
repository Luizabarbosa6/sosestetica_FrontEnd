import { siteConfig } from "@/config/site";
import { cn } from "@/lib/cn";

interface LogoProps {
  tone?: "dark" | "light";
  className?: string;
}

export function Logo({ tone = "dark", className }: LogoProps) {
  return (
    <a
      href="#top"
      aria-label={`${siteConfig.name} — início`}
      className={cn(
        "flex items-baseline gap-2 font-serif transition-colors duration-300 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-wine",
        tone === "dark" ? "text-wine" : "text-cream",
        className,
      )}
    >
      <span className="text-2xl">SOS</span>
      <span className="text-base italic">Estética</span>
    </a>
  );
}
