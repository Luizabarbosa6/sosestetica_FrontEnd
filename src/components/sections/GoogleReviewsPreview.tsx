import { getGoogleReviews } from "@/lib/googleReviews";
import { manualGoogleReviews } from "@/data/testimonials";

const MAX_REVIEWS = 3;

export async function GoogleReviewsPreview() {
    const data = await getGoogleReviews();
    if (!data) return null;

    const ratingLabel = data.rating.toFixed(1).replace(".", ",");
    const reviews = [...data.reviews, ...manualGoogleReviews].slice(0, MAX_REVIEWS);

    return (
        <div className="mt-12">
            <div
                aria-label={`Nota ${ratingLabel} de 5 no Google, com ${data.total} avaliações`}
                className="mx-auto flex max-w-md flex-col items-center rounded-[2rem] border border-sand/50 bg-cream px-8 py-6 text-center shadow-sm"
            >
                <p className="font-serif text-5xl text-wine">{ratingLabel}</p>
                <p aria-hidden className="mt-1 text-lg tracking-widest text-gold">
                    {"★".repeat(Math.round(data.rating))}
                </p>
                <p className="mt-1 text-sm text-body">
                    {data.total} {data.total === 1 ? "avaliação" : "avaliações"} no Google
                </p>
            </div>

            {reviews.length > 0 && (
                <ul className="mx-auto mt-6 grid max-w-4xl gap-6 md:grid-cols-2 lg:max-w-none lg:grid-cols-3">
                    {reviews.map((r) => (
                        <li key={r.id}>
                            <article className="flex h-full flex-col rounded-3xl bg-cream p-7 shadow-sm">
                                <p aria-label={`${r.rating} de 5 estrelas`} className="text-gold">
                                    {"★".repeat(r.rating)}
                                </p>
                                <p className="mt-3 line-clamp-6 text-sm leading-relaxed text-body">
                                    “{r.text}”
                                </p>
                                <footer className="mt-auto flex items-center gap-3 pt-5">
                                    {r.authorPhotoUrl && (
                                        // eslint-disable-next-line @next/next/no-img-element
                                        <img
                                            src={r.authorPhotoUrl}
                                            alt=""
                                            width={36}
                                            height={36}
                                            loading="lazy"
                                            referrerPolicy="no-referrer"
                                            className="size-9 rounded-full object-cover"
                                        />
                                    )}
                                    <div>
                                        <p className="font-serif text-base text-wine">
                                            {r.authorUrl ? (
                                                <a
                                                    href={r.authorUrl}
                                                    target="_blank"
                                                    rel="noopener noreferrer"
                                                    className="hover:underline"
                                                >
                                                    {r.authorName}
                                                </a>
                                            ) : (
                                                r.authorName
                                            )}
                                        </p>
                                        <p className="text-xs text-rose">
                                            {r.when ? `${r.when} · Google` : "Avaliação no Google"}
                                        </p>
                                    </div>
                                </footer>
                            </article>
                        </li>
                    ))}
                </ul>
            )}
        </div>
    );
}