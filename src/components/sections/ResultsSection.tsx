import { BeforeAfterSlider } from "@/components/features/results/BeforeAfterSlider";
import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { resultCases } from "@/data/results";
import { getGeneralContactUrl } from "@/services/contact";

export function ResultsSection() {
  return (
    <Section id="resultados" labelledBy="resultados-title">
      <Container>
        <SectionHeading
          id="resultados-title"
          eyebrow="Resultados"
          title="Antes e depois, na luz real"
          description="Arraste a barra para comparar. São registros de acompanhamento do consultório, e os resultados variam de pessoa para pessoa."
        />

        {resultCases.length === 1 ? (
          <div className="mx-auto mt-12 grid max-w-5xl items-center gap-10 md:mt-16 md:grid-cols-[minmax(0,26rem)_1fr] md:gap-16 lg:gap-20">
            <BeforeAfterSlider result={resultCases[0]} />

            <div className="text-center md:text-left">
              <p className="text-[11px] font-semibold uppercase tracking-[0.25em] text-gold">
                Acompanhamento real
              </p>
              <h3 className="mt-4 text-balance font-serif text-3xl leading-tight text-wine md:text-4xl">
                Veja a evolução de perto
              </h3>
              <p className="mx-auto mt-4 max-w-md text-sm leading-relaxed md:mx-0 md:text-base">
                Registros feitos no próprio consultório. Cada cabelo responde de um jeito, por isso o plano é
                montado só depois da consulta individual.
              </p>
              <a
                href={getGeneralContactUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-8 inline-flex rounded-full bg-wine px-7 py-3 text-sm font-medium text-cream transition hover:bg-wine-deep"
              >
                Quero uma avaliação
              </a>
            </div>
          </div>
        ) : (
          <div className="mx-auto mt-12 flex max-w-6xl flex-wrap justify-center gap-10 md:mt-16">
            {resultCases.map((result) => (
              <div key={result.id} className="w-full sm:w-[calc(50%_-_1.25rem)] lg:w-[calc(33.333%_-_1.7rem)]">
                <BeforeAfterSlider result={result} />
              </div>
            ))}
          </div>
        )}
      </Container>
    </Section>
  );
}