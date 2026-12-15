import { ButtonLink } from "@/components/ui/Button";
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
        <ul className="mt-8 flex flex-wrap justify-center gap-3 md:mt-10">
          {perks.map((perk) => (
            <li key={perk}>
              <span className="inline-flex items-center gap-2 rounded-full border border-gold/60 bg-cream/10 px-4 py-2.5 text-[11px] font-medium uppercase tracking-[0.15em] text-cream shadow-sm backdrop-blur-sm md:px-5 md:text-xs">
                <span aria-hidden className="text-gold">
                  ✓
                </span>
                {perk}
              </span>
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