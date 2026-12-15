import { ConditionsExplorer } from "@/components/features/conditions/ConditionsExplorer";
import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { conditionGroups } from "@/data/conditions";
import { getGeneralContactUrl } from "@/services/contact";

export function ConditionsSection() {
  return (
    <Section id="condicoes" tone="blush" labelledBy="condicoes-title">
      <Container>
        <SectionHeading
          id="condicoes-title"
          eyebrow="O que tratamos"
          title="Condições do couro cabeludo e queda capilar"
          description="O tratamento é definido depois da avaliação individual, porque cada caso tem a sua causa."
        />
        <ConditionsExplorer groups={conditionGroups} contactUrl={getGeneralContactUrl()} />
      </Container>
    </Section>
  );
}