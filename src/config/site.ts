
export const siteConfig = {
  name: "SOS Estética",
  tagline: "Cabelo bonito é cabelo saudável",
  headline: "Terapia capilar",
  description:
    "Consultório especializado em Terapia Capilar em Boa Viagem, Recife. Tratamentos personalizados para a saúde do couro cabeludo e a recuperação da qualidade dos fios.",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:8000",
  foundedYear: 2018,
  yearsInBusiness: 8,
  address: {
    venue: "Empresarial Ibrahim Nejaim",
    street: "Av. Fernando Simões Barbosa, 874",
    district: "Boa Viagem",
    city: "Recife",
    state: "PE",
  },
  contact: {
    whatsappNumber: process.env.NEXT_PUBLIC_WHATSAPP_NUMBER ?? "5581989680158",
    instagramHandle: "sosesteticaa",
    instagramUrl: "https://www.instagram.com/sosesteticaa/",
  },
   links: {
    vipGroup: process.env.NEXT_PUBLIC_VIP_GROUP_URL || "#",
    spaDayCatalog: process.env.NEXT_PUBLIC_SPA_CATALOG_URL || "#",
    scientificArticle: process.env.NEXT_PUBLIC_ARTICLE_URL || "#",
    /** Ver as avaliações no Google */
    googleReviews:
      "https://search.google.com/local/reviews?placeid=ChIJaT8XnGcfqwcR4qeVq57fe_4",
    /** Abre direto a janela para a cliente deixar uma avaliação */
    googleWriteReview:
      "https://search.google.com/local/writereview?placeid=ChIJaT8XnGcfqwcR4qeVq57fe_4",
  },
  
} as const;

export const fullAddress = `${siteConfig.address.street} – ${siteConfig.address.venue}, ${siteConfig.address.district}, ${siteConfig.address.city} – ${siteConfig.address.state}`;
