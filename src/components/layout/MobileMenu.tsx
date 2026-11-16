import { fullAddress } from "@/config/site";
import type { NavItem } from "@/domain/types";
import { ButtonLink } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";

interface MobileMenuProps {
  id: string;
  items: readonly NavItem[];
  ctaHref: string;
  onNavigate: () => void;
}

export function MobileMenu({ id, items, ctaHref, onNavigate }: MobileMenuProps) {
  return (
    <div id={id} className="max-h-[calc(100dvh-4rem)] overflow-y-auto border-t border-sand/60 md:hidden">
      <Container className="py-4">
        <nav aria-label="Principal">
          <ul>
            {items.map((item) => (
              <li key={item.href} className="border-b border-sand/50">
                <a
                  href={item.href}
                  onClick={onNavigate}
                  className="block py-4 text-[11px] font-medium uppercase tracking-[0.25em] text-wine"
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <ButtonLink href={ctaHref} fullWidth className="mt-6">
          Agende sua consulta
        </ButtonLink>
        <p className="mt-5 pb-2 text-xs leading-relaxed text-mauve">{fullAddress}</p>
      </Container>
    </div>
  );
}
