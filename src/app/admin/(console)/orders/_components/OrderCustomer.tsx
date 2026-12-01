import { AtSign, Mail, MessageCircle, Phone } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { buttonClasses } from "@/components/ui/button-styles";
import { whatsappLink } from "@/lib/format";
import type { AdminOrder } from "@/types/api";
import { DetailSection } from "./DetailSection";

function instagramUrl(username: string): string {
  return `https://instagram.com/${username.replace(/^@/, "").trim()}`;
}

function ContactLinks({ order }: { order: AdminOrder }) {
  const greeting = `Hi ${order.customerName}, this is The Little Cozy Moonshine about your order ${order.id}.`;
  const linkClass = buttonClasses("secondary", "sm");

  return (
    <div className="flex flex-wrap gap-2">
      <a href={`tel:${order.phone}`} className={linkClass}>
        <Phone className="size-4" aria-hidden />
        Call
      </a>
      <a href={whatsappLink(order.phone, greeting)} target="_blank" rel="noopener noreferrer" className={linkClass}>
        <MessageCircle className="size-4" aria-hidden />
        WhatsApp
      </a>
      <a href={`mailto:${order.email}?subject=${encodeURIComponent(`Your order ${order.id}`)}`} className={linkClass}>
        <Mail className="size-4" aria-hidden />
        Email
      </a>
      {order.instagramUsername ? (
        <a href={instagramUrl(order.instagramUsername)} target="_blank" rel="noopener noreferrer" className={linkClass}>
          <AtSign className="size-4" aria-hidden />
          Instagram
        </a>
      ) : null}
    </div>
  );
}

function NoteBox({ label, text }: { label: string; text: string }) {
  return (
    <div className="rounded-md bg-surface-subtle p-3">
      <p className="text-caption text-foreground-muted">{label}</p>
      <p className="whitespace-pre-wrap text-body text-foreground">{text}</p>
    </div>
  );
}

export function OrderCustomer({ order }: { order: AdminOrder }) {
  return (
    <DetailSection title="Customer and delivery">
      <div className="grid gap-4 sm:grid-cols-2">
        <div className="space-y-1 text-body">
          <p className="font-medium text-foreground">{order.customerName}</p>
          <p className="text-foreground-muted">{order.phone}</p>
          <p className="break-all text-foreground-muted">{order.email}</p>
          {order.instagramUsername ? <p className="text-foreground-muted">@{order.instagramUsername.replace(/^@/, "")}</p> : null}
          <p className="pt-1">
            <Badge variant="info">Prefers {order.preferredContact}</Badge>
          </p>
        </div>
        <address className="space-y-1 text-body not-italic text-foreground">
          <p className="text-caption text-foreground-muted">Deliver to</p>
          <p className="whitespace-pre-wrap">{order.deliveryAddress}</p>
          <p>
            {order.city}, {order.state} {order.pincode}
          </p>
        </address>
      </div>
      <ContactLinks order={order} />
      {order.customerNotes ? <NoteBox label="Customer note" text={order.customerNotes} /> : null}
      {order.giftMessage ? <NoteBox label="Gift message" text={order.giftMessage} /> : null}
    </DetailSection>
  );
}
