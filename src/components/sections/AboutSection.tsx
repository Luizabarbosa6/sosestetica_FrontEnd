import Image from "next/image";
import { Container } from "@/components/ui/Container";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Reveal } from "@/components/ui/Reveal";
import { Section } from "@/components/ui/Section";
import { media } from "@/config/media";
import { siteConfig } from "@/config/site";
import { owners } from "@/data/owners";


export function AboutSection() {
  return (
    <Section id="sobre" labelledBy="sobre-title">
      <Container className="grid items-center gap-16 md:grid-cols-2 md:gap-20">
        <Reveal>
          <div className="relative mx-auto max-w-md">
            <div aria-hidden className="absolute -inset-3 rounded-[2.5rem] border border-sand" />
            <div className="relative aspect-[4/5] overflow-hidden rounded-[2rem] bg-blush">
              <Image
                src={media.about}
                alt="As sócias do SOS Estética em seu consultório"
                fill
                sizes="(min-width: 768px) 420px, 90vw"
                className="object-cover"
              />
            </div>
            <div className="absolute -bottom-6 right-4 flex items-center gap-3 rounded-2xl bg-wine px-5 py-4 text-cream shadow-xl shadow-wine/25">
              <span className="font-serif text-4xl leading-none">{siteConfig.yearsInBusiness}</span>
              <span className="text-[10px] font-medium uppercase leading-tight tracking-[0.2em]">
                anos de
                <br />
                atendimento
              </span>
            </div>
          </div>
        </Reveal>

        <Reveal delayMs={120}>
          <Eyebrow>Quem somos</Eyebrow>
          <h2 id="sobre-title" className="mt-4 font-serif text-3xl leading-tight text-wine text-balance md:text-4xl">
            Um consultório para tratar o cabelo a partir da saúde do couro cabeludo.
          </h2>
          <div className="mt-6 space-y-4 leading-relaxed">
            <p>
              O SOS Estética é um consultório especializado em Terapia Capilar. Nossos tratamentos são
              personalizados e voltados à saúde do couro cabeludo e à recuperação da qualidade dos fios.
            </p>
            <p>
              Cada atendimento começa com uma consulta individual, para entender o seu histórico e as
              necessidades do seu cabelo antes de indicar qualquer procedimento.
            </p>
          </div>

          <a
            href="/nossa-historia"
            className="mt-6 inline-flex rounded-full bg-wine px-7 py-3 text-sm font-medium text-cream transition hover:bg-wine-deep"
          >
            Conheça nossa história
          </a>

          <ul className="mt-8 space-y-3 border-t border-sand pt-6">
            {owners.map((owner) => (
              <li key={owner.name} className="flex items-baseline justify-between gap-4">
                <span className="font-serif text-xl text-wine">{owner.name}</span>
                <span className="text-sm text-mauve">{owner.role}</span>
              </li>
            ))}
          </ul>
        </Reveal>
      </Container>
    </Section>
  );
}
