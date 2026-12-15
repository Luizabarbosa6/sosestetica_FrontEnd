import { BookingProvider } from "@/components/features/booking/BookingProvider";
import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
import { WhatsAppFab } from "@/components/layout/WhatsAppFab";
import { AboutSection } from "@/components/sections/AboutSection";
import { CompoundedSection } from "@/components/sections/CompoundedSection";
import { ConditionsSection } from "@/components/sections/ConditionsSection";
import { ConsultationSection } from "@/components/sections/ConsultationSection";
import { CourtesiesSection } from "@/components/sections/CourtesiesSection";
import { HeroSection } from "@/components/sections/HeroSection";
import { LocationSection } from "@/components/sections/LocationSection";
import { ProceduresSection } from "@/components/sections/ProceduresSection";
import { ResultsSection } from "@/components/sections/ResultsSection";
import { ScienceSection } from "@/components/sections/ScienceSection";
import { SpaDaySection } from "@/components/sections/SpaDaySection";
import { VipGroupSection } from "@/components/sections/VipGroupSection";
import { TestimonialsSection } from "@/components/sections/TestimonialsSection";

export default function HomePage() {
  return (
    <BookingProvider>
      <Header />
      <main>
        <HeroSection />
        <AboutSection />
        <ConditionsSection />
        <ConsultationSection />
        <ProceduresSection />
        <CompoundedSection />
        <CourtesiesSection />
        <SpaDaySection />
        <ResultsSection />
        <TestimonialsSection />
        <ScienceSection />
        <LocationSection />
        <VipGroupSection />
      </main>
      <Footer />
      <WhatsAppFab />
    </BookingProvider>
  );
}
