import type { Metadata, Viewport } from "next";
import { Playfair_Display, Poppins } from "next/font/google";
import { siteConfig } from "@/config/site";
import "./globals.css";

const playfair = Playfair_Display({
  subsets: ["latin"],
  style: ["normal", "italic"],
  variable: "--font-playfair",
  display: "swap",
});

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  variable: "--font-poppins",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  applicationName: siteConfig.name,
  title: {
    default: `${siteConfig.name} | Terapia capilar em Recife`,
    template: `%s | ${siteConfig.name}`,
  },
  description: siteConfig.description,
  // Impede o iPhone de transformar números do texto (endereço, CEP, etc.) em links de telefone
  formatDetection: {
    telephone: false,
    address: false,
    email: false,
  },
  // Comportamento ao adicionar à tela inicial do iPhone
  appleWebApp: {
    capable: true,
    title: siteConfig.name,
    statusBarStyle: "default",
  },
  openGraph: {
    type: "website",
    locale: "pt_BR",
    siteName: siteConfig.name,
    title: `${siteConfig.name} | Terapia capilar em Recife`,
    description: siteConfig.description,
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#8a2f4a",
  // O site ocupa a tela toda, inclusive atrás da barra de status e do notch
  viewportFit: "cover",
  // Quando o teclado abre (campos do agendamento), a página encolhe em vez de ficar escondida atrás dele
  interactiveWidget: "resizes-content",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-BR" className={`${playfair.variable} ${poppins.variable}`}>
      <body className="min-h-svh overflow-x-clip">{children}</body>
    </html>
  );
}