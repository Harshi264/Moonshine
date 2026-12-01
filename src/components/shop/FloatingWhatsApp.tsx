"use client";

import { MessageCircle } from "lucide-react";
import { useStoreSettings } from "@/context/StoreSettingsContext";
import { whatsappLink } from "@/lib/format";

export function FloatingWhatsApp() {
  const settings = useStoreSettings();
  return (
    <a
      href={whatsappLink(settings.whatsapp, "Hi! I have a question about your handmade products.")}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with us on WhatsApp"
      className="fixed bottom-5 right-5 z-30 flex size-14 items-center justify-center rounded-full bg-mint text-white shadow-glow-mint transition-transform hover:scale-105 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-mint focus-visible:ring-offset-2"
    >
      <MessageCircle className="size-6" aria-hidden />
    </a>
  );
}
