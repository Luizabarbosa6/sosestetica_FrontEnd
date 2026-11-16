import { ButtonLink } from "@/components/ui/Button";
import { Chip } from "@/components/ui/Chip";
import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { siteConfig } from "@/config/site";

const perks = ["Condições exclusivas", "Promoções divulgadas primeiro", "Dicas e novidades do consultório"];

export function VipGroupSection() {
  return (
    <Section id="grupo-vip" tone="wine" labelledBy="grupo-vip-title">
      <Container className="flex flex-col items-center text-center">
        <SectionHeading
          id="grupo-vip-title"
          tone="on-dark"
          eyebrow="Grupo VIP"
          title="Entre no grupo VIP do WhatsApp"
          description="Um espaço para clientes e pessoas próximas ao consultório, com novidades, condições especiais e avisos importantes."
        />
        <ul className="mt-8 flex flex-wrap justify-center gap-3">
          {perks.map((perk) => (
            <li key={perk}>
              <Chip className="border border-cream/30 text-cream">{perk}</Chip>
            </li>
          ))}
        </ul>
        <ButtonLink href={siteConfig.links.vipGroup} variant="light" size="lg" className="mt-10">
          Entrar no grupo VIP
        </ButtonLink>
      </Container>
    </Section>
  );
}
