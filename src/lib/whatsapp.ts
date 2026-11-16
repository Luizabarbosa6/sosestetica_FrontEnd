/** Funções puras para montar links e mensagens de WhatsApp. */

export function buildWhatsAppUrl(phone: string, message: string): string {
  const digits = phone.replace(/\D/g, "");
  return `https://wa.me/${digits}?text=${encodeURIComponent(message)}`;
}

interface BookingMessageInput {
  brandName: string;
  clientName: string;
  procedureTitle: string;
}

export function buildBookingMessage({
  brandName,
  clientName,
  procedureTitle,
}: BookingMessageInput): string {
  return `Olá, ${brandName}! Meu nome é ${clientName} e gostaria de agendar: ${procedureTitle}. Quais horários vocês têm disponíveis?`;
}

export function buildGeneralMessage(brandName: string): string {
  return `Olá, ${brandName}! Gostaria de agendar minha consulta capilar.`;
}
