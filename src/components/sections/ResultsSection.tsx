import { BeforeAfterSlider } from "@/components/features/results/BeforeAfterSlider";
import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { resultCases } from "@/data/results";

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
        <div className="mt-12 grid gap-10 md:grid-cols-2 lg:grid-cols-3">
          {resultCases.map((result) => (
            <BeforeAfterSlider key={result.id} result={result} />
          ))}
        </div>
      </Container>
    </Section>
  );
}
