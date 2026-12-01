"use client";

import { useStoreSettings } from "@/context/StoreSettingsContext";
import { StoreFactLink } from "./StoreFact";

export function StudioContactDetails({ addressLabel = "Studio address" }: { addressLabel?: string }) {
  const settings = useStoreSettings();
  const rows = [
    { label: "Business name", value: settings.businessName },
    { label: "Email", value: <StoreFactLink name="email" /> },
    { label: "Phone and WhatsApp", value: <StoreFactLink name="phone" /> },
    { label: addressLabel, value: settings.address },
  ];

  return (
    <dl className="divide-y divide-border rounded-md border border-border bg-surface-tint text-body">
      {rows.map((row) => (
        <div key={row.label} className="grid gap-1 px-4 py-3 sm:grid-cols-[11rem_1fr] sm:gap-4">
          <dt className="text-body-sm font-medium text-foreground-muted">{row.label}</dt>
          <dd className="text-foreground">{row.value}</dd>
        </div>
      ))}
    </dl>
  );
}
