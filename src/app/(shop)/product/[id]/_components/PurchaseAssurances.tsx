"use client";

import { MessageCircle, ShieldCheck, Truck } from "lucide-react";
import { buttonClasses } from "@/components/ui/button-styles";
import { useStoreSettings } from "@/context/StoreSettingsContext";
import { formatPrice, whatsappLink } from "@/lib/format";

export function PurchaseAssurances({ productName }: { productName: string }) {
  const settings = useStoreSettings();

  return (
    <div className="space-y-4 border-t border-border pt-5">
      <ul className="grid gap-3 text-body-sm text-foreground-muted sm:grid-cols-2">
        <li className="flex items-center gap-2">
          <Truck className="size-4 shrink-0 text-coral" aria-hidden />
          Free delivery over {formatPrice(settings.freeShippingThreshold)}
        </li>
        <li className="flex items-center gap-2">
          <ShieldCheck className="size-4 shrink-0 text-coral" aria-hidden />
          Secure checkout with Razorpay
        </li>
      </ul>
      <a
        href={whatsappLink(settings.whatsapp, `Hi! I have a question about ${productName}.`)}
        target="_blank"
        rel="noopener noreferrer"
        className={buttonClasses("ghost", "md", true)}
      >
        <MessageCircle className="size-4" aria-hidden />
        Ask us on WhatsApp
      </a>
    </div>
  );
}
