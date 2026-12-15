import { ButtonLink } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { Map, MapPin, Navigation } from "@/components/ui/icons";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { siteConfig } from "@/config/site";
import { getGoogleMapsUrl, getWazeUrl } from "@/services/contact";

export function LocationSection() {
  const { address } = siteConfig;

  return (
    <Section id="como-chegar" labelledBy="como-chegar-title">
      <Container>
        <div className="mx-auto max-w-2xl overflow-hidden rounded-[2rem] border border-sand/60 bg-white/60">
          <div className="p-8 md:p-10">
            <SectionHeading
              id="como-chegar-title"
              align="left"
              eyebrow="Como chegar"
              title={`Estamos em ${address.district}, no coração do ${address.city}`}
              description="Abra a rota no aplicativo que você já usa e venha nos visitar."
            />
          </div>

          <div className="space-y-6 bg-blush p-8 md:p-10">
            <div className="flex items-start gap-3">
              <MapPin aria-hidden className="mt-1 size-5 shrink-0 text-gold" />
              <address className="not-italic leading-relaxed">
                {address.street}
                <br />
                {address.venue}
                <br />
                {address.district}, {address.city} – {address.state}
              </address>
            </div>

            <div className="flex flex-col gap-3 sm:flex-row">
              <ButtonLink href={getGoogleMapsUrl()} leadingIcon={<Map aria-hidden className="size-4" />}>
                Abrir no Google Maps
              </ButtonLink>
              <ButtonLink href={getWazeUrl()} variant="outline" leadingIcon={<Navigation aria-hidden className="size-4" />}>
                Abrir no Waze
              </ButtonLink>
            </div>
          </div>
        </div>
      </Container>
    </Section>
  );
}
