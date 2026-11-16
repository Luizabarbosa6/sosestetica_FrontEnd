import { WhatsAppIcon } from "@/components/ui/icons";
import { getGeneralContactUrl } from "@/services/contact";

export function WhatsAppFab() {
  return (
    <a
      href={getGeneralContactUrl()}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Conversar no WhatsApp"
      className="fixed bottom-5 right-5 z-30 grid size-14 place-items-center rounded-full bg-wine text-cream shadow-xl shadow-wine/30 transition-transform duration-200 hover:scale-105 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-wine"
    >
      <WhatsAppIcon aria-hidden className="size-6" />
    </a>
  );
}
