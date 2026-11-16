import type { AnchorHTMLAttributes, ButtonHTMLAttributes, ReactNode } from "react";
import { cn } from "@/lib/cn";

export type ButtonVariant = "primary" | "light" | "outline" | "outline-light" | "ghost";
export type ButtonSize = "md" | "lg";

const base =
  "inline-flex items-center justify-center gap-2 rounded-full font-semibold uppercase tracking-[0.18em] transition-colors duration-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-wine disabled:pointer-events-none disabled:opacity-60";

const variants: Record<ButtonVariant, string> = {
  primary: "bg-wine text-cream shadow-lg shadow-wine/20 hover:bg-wine-deep",
  light: "bg-cream text-wine-deep hover:bg-white",
  outline: "border border-wine/30 text-wine hover:border-wine hover:bg-wine/5",
  "outline-light": "border border-cream/40 text-cream hover:bg-cream/10",
  ghost: "text-wine hover:text-wine-deep",
};

const sizes: Record<ButtonSize, string> = {
  md: "min-h-11 px-6 text-[11px]",
  lg: "min-h-13 px-9 text-xs",
};

interface StyleOptions {
  variant?: ButtonVariant;
  size?: ButtonSize;
  fullWidth?: boolean;
  className?: string;
}

interface ContentOptions {
  leadingIcon?: ReactNode;
  trailingIcon?: ReactNode;
  children: ReactNode;
}

export function buttonStyles({ variant = "primary", size = "md", fullWidth, className }: StyleOptions) {
  return cn(base, variants[variant], sizes[size], fullWidth && "w-full", className);
}

function ButtonContent({ leadingIcon, trailingIcon, children }: ContentOptions) {
  return (
    <>
      {leadingIcon}
      <span>{children}</span>
      {trailingIcon}
    </>
  );
}

type ButtonProps = StyleOptions &
  Omit<ContentOptions, "children"> &
  Omit<ButtonHTMLAttributes<HTMLButtonElement>, keyof StyleOptions> & { children: ReactNode };

export function Button({
  variant,
  size,
  fullWidth,
  className,
  leadingIcon,
  trailingIcon,
  children,
  type = "button",
  ...rest
}: ButtonProps) {
  return (
    <button type={type} className={buttonStyles({ variant, size, fullWidth, className })} {...rest}>
      <ButtonContent leadingIcon={leadingIcon} trailingIcon={trailingIcon}>
        {children}
      </ButtonContent>
    </button>
  );
}

type ButtonLinkProps = StyleOptions &
  Omit<ContentOptions, "children"> &
  Omit<AnchorHTMLAttributes<HTMLAnchorElement>, keyof StyleOptions | "href"> & {
    href: string;
    children: ReactNode;
  };

export function ButtonLink({
  variant,
  size,
  fullWidth,
  className,
  leadingIcon,
  trailingIcon,
  children,
  href,
  ...rest
}: ButtonLinkProps) {
  const external = /^https?:\/\//.test(href);
  return (
    <a
      href={href}
      {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      className={buttonStyles({ variant, size, fullWidth, className })}
      {...rest}
    >
      <ButtonContent leadingIcon={leadingIcon} trailingIcon={trailingIcon}>
        {children}
      </ButtonContent>
    </a>
  );
}
