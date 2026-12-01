"use client";

import { MapPin, Pencil, Star, Trash2 } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import type { Address } from "@/types/api";

interface AddressCardProps {
  address: Address;
  settingDefault: boolean;
  onEdit: () => void;
  onMakeDefault: () => void;
  onDelete: () => void;
}

export function AddressCard({ address, settingDefault, onEdit, onMakeDefault, onDelete }: AddressCardProps) {
  return (
    <li className="space-y-3 rounded-lg border border-border p-4">
      <div className="flex items-start gap-3">
        <MapPin className="mt-0.5 size-4 shrink-0 text-foreground-muted" aria-hidden />
        <div className="min-w-0 flex-1 space-y-1">
          <div className="flex flex-wrap items-center gap-2">
            <p className="text-body font-medium text-foreground">{address.label || "Address"}</p>
            {address.isDefault ? <Badge variant="success">Default</Badge> : null}
          </div>
          <p className="break-words text-body-sm text-foreground-muted">
            {address.line}, {address.city}, {address.state} {address.pincode}
          </p>
        </div>
      </div>
      <div className="flex flex-wrap gap-1">
        <Button variant="ghost" size="sm" leadingIcon={<Pencil className="size-3.5" aria-hidden />} onClick={onEdit}>
          Edit
        </Button>
        {!address.isDefault ? (
          <Button variant="ghost" size="sm" leadingIcon={<Star className="size-3.5" aria-hidden />} loading={settingDefault} onClick={onMakeDefault}>
            Make default
          </Button>
        ) : null}
        <Button variant="danger-ghost" size="sm" leadingIcon={<Trash2 className="size-3.5" aria-hidden />} onClick={onDelete}>
          Delete
        </Button>
      </div>
    </li>
  );
}
