"use client";

import Link from "next/link";
import { MessageCircle } from "lucide-react";
import { buildWaUrl, defaultWhatsAppGreeting } from "@/lib/whatsapp";

export function FloatingWhatsApp() {
  const href = buildWaUrl(defaultWhatsAppGreeting());

  return (
    <Link
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-5 right-5 z-40 flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-lg shadow-maroon-900/25 ring-2 ring-white/80 transition hover:scale-105 hover:shadow-xl focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold-500 md:bottom-8 md:right-8"
      aria-label="Chat on WhatsApp"
    >
      <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#25D366] opacity-25" />
      <MessageCircle className="relative z-10 h-7 w-7" aria-hidden />
    </Link>
  );
}
