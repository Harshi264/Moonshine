"use client";

import { Check, MapPin } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { cn } from "@/lib/cn";
import type { Address } from "@/types/api";

interface SavedAddressPickerProps {
  addresses: Address[] | undefined;
  loading: boolean;
  error: string | null;
  onRetry: () => void;
  selectedId: string | null;
  onSelect: (address: Address) => void;
}

export function SavedAddressPicker({ addresses, loading, error, onRetry, selectedId, onSelect }: SavedAddressPickerProps) {
  if (loading && !addresses) {
    return (
      <div className="grid gap-3 sm:grid-cols-2" aria-label="Loading saved addresses">
        <Skeleton className="h-20" />
        <Skeleton className="h-20" />
      </div>
    );
  }

  if (error && !addresses) {
    return (
      <p className="flex flex-wrap items-center gap-2 text-body-sm text-foreground-muted">
        We couldn&apos;t load your saved addresses.
        <Button variant="ghost" size="sm" onClick={onRetry}>
          Try again
        </Button>
      </p>
    );
  }

  if (!addresses?.length) return null;

  return (
    <fieldset className="space-y-2">
      <legend className="mb-2 text-[13px] font-medium text-foreground">Saved addresses</legend>
      <div className="grid gap-3 sm:grid-cols-2">
        {addresses.map((address) => {
          const selected = address.id === selectedId;
          return (
            <button
              key={address.id}
              type="button"
              aria-pressed={selected}
              onClick={() => onSelect(address)}
              className={cn(
                "spotlight flex items-start gap-3 rounded-lg border p-3 text-left transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-coral",
                selected ? "border-coral bg-coral-soft" : "border-border bg-surface hover:border-border-strong",
              )}
            >
              <span
                className={cn(
                  "mt-0.5 flex size-5 shrink-0 items-center justify-center rounded-full",
                  selected ? "bg-coral text-white" : "bg-surface-subtle text-foreground-muted",
                )}
              >
                {selected ? <Check className="size-3" aria-hidden /> : <MapPin className="size-3" aria-hidden />}
              </span>
              <span className="min-w-0 flex-1 space-y-0.5">
                <span className="flex items-center gap-2">
                  <span className="truncate text-body-sm font-medium text-foreground">{address.label || "Address"}</span>
                  {address.isDefault ? <Badge variant="success">Default</Badge> : null}
                </span>
                <span className="line-clamp-2 block text-caption font-normal text-foreground-muted">
                  {address.line}, {address.city}, {address.state} {address.pincode}
                </span>
              </span>
            </button>
          );
        })}
      </div>
    </fieldset>
  );
}
