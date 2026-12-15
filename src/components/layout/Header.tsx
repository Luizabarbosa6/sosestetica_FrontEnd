"use client";

import { useEffect, useState } from "react";
import { Container } from "@/components/ui/Container";
import { ButtonLink } from "@/components/ui/Button";
import { Menu, X } from "@/components/ui/icons";
import { mainNavigation } from "@/data/navigation";
import { useScrolled } from "@/hooks/useScrolled";
import { cn } from "@/lib/cn";
import { getGeneralContactUrl } from "@/services/contact";
import { Logo } from "./Logo";
import { MobileMenu } from "./MobileMenu";
import Link from "next/link";
import { usePathname } from "next/navigation";

const MOBILE_MENU_ID = "mobile-menu";

export function Header() {
  const pathname = usePathname();
  const isHome = pathname === "/";
  const scrolled = useScrolled(24);
  const [menuOpen, setMenuOpen] = useState(false);
  const solid = !isHome || scrolled || menuOpen;
  const contactUrl = getGeneralContactUrl();

  useEffect(() => {
    if (!menuOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setMenuOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [menuOpen]);

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-40 transition-colors duration-300",
        solid ? "bg-cream/95 shadow-sm shadow-wine/5 backdrop-blur-md" : "bg-transparent",
      )}
    >
      <Container className="flex h-16 items-center justify-between gap-6">
        <Logo tone={solid ? "dark" : "light"} />

        <nav aria-label="Principal" className="hidden md:block">
          <ul className="flex items-center gap-8">
            {mainNavigation.map((item) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  className={cn(
                    "text-[11px] font-medium uppercase tracking-[0.22em] transition-colors",
                    solid ? "text-wine hover:text-wine-deep" : "text-cream/90 hover:text-white",
                  )}
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-3">
          <ButtonLink href={contactUrl} variant={solid ? "primary" : "light"} className="hidden md:inline-flex">
            Agendar
          </ButtonLink>
          <button
            type="button"
            onClick={() => setMenuOpen((open) => !open)}
            aria-expanded={menuOpen}
            aria-controls={MOBILE_MENU_ID}
            aria-label={menuOpen ? "Fechar menu" : "Abrir menu"}
            className={cn(
              "grid size-11 place-items-center rounded-full border transition-colors md:hidden",
              solid ? "border-wine/25 text-wine" : "border-cream/50 text-cream",
            )}
          >
            {menuOpen ? <X aria-hidden className="size-5" /> : <Menu aria-hidden className="size-5" />}
          </button>
        </div>
      </Container>

      {menuOpen ? (
        <MobileMenu
          id={MOBILE_MENU_ID}
          items={mainNavigation}
          ctaHref={contactUrl}
          onNavigate={() => setMenuOpen(false)}
        />
      ) : null}
    </header>
  );
}
