import { ButtonLink } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { ArrowUpRight, FileText } from "@/components/ui/icons";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { siteConfig } from "@/config/site";

export function ScienceSection() {
  return (
    <Section id="artigo" tone="blush" labelledBy="artigo-title">
      <Container className="flex flex-col items-center text-center">
        <span className="mb-6 grid size-14 place-items-center rounded-full bg-cream text-gold">
          <FileText aria-hidden className="size-6" />
        </span>
        <SectionHeading
          id="artigo-title"
          eyebrow="Credibilidade científica"
          title="Nosso artigo científico publicado"
          description="Além do atendimento no consultório, o SOS Estética também pesquisa. Nosso artigo sobre terapia capilar foi publicado e traz o mesmo olhar clínico que chega até a sua avaliação."
        />
        <ButtonLink
          href={siteConfig.links.scientificArticle}
          variant="outline"
          className="mt-8"
          trailingIcon={<ArrowUpRight aria-hidden className="size-4" />}
        >
          Ler o artigo publicado
        </ButtonLink>
      </Container>
    </Section>
  );
}
