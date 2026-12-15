import Image from "next/image";
import { OpenBookingButton } from "@/components/features/booking/OpenBookingButton";
import { ButtonLink } from "@/components/ui/Button";
import { ArrowUpRight } from "@/components/ui/icons";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { Section } from "@/components/ui/Section";
import { siteConfig } from "@/config/site";
import { spaDay, spaDaySteps } from "@/data/procedures";

export function SpaDaySection() {
  return (
    <Section id="spa-day" tone="sand" labelledBy="spa-day-title">
      <Container className="grid items-center gap-8 lg:grid-cols-2 lg:gap-12">
        <Reveal>
          <div className="relative">
            <div
              aria-hidden
              className="absolute inset-0 translate-x-3 translate-y-3 rounded-[2rem] border border-gold/60 md:translate-x-4 md:translate-y-4"
            />
            <div className="relative aspect-[4/5] overflow-hidden rounded-[2rem] bg-blush lg:aspect-[5/6]">
              <Image
                src={spaDay.image.src}
                alt={spaDay.image.alt}
                fill
                sizes="(min-width: 1024px) 540px, 90vw"
                className="object-cover"
              />
              <span className="absolute bottom-4 left-4 rounded-full bg-cream/90 px-4 py-2 text-xs font-medium uppercase tracking-[0.15em] text-wine backdrop-blur-sm">
                Spa Day
              </span>
            </div>
          </div>
        </Reveal>

        <Reveal delayMs={120}>
          <div className="rounded-[2rem] bg-cream p-8 md:p-10">
            <h2 id="spa-day-title" className="font-serif text-3xl leading-tight text-wine text-balance md:text-4xl">
              Um dia para relaxar, renovar e revitalizar
            </h2>
            <p className="mt-5 leading-relaxed">{spaDay.description}</p>

            <ul className="mt-8 space-y-3">
              {spaDaySteps.map((step) => (
                <li key={step.label} className="rounded-2xl border border-sand/60 px-5 py-4">
                  <p className="text-[11px] font-semibold uppercase tracking-[0.25em] text-wine">{step.label}</p>
                  <p className="mt-1 text-sm leading-relaxed">{step.text}</p>
                </li>
              ))}
            </ul>

            <p className="mt-6 text-[11px] font-medium uppercase tracking-[0.18em] text-gold">
              {spaDay.durationLabel} de atendimento
            </p>

            <div className="mt-6 flex flex-col gap-3 sm:flex-row">
              <OpenBookingButton procedure={spaDay} size="lg" className="sm:flex-1">
                Agendar meu Spa Day
              </OpenBookingButton>
              <ButtonLink
                href={siteConfig.links.spaDayCatalog}
                variant="outline"
                size="lg"
                trailingIcon={<ArrowUpRight aria-hidden className="size-4" />}
                className="sm:flex-1"
              >
                Ver o catálogo
              </ButtonLink>
            </div>
          </div>
        </Reveal>
      </Container>
    </Section>
  );
}