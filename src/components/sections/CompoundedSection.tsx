import { Container } from "@/components/ui/Container";
import { Droplets, FlaskConical, Pill, Sparkles } from "@/components/ui/icons";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { compoundedProducts } from "@/data/compounded";
import type { CompoundedProductId } from "@/domain/types";

const icons: Record<CompoundedProductId, typeof Droplets> = {
  shampoos: Droplets,
  locoes: FlaskConical,
  tonicos: Sparkles,
  nutricosmeticos: Pill,
};

export function CompoundedSection() {
  return (
    <Section id="manipulados" labelledBy="manipulados-title">
      <Container>
        <SectionHeading
          id="manipulados-title"
          eyebrow="Cuidado em casa"
          title="Produtos manipulados para o seu cabelo, não para qualquer cabelo"
          description="Na consulta, indicamos produtos manipulados personalizados, de acordo com a necessidade de cada paciente. Assim, o tratamento no consultório continua em casa, do jeito certo para você."
        />

        <ul className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {compoundedProducts.map((product) => {
            const Icon = icons[product.id];
            return (
              <li key={product.id} className="rounded-[2rem] border border-sand/50 bg-blush p-7">
                <span className="grid size-12 place-items-center rounded-full bg-cream text-wine">
                  <Icon aria-hidden className="size-5" />
                </span>
                <h3 className="mt-5 font-serif text-2xl text-wine">{product.title}</h3>
                <p className="mt-2 text-sm leading-relaxed">{product.description}</p>
              </li>
            );
          })}
        </ul>
      </Container>
    </Section>
  );
}
