import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { courtesies } from "@/data/courtesies";

export function CourtesiesSection() {
  return (
    <Section id="diferenciais" tone="blush" labelledBy="diferenciais-title">
      <Container>
        <SectionHeading
          id="diferenciais-title"
          eyebrow="Diferenciais"
          title="Mais do que tratamento: um momento de cuidado"
          description="Todos os nossos tratamentos incluem, como cortesia:"
        />

        <Reveal>
          <ol className="mx-auto mt-12 grid max-w-5xl items-start gap-6 md:grid-cols-3 md:pb-8">
            {courtesies.map((courtesy, index) => (
              <li
                key={courtesy.id}
                className="group relative overflow-hidden rounded-[2rem] border border-sand/50 bg-cream p-7 pt-9 shadow-sm shadow-wine/5 transition duration-300 hover:border-gold/60 hover:shadow-xl hover:shadow-wine/10 md:p-8 md:pt-10 md:[&:nth-child(2)]:translate-y-8"
              >
                <span
                  aria-hidden
                  className="absolute inset-x-8 top-0 h-1 rounded-b-full bg-gradient-to-r from-gold/0 via-gold to-gold/0 opacity-70 transition-opacity duration-300 group-hover:opacity-100"
                />

                <span
                  aria-hidden
                  className="font-serif text-6xl leading-none text-gold/30 transition-colors duration-300 group-hover:text-wine/30"
                >
                  {String(index + 1).padStart(2, "0")}
                </span>

                <h3 className="mt-4 font-serif text-2xl leading-snug text-wine">{courtesy.title}</h3>
                <span
                  aria-hidden
                  className="mt-4 block h-px w-10 bg-gold/50 transition-all duration-300 group-hover:w-16"
                />
                <p className="mt-4 text-sm leading-relaxed md:text-base">{courtesy.description}</p>
              </li>
            ))}
          </ol>
        </Reveal>

        <p className="mx-auto mt-12 flex max-w-2xl items-center justify-center gap-4 text-center font-serif text-xl italic leading-relaxed text-wine md:mt-16 md:text-2xl">
          <span aria-hidden className="hidden text-gold sm:block">
            ✦
          </span>
          Cuidado, acolhimento, autoestima e bem-estar em cada atendimento.
          <span aria-hidden className="hidden text-gold sm:block">
            ✦
          </span>
        </p>
      </Container>
    </Section>
  );
}