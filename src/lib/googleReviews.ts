/**
 * Busca a nota e as avaliações do SOS Estética no Google (Places API, versão nova).
 *
 * Roda SOMENTE no servidor. A chave fica em GOOGLE_PLACES_API_KEY (.env.local) e
 * NUNCA deve ter o prefixo NEXT_PUBLIC_, senão ela vai parar no navegador.
 * Se algo falhar (sem chave, erro do Google, sem internet), devolve null e o site
 * simplesmente não mostra a prévia.
 */

const PLACE_ID = process.env.GOOGLE_PLACE_ID ?? "ChIJaT8XnGcfqwcR4qeVq57fe_4";

/** Atualiza no máximo 1 vez por dia, o que mantém o número de chamadas bem baixo. */
const REVALIDATE_SECONDS = 60 * 60 * 24;

export type GoogleReview = {
  id: string;
  rating: number;
  text: string;
  authorName: string;
  authorUrl?: string;
  authorPhotoUrl?: string;
  when: string;
};

export type GoogleReviewsData = {
  rating: number;
  total: number;
  reviews: GoogleReview[];
};

type ApiReview = {
  name?: string;
  rating?: number;
  relativePublishTimeDescription?: string;
  text?: { text?: string };
  originalText?: { text?: string };
  authorAttribution?: { displayName?: string; uri?: string; photoUri?: string };
};

type ApiPlace = {
  rating?: number;
  userRatingCount?: number;
  reviews?: ApiReview[];
};

export async function getGoogleReviews(): Promise<GoogleReviewsData | null> {
  const apiKey = process.env.GOOGLE_PLACES_API_KEY;
  if (!apiKey) return null;

  try {
    const res = await fetch(
      `https://places.googleapis.com/v1/places/${PLACE_ID}?languageCode=pt-BR`,
      {
        headers: {
          "X-Goog-Api-Key": apiKey,
          "X-Goog-FieldMask": "rating,userRatingCount,reviews",
        },
        next: { revalidate: REVALIDATE_SECONDS },
      },
    );

    if (!res.ok) {
      console.warn(`[google-reviews] O Google respondeu com status ${res.status}.`);
      return null;
    }

    const place = (await res.json()) as ApiPlace;
    if (typeof place.rating !== "number") return null;

    const reviews = (place.reviews ?? []).flatMap((r, index): GoogleReview[] => {
      const text = (r.text?.text ?? r.originalText?.text ?? "").trim();
      if (!text || typeof r.rating !== "number") return [];

      return [
        {
          id: r.name ?? `review-${index}`,
          rating: Math.max(1, Math.min(5, Math.round(r.rating))),
          text,
          authorName: r.authorAttribution?.displayName ?? "Cliente do Google",
          authorUrl: r.authorAttribution?.uri,
          authorPhotoUrl: r.authorAttribution?.photoUri,
          when: r.relativePublishTimeDescription ?? "",
        },
      ];
    });

    return { rating: place.rating, total: place.userRatingCount ?? 0, reviews };
  } catch (error) {
    console.warn("[google-reviews] Não foi possível buscar as avaliações.", error);
    return null;
  }
}