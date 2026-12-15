import { Container } from "@/components/ui/Container";
import { InstagramIcon, MapPin, WhatsAppIcon } from "@/components/ui/icons";
import { fullAddress, siteConfig } from "@/config/site";
import { footerNavigation } from "@/data/navigation";
import { getGeneralContactUrl } from "@/services/contact";
import { Logo } from "./Logo";

const headingClass = "text-[11px] font-semibold uppercase tracking-[0.25em] text-mauve";

const contactItemClass = "group flex items-start gap-3 text-sm leading-relaxed transition-colors hover:text-wine";

const iconBubbleClass =
  "flex size-9 shrink-0 items-center justify-center rounded-full bg-blush text-wine transition-colors group-hover:bg-wine group-hover:text-cream";

const mapsUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(fullAddress)}`;

export function Footer() {
  return (
    <footer className="border-t border-sand/60 bg-cream pb-28 pt-14 md:pb-12 md:pt-16">
      <Container>
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-[1.3fr_1fr_0.8fr] lg:gap-14">
          {/* Marca */}
          <div className="sm:col-span-2 lg:col-span-1">
            <Logo />
            <p className="mt-5 font-serif text-xl italic text-wine">{siteConfig.tagline}</p>
            <p className="mt-3 max-w-sm text-sm leading-relaxed">
              Consultório de terapia capilar em {siteConfig.address.district}, {siteConfig.address.city}.
            </p>

            <a
              href={getGeneralContactUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-full bg-wine px-7 py-3 text-sm font-medium text-cream transition hover:bg-wine-deep sm:w-auto"
            >
              <WhatsAppIcon aria-hidden className="size-4" />
              Agendar consulta
            </a>
          </div>

          {/* Contato */}
          <div>
            <h2 className={headingClass}>Contato</h2>
            <ul className="mt-5 space-y-4">
              <li>
                <a
                  href={getGeneralContactUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={contactItemClass}
                >
                  <span className={iconBubbleClass}>
                    <WhatsAppIcon aria-hidden className="size-4" />
                  </span>
                  <span className="pt-2">WhatsApp</span>
                </a>
              </li>
              <li>
                <a
                  href={siteConfig.contact.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={contactItemClass}
                >
                  <span className={iconBubbleClass}>
                    <InstagramIcon aria-hidden className="size-4" />
                  </span>
                  <span className="pt-2">@{siteConfig.contact.instagramHandle}</span>
                </a>
              </li>
              <li>
                <a href={mapsUrl} target="_blank" rel="noopener noreferrer" className={contactItemClass}>
                  <span className={iconBubbleClass}>
                    <MapPin aria-hidden className="size-4" />
                  </span>
                  <address className="not-italic">
                    <span className="block">{siteConfig.address.street}</span>
                    <span className="block text-mauve">
                      {siteConfig.address.venue} · {siteConfig.address.district}, {siteConfig.address.city} –{" "}
                      {siteConfig.address.state}
                    </span>
                  </address>
                </a>
              </li>
            </ul>
          </div>

          {/* Navegação */}
          <nav aria-label="Rodapé">
            <h2 className={headingClass}>Navegar</h2>
            <ul className="mt-5 grid grid-cols-2 gap-x-6 gap-y-3 sm:grid-cols-1">
              {footerNavigation.map((item) => (
                <li key={item.href}>
                  <a href={item.href} className="text-sm transition-colors hover:text-wine">
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        </div>

        {/* Rodapé inferior */}
        <div className="mt-12 flex flex-col gap-3 border-t border-sand/60 pt-6 text-xs text-mauve sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {new Date().getFullYear()} {siteConfig.name}. Todos os direitos reservados.
          </p>
          <a href="#" className="transition-colors hover:text-wine">
            Voltar ao topo ↑
          </a>
        </div>
      </Container>
    </footer>
  );
}