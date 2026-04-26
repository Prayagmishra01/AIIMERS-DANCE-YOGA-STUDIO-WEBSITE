const WA_NUMBER = "918079044424";

export function buildWaUrl(message: string): string {
  const text = message.trim();
  return `https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(text)}`;
}

export function defaultWhatsAppGreeting(): string {
  return "Hi Aiimers Studio, I’d like to know more about classes and the free demo in Hathoj, Jaipur.";
}
