import Image from "next/image";
import Link from "next/link";
import { Reveal } from "@/components/ui/Reveal";
import { media } from "@/config/media";
import { owners } from "@/data/owners";
import { story } from "@/data/story";

export function OurStorySection() {
    const [intro, college, firstClients, ...rest] = story.paragraphs;

    return (
        <main className="overflow-hidden bg-cream">

            {/* HERO */}
            <section
                aria-labelledby="historia-title"
                className="relative px-5 pb-20 pt-28 md:px-8 md:pb-28 md:pt-36"
            >
                <div className="mx-auto max-w-6xl">

                    {/* VOLTAR */}
                    <Link
                        href="/"
                        className="mb-10 inline-flex items-center gap-2 rounded-full border border-wine/40 px-5 py-2.5 text-sm font-medium text-wine transition hover:bg-wine hover:text-cream focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-wine md:mb-14"
                    >
                        <span aria-hidden>←</span>
                        Voltar ao início
                    </Link>

                    <Reveal>
                        <header className="mx-auto max-w-3xl text-center">
                            <p className="flex items-center justify-center gap-3 text-[10px] font-semibold uppercase tracking-[0.3em] text-gold md:text-xs">
                                <span className="h-px w-8 bg-gold/60" />
                                {story.subtitle}
                                <span className="h-px w-8 bg-gold/60" />
                            </p>

                            <h1
                                id="historia-title"
                                className="mt-6 font-serif text-5xl leading-[1.1] text-wine md:text-7xl"
                            >
                                {story.title}
                            </h1>

                            <p className="mx-auto mt-6 max-w-xl text-sm leading-7 text-body md:text-base">
                                {intro}
                            </p>
                        </header>
                    </Reveal>

                    {/* FOTO PRINCIPAL */}
                    <Reveal>
                        <div className="relative mx-auto mt-14 max-w-5xl md:mt-20">
                            <div
                                aria-hidden
                                className="absolute -bottom-4 -right-4 h-full w-full border border-gold/40 md:-bottom-5 md:-right-5"
                            />

                            <div className="relative aspect-[4/3] overflow-hidden bg-blush md:aspect-[16/8]">
                                <Image
                                    src={media.about2}
                                    alt="Gabriela e Suzana, fundadoras do SOS Estética"
                                    fill
                                    priority
                                    sizes="(min-width: 768px) 1024px, 100vw"
                                    className="object-cover object-[center_25%] transition-transform duration-700 hover:scale-[1.02] md:object-[center_35%]"
                                />
                            </div>

                            <div className="absolute -bottom-9 left-1/2 w-[85%] max-w-md -translate-x-1/2 border border-sand/70 bg-cream px-5 py-5 text-center shadow-lg md:-bottom-10">
                                <p className="font-serif text-2xl text-wine md:text-3xl">
                                    {owners.map((owner) => owner.name).join(" e ")}
                                </p>
                                <p className="mt-2 text-[10px] font-medium uppercase tracking-[0.25em] text-mauve">
                                    Sócias-fundadoras
                                </p>
                            </div>
                        </div>
                    </Reveal>

                </div>
            </section>

            {/* INDICADORES */}
            <section
                aria-label="Números do SOS Estética"
                className="bg-wine-deep px-5 py-14 md:py-20"
            >
                <div className="mx-auto grid max-w-5xl grid-cols-3 divide-x divide-cream/20">
                    {story.highlights.map((h) => (
                        <div
                            key={h.label}
                            className="px-2 text-center md:px-8"
                        >
                            <p className="font-serif text-4xl text-cream md:text-6xl">
                                {h.value}
                            </p>
                            <span className="mx-auto my-4 block h-px w-7 bg-gold/70" />
                            <p className="text-[10px] leading-relaxed text-sand md:text-sm">
                                {h.label}
                            </p>
                        </div>
                    ))}
                </div>
            </section>

            {/* TRAJETÓRIA */}
            <section className="bg-blush px-5 py-24 md:px-8 md:py-32">
                <div className="mx-auto max-w-6xl">

                    <Reveal>
                        <div className="mb-16 max-w-xl md:mb-24">
                            <p className="text-[10px] font-semibold uppercase tracking-[0.3em] text-gold md:text-xs">
                                Nossa trajetória
                            </p>
                            <h2 className="mt-5 font-serif text-4xl leading-tight text-wine md:text-6xl">
                                Uma história construída com propósito.
                            </h2>
                        </div>
                    </Reveal>

                    {/* PRIMEIRO MOMENTO */}
                    <Reveal>
                        <article className="grid items-center gap-10 md:grid-cols-2 md:gap-20">
                            <div className="relative">
                                <div className="absolute -bottom-3 -right-3 h-full w-full border border-gold/50 md:-bottom-5 md:-right-5" />

                                <div className="relative aspect-[4/3] overflow-hidden bg-cream">
                                    <Image
                                        src={media.story.beginning}
                                        alt="Gabriela e Suzana durante a graduação"
                                        fill
                                        sizes="(min-width: 768px) 500px, 100vw"
                                        className="object-cover object-top"
                                    />
                                </div>
                            </div>

                            <div className="md:py-10">
                                <p className="font-serif text-6xl text-gold/80 md:text-7xl">
                                    01
                                </p>

                                <span className="my-5 block h-px w-16 bg-gold/60" />

                                <p className="text-base leading-8 text-body md:text-lg">
                                    {college}
                                </p>
                            </div>
                        </article>
                    </Reveal>

                    {/* SEGUNDO MOMENTO */}
                    <Reveal>
                        <article className="mt-24 grid items-center gap-10 md:mt-36 md:grid-cols-2 md:gap-20">
                            <div className="order-2 md:order-1 md:py-10">
                                <p className="font-serif text-6xl text-gold/80 md:text-7xl">
                                    02
                                </p>

                                <span className="my-5 block h-px w-16 bg-gold/60" />

                                <p className="text-base leading-8 text-body md:text-lg">
                                    {firstClients}
                                </p>
                            </div>

                            <div className="relative order-1 md:order-2">
                                <div className="absolute -bottom-3 -left-3 h-full w-full border border-gold/50 md:-bottom-5 md:-left-5" />

                                <div className="relative aspect-[4/3] overflow-hidden bg-cream">
                                    <Image
                                        src={media.story.beginning2}
                                        alt="Primeiros atendimentos de Terapia Capilar do SOS Estética"
                                        fill
                                        sizes="(min-width: 768px) 550px, 100vw"
                                        className="object-cover"
                                    />
                                </div>
                            </div>
                        </article>
                    </Reveal>

                    {/* CONTINUIDADE */}
                    {rest.length > 0 && (
                        <Reveal>
                            <div className="relative mx-auto mt-28 max-w-3xl border-l border-gold/60 py-3 pl-7 md:mt-36 md:pl-12">
                                <p className="mb-8 text-[10px] font-semibold uppercase tracking-[0.3em] text-gold md:text-xs">
                                    Nossa evolução
                                </p>

                                <div className="space-y-8">
                                    {rest.map((paragraph, index) => (
                                        <p
                                            key={index}
                                            className="text-base leading-8 text-body md:text-lg md:leading-9"
                                        >
                                            {paragraph}
                                        </p>
                                    ))}
                                </div>
                            </div>
                        </Reveal>
                    )}

                </div>
            </section>

            {/* MISSÃO */}
            <section className="bg-cream px-5 py-24 md:px-8 md:py-32">
                <div className="mx-auto max-w-5xl">

                    <Reveal>
                        <div className="relative overflow-hidden bg-wine-deep px-7 py-16 text-center md:px-20 md:py-24">

                            <span
                                aria-hidden
                                className="absolute -right-5 -top-20 font-serif text-[16rem] leading-none text-cream/[0.04]"
                            >
                                ✦
                            </span>

                            <p className="relative text-[10px] font-semibold uppercase tracking-[0.3em] text-gold md:text-xs">
                                O que nos move
                            </p>

                            <span className="mx-auto my-8 block h-px w-12 bg-gold/70" />

                            <blockquote className="relative mx-auto max-w-3xl">
                                <p className="font-serif text-2xl italic leading-relaxed text-cream md:text-4xl">
                                    {story.mission}
                                </p>
                            </blockquote>

                            <span className="mx-auto mt-10 block h-px w-12 bg-gold/70" />

                            <p className="mt-6 text-[10px] uppercase tracking-[0.25em] text-sand">
                                SOS Estética
                            </p>
                        </div>
                    </Reveal>

                    {/* CTA */}
                    <Reveal>
                        <div className="mt-16 text-center">
                            <p className="font-serif text-3xl text-wine md:text-4xl">
                                Quer conhecer nosso trabalho?
                            </p>

                            <p className="mx-auto mt-4 max-w-md text-sm leading-7 text-body">
                                Conheça nossos cuidados e descubra como podemos ajudar você.
                            </p>

                            <Link
                                href="/"
                                className="mt-8 inline-flex items-center justify-center rounded-full bg-wine px-9 py-3.5 text-sm font-medium text-cream transition hover:bg-wine-deep focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-wine"
                            >
                                Conhecer o SOS Estética
                            </Link>
                        </div>
                    </Reveal>

                </div>
            </section>

        </main>
    );
}