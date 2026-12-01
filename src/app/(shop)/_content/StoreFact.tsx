"use client";

import { useStoreSettings } from "@/context/StoreSettingsContext";
import { cn } from "@/lib/cn";
import { formatStoreFact, isExternalFact, storeFactHref, type LinkableStoreFact, type StoreFactName } from "./store-facts";
import { textLinkClasses } from "./TextLink";

export function StoreFact({ name, className }: { name: StoreFactName; className?: string }) {
  const settings = useStoreSettings();
  return <span className={className}>{formatStoreFact(settings, name)}</span>;
}

interface StoreFactLinkProps {
  name: LinkableStoreFact;
  whatsappMessage?: string;
  className?: string;
}

export function StoreFactLink({ name, whatsappMessage, className }: StoreFactLinkProps) {
  const settings = useStoreSettings();
  const external = isExternalFact(name);
  return (
    <a
      href={storeFactHref(settings, name, whatsappMessage)}
      className={cn(textLinkClasses, "break-words", className)}
      target={external ? "_blank" : undefined}
      rel={external ? "noopener noreferrer" : undefined}
    >
      {formatStoreFact(settings, name)}
    </a>
  );
}
