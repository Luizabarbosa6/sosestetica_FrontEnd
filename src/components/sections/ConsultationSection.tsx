import { OpenBookingButton } from "@/components/features/booking/OpenBookingButton";
import { Clock } from "@/components/ui/icons";
import { Container } from "@/components/ui/Container";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Reveal } from "@/components/ui/Reveal";
import { Section } from "@/components/ui/Section";
import { consultationDuration, consultationSteps } from "@/data/consultation";
import { procedures } from "@/data/procedures";

const consultation = procedures.find((p) => p.id === "consulta-capilar");

export function ConsultationSection() {
  if (!consultation) return null;

  return (
    <Section id="consulta" labelledBy="consulta-title">
      <Container className="grid items-start gap-12 md:grid-cols-[1fr_1.1fr] md:gap-16 lg:gap-24">
        <Reveal>
          <div className="md:sticky md:top-28">
            <Eyebrow>Consulta capilar</Eyebrow>
            <h2
              id="consulta-title"
              className="mt-4 text-balance font-serif text-3xl leading-tight text-wine md:text-5xl"
            >
              Tudo começa com uma avaliação feita só para você.
            </h2>
            <p className="mt-6 leading-relaxed md:text-lg md:leading-8">
              Além de avaliar e tratar as alterações capilares, orientamos cada paciente sobre os cuidados em
              casa e indicamos opções de produtos personalizados para complementar os resultados do
              tratamento.
            </p>

            <p className="mt-8 inline-flex items-center gap-2 rounded-full border border-gold/40 bg-blush px-4 py-2 text-xs font-medium uppercase tracking-[0.18em] text-gold">
              <Clock aria-hidden className="size-4" />
              {consultationDuration}
            </p>

            <div>
              <OpenBookingButton procedure={consultation} size="lg" className="mt-8">
                Agendar consulta
              </OpenBookingButton>
            </div>
          </div>
        </Reveal>

        <Reveal delayMs={120}>
          <div className="relative overflow-hidden rounded-[2rem] border border-sand/50 bg-blush p-7 shadow-xl shadow-wine/5 md:p-10">
            <div
              aria-hidden
              className="pointer-events-none absolute -right-16 -top-16 size-56 rounded-full bg-cream/70 blur-2xl"
            />

            <h3 className="relative font-serif text-2xl text-wine md:text-3xl">Na consulta, você tem</h3>
            <span aria-hidden className="relative mt-4 block h-px w-12 bg-gold/60" />

            <ol className="relative mt-8 space-y-6">
              <span
                aria-hidden
                className="absolute bottom-3 left-5 top-3 w-px bg-gradient-to-b from-gold/60 via-gold/30 to-transparent"
              />
              {consultationSteps.map((step, index) => (
                <li key={index} className="relative flex items-start gap-4">
                  <span
                    aria-hidden
                    className="relative z-10 grid size-10 shrink-0 place-items-center rounded-full border border-gold/50 bg-cream font-serif text-lg text-wine shadow-sm"
                  >
                    {index + 1}
                  </span>
                  <p className="pt-2 text-sm leading-relaxed md:text-base">{step}</p>
                </li>
              ))}
            </ol>
          </div>
        </Reveal>
      </Container>
    </Section>
  );
}