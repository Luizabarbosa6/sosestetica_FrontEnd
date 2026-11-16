/**
 * Configuração central do site: marca, contato e links externos.
 * Valores sensíveis a ambiente vêm de variáveis NEXT_PUBLIC_* (veja .env.example).
 */
const env = process.env;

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
  },
} as const;

export const fullAddress = `${siteConfig.address.street} – ${siteConfig.address.venue}, ${siteConfig.address.district}, ${siteConfig.address.city} – ${siteConfig.address.state}`;
