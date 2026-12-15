import type { Metadata } from "next";
import { BookingProvider } from "@/components/features/booking/BookingProvider";
import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
import { WhatsAppFab } from "@/components/layout/WhatsAppFab";
import { OurStorySection } from "@/components/sections/OurStorySection";

export const metadata: Metadata = {
  title: "Nossa história",
  description:
    "Conheça Gabriela e Suzana, as fundadoras do SOS Estética e especialistas em Terapia Capilar.",
};

export default function NossaHistoriaPage() {
  return (
    <BookingProvider>
      <Header />
      <main>
        <OurStorySection />
      </main>
      <Footer />
      <WhatsAppFab />
    </BookingProvider>
  );
}