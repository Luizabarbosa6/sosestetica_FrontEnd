import { Container } from "@/components/ui/Container";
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

        <ol className="mx-auto mt-12 grid max-w-4xl gap-6 md:grid-cols-3">
          {courtesies.map((courtesy) => (
            <li key={courtesy.id} className="rounded-[2rem] border border-sand/50 bg-cream p-7">
              <h3 className="font-serif text-xl leading-snug text-wine">{courtesy.title}</h3>
              <p className="mt-3 text-sm leading-relaxed">{courtesy.description}</p>
            </li>
          ))}
        </ol>

        <p className="mx-auto mt-10 max-w-xl text-center font-serif text-xl italic text-wine">
          Cuidado, acolhimento, autoestima e bem-estar em cada atendimento.
        </p>
      </Container>
    </Section>
  );
}
