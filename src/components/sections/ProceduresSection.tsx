import { ProcedureCatalog } from "@/components/features/procedures/ProcedureCatalog";
import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { procedures } from "@/data/procedures";

export function ProceduresSection() {
  return (
    <Section id="procedimentos" tone="blush" labelledBy="procedimentos-title">
      <Container>
        <SectionHeading
          id="procedimentos-title"
          eyebrow="Procedimentos"
          title="Programa de tratamento e procedimentos avulsos"
          description="Desenvolvemos programas personalizados a partir da consulta capilar. Também oferecemos procedimentos avulsos. Toque em um deles para ver os detalhes e agendar."
        />
        <div className="mt-12">
          <ProcedureCatalog procedures={procedures} />
        </div>
      </Container>
    </Section>
  );
}
