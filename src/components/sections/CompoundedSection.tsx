import Image from "next/image";
import { Container } from "@/components/ui/Container";
import { Droplets, FlaskConical, Pill, Sparkles } from "@/components/ui/icons";
import { Reveal } from "@/components/ui/Reveal";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { media } from "@/config/media";
import { compoundedProducts } from "@/data/compounded";
import type { CompoundedProductId } from "@/domain/types";

const imageAlt = "Produtos manipulados personalizados do SOS Estética";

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

        <Reveal>
          <div className="mt-14 grid items-stretch gap-12 lg:grid-cols-[5fr_7fr] lg:gap-14">
            {/* Caixa da imagem */}
            <div className="relative">
              <div
                aria-hidden
                className="absolute inset-0 translate-x-3 translate-y-3 rounded-[2rem] border border-gold/40 md:translate-x-4 md:translate-y-4"
              />
              <div className="relative aspect-[4/3] overflow-hidden rounded-[2rem] bg-gradient-to-br from-blush to-sand/60 lg:aspect-auto lg:h-full lg:min-h-[32rem]">
                <Image
                  src={media.compounded}
                  alt={imageAlt}
                  fill
                  className="object-cover transition-transform duration-700 hover:scale-105"
                  sizes="(min-width: 1024px) 40vw, 90vw"
                />
                <div
                  aria-hidden
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-wine-deep/45 via-transparent to-transparent"
                />

                <span className="absolute bottom-5 left-5 inline-flex items-center gap-2 rounded-full bg-cream/95 px-4 py-2 text-xs font-medium uppercase tracking-[0.15em] text-wine shadow-lg backdrop-blur-sm">
                  <Sparkles aria-hidden className="size-3.5 text-gold" />
                  Fórmulas personalizadas
                </span>
              </div>
            </div>

            {/* Produtos */}
            <ul className="grid content-center gap-5 sm:grid-cols-2">
              {compoundedProducts.map((product, index) => {
                const Icon = icons[product.id];
                return (
                  <li
                    key={product.id}
                    className="group relative overflow-hidden rounded-[2rem] border border-sand/50 bg-blush p-6 transition duration-300 hover:-translate-y-1 hover:border-wine hover:bg-wine hover:shadow-xl hover:shadow-wine/20 md:p-7"
                  >
                    <span
                      aria-hidden
                      className="absolute right-6 top-4 font-serif text-5xl leading-none text-gold/25 transition-colors duration-300 group-hover:text-cream/20"
                    >
                      {String(index + 1).padStart(2, "0")}
                    </span>

                    <span className="relative grid size-12 place-items-center rounded-full bg-cream text-wine transition-colors duration-300 group-hover:bg-cream group-hover:text-wine">
                      <Icon aria-hidden className="size-5" />
                    </span>
                    <span
                      aria-hidden
                      className="mt-6 block h-px w-10 bg-gold/50 transition-all duration-300 group-hover:w-16 group-hover:bg-cream/50"
                    />
                    <h3 className="mt-4 font-serif text-2xl text-wine transition-colors duration-300 group-hover:text-cream">
                      {product.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed transition-colors duration-300 group-hover:text-cream/85">
                      {product.description}
                    </p>
                  </li>
                );
              })}
            </ul>
          </div>
        </Reveal>
      </Container>
    </Section>
  );
}