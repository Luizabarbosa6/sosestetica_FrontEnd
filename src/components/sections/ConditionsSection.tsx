import { CheckList } from "@/components/ui/CheckList";
import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { conditionGroups } from "@/data/conditions";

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

        <div className="mx-auto mt-14 grid max-w-4xl gap-6 md:grid-cols-[1.4fr_1fr]">
          {conditionGroups.map((group) => (
            <article key={group.id} className="rounded-[2rem] border border-sand/50 bg-cream p-7 md:p-8">
              <h3 className="font-serif text-2xl text-wine">{group.title}</h3>
              <p className="mt-2 text-sm leading-relaxed">{group.description}</p>
              <CheckList items={group.items} className="mt-6" columns={group.items.length > 4 ? 2 : 1} />
            </article>
          ))}
        </div>
      </Container>
    </Section>
  );
}
