import { fullAddress, siteConfig } from "@/config/site";
import { buildBookingMessage, buildGeneralMessage, buildWhatsAppUrl } from "@/lib/whatsapp";

const { whatsappNumber } = siteConfig.contact;

export function getGeneralContactUrl(): string {
  return buildWhatsAppUrl(whatsappNumber, buildGeneralMessage(siteConfig.name));
}

export function getBookingUrl(input: { clientName: string; procedureTitle: string }): string {
  const message = buildBookingMessage({ brandName: siteConfig.name, ...input });
  return buildWhatsAppUrl(whatsappNumber, message);
}

export function getGoogleMapsUrl(): string {
  return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(fullAddress)}`;
}

export function getWazeUrl(): string {
  return `https://waze.com/ul?q=${encodeURIComponent(fullAddress)}&navigate=yes`;
}
