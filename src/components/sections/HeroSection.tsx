import Image from "next/image";
import { ButtonLink } from "@/components/ui/Button";
import { ChevronDown } from "@/components/ui/icons";
import { media } from "@/config/media";
import { siteConfig } from "@/config/site";
import { getGeneralContactUrl } from "@/services/contact";
import { HeroVideo } from "./HeroVideo";

export function HeroSection() {
  return (
    <section
      id="top"
      className="relative isolate flex min-h-lvh items-center justify-center overflow-hidden bg-wine-deep text-cream"
    >
      {/* Poster visível para quem prefere menos movimento (o vídeo fica oculto). */}
      <Image
        src={media.hero.poster}
        alt=""
        fill
        priority
        sizes="100vw"
        className="-z-30 hidden object-cover motion-reduce:block"
      />
      <HeroVideo src={media.hero.video} poster={media.hero.poster} />
      <div
        aria-hidden
        className="absolute inset-0 -z-10 bg-gradient-to-b from-wine-deep/45 via-wine/20 to-wine-deep/65"
      />

      <div className="mx-auto flex w-full max-w-3xl flex-col items-center px-6 pb-44 pt-[calc(6rem+env(safe-area-inset-top))] text-center md:pb-28 md:pt-28">
        <p className="text-[11px] font-medium uppercase tracking-[0.3em] text-sand">
          Recife · desde {siteConfig.foundedYear}
        </p>

        <div className="mt-8 flex items-center justify-center gap-5 md:gap-10">
          <span aria-hidden className="h-px w-8 bg-sand/70 md:w-16" />

          <h1 className="font-serif leading-none">
            <span className="block text-7xl md:text-8xl">SOS</span>
            <span className="mt-1 block text-6xl italic md:text-7xl">Estética</span>
          </h1>

          <span aria-hidden className="h-px w-8 bg-sand/70 md:w-16" />
        </div>

        <p className="mt-8 font-serif text-2xl italic text-cream md:text-3xl">{siteConfig.tagline}</p>
        <p className="mt-4 text-[11px] font-medium uppercase tracking-[0.3em] text-sand">
          {siteConfig.headline} · {siteConfig.address.district}
        </p>

        <ButtonLink href={getGeneralContactUrl()} variant="light" size="lg" className="mt-10">
          Agende sua consulta
        </ButtonLink>
      </div>

      {/* Indicador de rolagem: centralizado e sem quebra de linha */}
      <div className="pointer-events-none absolute inset-x-0 bottom-28 flex justify-center md:bottom-10">
        <a
          href="#sobre"
          className="pointer-events-auto flex flex-col items-center gap-1 whitespace-nowrap py-2 pl-[0.3em] text-center text-[10px] font-medium uppercase tracking-[0.3em] text-cream/80 transition-colors hover:text-white"
        >
          Conheça o consultório
          <ChevronDown aria-hidden className="size-4 motion-safe:animate-bounce" />
        </a>
      </div>
    </section>
  );
}