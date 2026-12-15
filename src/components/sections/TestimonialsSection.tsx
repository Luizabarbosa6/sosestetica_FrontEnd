import Image from "next/image";

import {
    testimonials,
    testimonialImages,
    googleReviewsUrl,
    googleWriteReviewUrl,
} from "@/data/testimonials";
import { GoogleReviewsPreview } from "./GoogleReviewsPreview";

export function TestimonialsSection() {
    return (
        <section
            id="depoimentos"
            aria-labelledby="depoimentos-title"
            className="bg-blush px-4 py-20 md:py-28"
        >
            <div className="mx-auto max-w-6xl">
                <header className="text-center">
                    <p className="flex items-center justify-center gap-3 text-xs font-medium uppercase tracking-[0.25em] text-gold">
                        <span aria-hidden className="h-px w-8 bg-gold/50" />
                        Depoimentos
                        <span aria-hidden className="h-px w-8 bg-gold/50" />
                    </p>
                    <h2
                        id="depoimentos-title"
                        className="mt-5 text-balance font-serif text-3xl leading-tight text-wine md:text-5xl"
                    >
                        O que nossas clientes dizem
                    </h2>
                </header>

                <GoogleReviewsPreview />

                {testimonials.length > 0 && (
                    <div className="mt-12 grid gap-6 md:grid-cols-3">
                        {testimonials.map((t) => (
                            <article key={t.id} className="rounded-3xl bg-cream p-7 shadow-sm">
                                {t.rating && (
                                    <p aria-label={`${t.rating} de 5 estrelas`} className="text-gold">
                                        {"★".repeat(t.rating)}
                                    </p>
                                )}
                                <p className="mt-3 text-sm leading-relaxed text-body">“{t.text}”</p>
                                <p className="mt-5 font-serif text-lg text-wine">{t.name}</p>
                                <p className="text-xs text-rose">
                                    {t.source === "google" ? "Avaliação no Google" : "Feedback de cliente"}
                                </p>
                            </article>
                        ))}
                    </div>
                )}

                {testimonialImages.length > 0 && (
                    <>
                        <h3
                            id="feedbacks-title"
                            className="mt-16 text-balance text-center font-serif text-2xl text-wine md:text-3xl"
                        >
                            Feedbacks recebidos
                        </h3>
                        <p className="mx-auto mt-3 max-w-xl text-center text-sm text-body">
                            Mensagens e comentários que nossas clientes enviaram pelo WhatsApp e pelo Instagram.
                        </p>

                        {/* Prints de depoimentos: cada imagem fica numa moldura padrão, em colunas */}
                        <ul
                            aria-labelledby="feedbacks-title"
                            className="mt-8 sm:columns-2 sm:gap-6 lg:columns-3"
                        >
                            {testimonialImages.map((img) => (
                                <li key={img.src} className="mb-6 break-inside-avoid">
                                    <figure className="rounded-[2rem] border border-sand/50 bg-cream p-3 shadow-sm">
                                        <div className="overflow-hidden rounded-[1.25rem]">
                                            <Image
                                                src={img.src}
                                                alt={img.alt}
                                                width={800}
                                                height={600}
                                                className="h-auto w-full"
                                                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                                            />
                                        </div>
                                    </figure>
                                </li>
                            ))}
                        </ul>
                    </>
                )}

                <div className="mt-10 flex flex-col items-center justify-center gap-3 sm:flex-row">
                    <a
                        href={googleReviewsUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex rounded-full bg-wine px-7 py-3 text-sm font-medium text-cream transition hover:bg-wine-deep"
                    >
                        Ver avaliações no Google
                    </a>
                    <a
                        href={googleWriteReviewUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex rounded-full border border-wine px-7 py-3 text-sm font-medium text-wine transition hover:bg-wine hover:text-cream"
                    >
                        Avaliar o SOS Estética
                    </a>
                </div>
            </div>
        </section>
    );
}