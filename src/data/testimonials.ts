import { siteConfig } from "@/config/site";
import type { GoogleReview } from "@/lib/googleReviews";

export type Testimonial = {
  id: string;
  name: string;
  text: string;
  source: "google" | "whatsapp" | "instagram";
  rating?: number; // 1 a 5, para avaliações do Google
};

export const testimonials: Testimonial[] = [];

export const manualGoogleReviews: GoogleReview[] = [
  {
    id: "manual-1",
    rating: 5,
    text: "Sou cliente da SOS estética há mais de um ano quando precisei de realizar tratamento pra queda de cabelo e nunca mais as deixei. Elas oferecem um serviço personalizado e super eficiente, meus resultados foram incríveis!! Eu recomendo pra todo mundo",
    authorName: "Karina Albuquerque",
    when: "",
  },
  {
    id: "manual-2",
    rating: 5,
    text: "Com os fios coloridos e completamente fragilizados, apresentando porosidade e ressecamento, descobri a SOS através do Instagram. A primeira visita me conquistou, e desde então, há dois anos, minha mãe e eu nos tornamos clientes assíduas e fiéis! O atendimento impecável e o profissionalismo das meninas me proporcionam uma sensação de renovação a cada sessão. A terapia capilar foi a verdadeira salvação para o meu cabelo!",
    authorName: "Regina Lima",
    when: "",
  },
];

// Prints de conversas / fotos de clientes
export const testimonialImages: { src: string; alt: string }[] = [
  { src: "/images/testimonials/print-1.jpg", alt: "Feedback de cliente" },
   { src: "/images/testimonials/depoimento-comentario.jpg", alt: "Comentário de cliente no Instagram elogiando o espaço e o atendimento" },
  { src: "/images/testimonials/depoimento-whatsapp.jpg", alt: "Mensagem de cliente no WhatsApp contando que o cabelo ficou mais cheio e cresceu" },
 
];

export const googleReviewsUrl = siteConfig.links.googleReviews;
export const googleWriteReviewUrl = siteConfig.links.googleWriteReview;// link do perfil no Google