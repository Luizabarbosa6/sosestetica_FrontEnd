import { ArrowUpRight, FileText } from "@/components/ui/icons";
import { siteConfig } from "@/config/site";

export function ScienceSection() {
  return (
    <section
      id="artigo"
      aria-labelledby="artigo-title"
      className="relative bg-wine-deep px-4 py-20 md:py-28"
    >
      <div aria-hidden className="absolute inset-x-0 top-0 h-px bg-gold/40" />

      <div className="mx-auto flex max-w-3xl flex-col items-center text-center">
        <span className="mb-6 grid size-14 place-items-center rounded-full bg-cream/10 text-gold ring-1 ring-gold/40">
          <FileText aria-hidden className="size-6" />
        </span>

        <p className="flex items-center justify-center gap-3 text-xs font-medium uppercase tracking-[0.25em] text-sand">
          <span aria-hidden className="h-px w-8 bg-gold/50" />
          Credibilidade científica
          <span aria-hidden className="h-px w-8 bg-gold/50" />
        </p>

        <h2
          id="artigo-title"
          className="mt-5 text-balance font-serif text-3xl leading-tight text-cream md:text-5xl"
        >
          Nosso artigo científico publicado
        </h2>

        <p className="mt-6 max-w-2xl leading-relaxed text-cream/85 md:text-lg md:leading-relaxed">
          Além do atendimento no consultório, o SOS Estética também pesquisa. Nosso artigo sobre
          terapia capilar foi publicado e traz o mesmo olhar clínico que chega até a sua avaliação.
        </p>

        <a
          href={siteConfig.links.scientificArticle}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-8 inline-flex items-center gap-2 rounded-full bg-cream px-7 py-3 text-sm font-medium text-wine transition hover:bg-blush focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cream"
        >
          Ler o artigo publicado
          <ArrowUpRight aria-hidden className="size-4" />
        </a>
      </div>
    </section>
  );
}