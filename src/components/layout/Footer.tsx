import { Container } from "@/components/ui/Container";
import { InstagramIcon, MapPin, WhatsAppIcon } from "@/components/ui/icons";
import { fullAddress, siteConfig } from "@/config/site";
import { footerNavigation } from "@/data/navigation";
import { getGeneralContactUrl } from "@/services/contact";
import { Logo } from "./Logo";

const linkClass = "inline-flex items-start gap-3 text-sm transition-colors hover:text-wine";

export function Footer() {
  return (
    <footer className="border-t border-sand/60 bg-cream pb-28 pt-16 md:pb-16">
      <Container className="grid gap-12 md:grid-cols-[1.2fr_1fr_1fr]">
        <div>
          <Logo />
          <p className="mt-5 font-serif text-lg italic text-wine">{siteConfig.tagline}</p>
          <p className="mt-3 max-w-xs text-sm leading-relaxed">
            Consultório de terapia capilar em {siteConfig.address.district}, {siteConfig.address.city}.
          </p>
        </div>

        <div>
          <h2 className="text-[11px] font-semibold uppercase tracking-[0.25em] text-mauve">Contato</h2>
          <ul className="mt-5 space-y-4">
            <li>
              <a href={getGeneralContactUrl()} target="_blank" rel="noopener noreferrer" className={linkClass}>
                <WhatsAppIcon aria-hidden className="mt-0.5 size-4 shrink-0 text-gold" />
                WhatsApp · agende sua consulta
              </a>
            </li>
            <li>
              <a href={siteConfig.contact.instagramUrl} target="_blank" rel="noopener noreferrer" className={linkClass}>
                <InstagramIcon aria-hidden className="mt-0.5 size-4 shrink-0 text-gold" />@
                {siteConfig.contact.instagramHandle}
              </a>
            </li>
            <li className={linkClass}>
              <MapPin aria-hidden className="mt-0.5 size-4 shrink-0 text-gold" />
              <address className="not-italic leading-relaxed">{fullAddress}</address>
            </li>
          </ul>
        </div>

        <nav aria-label="Rodapé">
          <h2 className="text-[11px] font-semibold uppercase tracking-[0.25em] text-mauve">Navegar</h2>
          <ul className="mt-5 grid gap-3">
            {footerNavigation.map((item) => (
              <li key={item.href}>
                <a href={item.href} className="text-sm transition-colors hover:text-wine">
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </Container>

      <Container className="mt-14 border-t border-sand/60 pt-6">
        <p className="text-xs text-mauve">
          © {new Date().getFullYear()} {siteConfig.name}. Todos os direitos reservados.
        </p>
      </Container>
    </footer>
  );
}
