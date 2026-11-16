import { OpenBookingButton } from "@/components/features/booking/OpenBookingButton";
import { CheckList } from "@/components/ui/CheckList";
import { Clock } from "@/components/ui/icons";
import { Container } from "@/components/ui/Container";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Section } from "@/components/ui/Section";
import { consultationDuration, consultationSteps } from "@/data/consultation";
import { procedures } from "@/data/procedures";

const consultation = procedures.find((p) => p.id === "consulta-capilar");

export function ConsultationSection() {
  if (!consultation) return null;

  return (
    <Section id="consulta" labelledBy="consulta-title">
      <Container className="grid gap-12 md:grid-cols-[1fr_1.1fr] md:gap-16">
        <div>
          <Eyebrow>Consulta capilar</Eyebrow>
          <h2 id="consulta-title" className="mt-4 font-serif text-3xl leading-tight text-wine text-balance md:text-4xl">
            Tudo começa com uma avaliação feita só para você.
          </h2>
          <p className="mt-6 leading-relaxed">
            Além de avaliar e tratar as alterações capilares, orientamos cada paciente sobre os cuidados em casa
            e indicamos opções de produtos personalizados para complementar os resultados do tratamento.
          </p>
          <p className="mt-6 flex items-center gap-2 text-xs font-medium uppercase tracking-[0.18em] text-gold">
            <Clock aria-hidden className="size-4" />
            {consultationDuration}
          </p>
          <OpenBookingButton procedure={consultation} size="lg" className="mt-8">
            Agendar consulta
          </OpenBookingButton>
        </div>

        <div className="rounded-[2rem] border border-sand/50 bg-blush p-7 md:p-9">
          <h3 className="font-serif text-2xl text-wine">Na consulta, você tem</h3>
          <CheckList items={consultationSteps} className="mt-6" />
        </div>
      </Container>
    </Section>
  );
}
