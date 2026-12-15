import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "SOS Estética",
    short_name: "SOS Estética",
    description:
      "Consultório de terapia capilar em Boa Viagem, Recife. Tratamentos personalizados para a saúde do couro cabeludo.",
    start_url: "/",
    scope: "/",
    display: "standalone",
    background_color: "#f5f0eb",
    theme_color: "#8a2f4a",
    lang: "pt-BR",
    icons: [
      { src: "/icons/icon-192.png", sizes: "192x192", type: "image/png", purpose: "any" },
      { src: "/icons/icon-512.png", sizes: "512x512", type: "image/png", purpose: "any" },
      { src: "/icons/maskable-512.png", sizes: "512x512", type: "image/png", purpose: "maskable" },
    ],
  };
}