"use client";

import { useState } from "react";
import { MapPin, Plus, Trash2 } from "lucide-react";
import { Banner } from "@/components/ui/banner";
import { Button } from "@/components/ui/button";
import { SectionCard } from "@/components/ui/card";
import { ConfirmDialog } from "@/components/ui/confirm-dialog";
import { EmptyState } from "@/components/ui/empty-state";
import { Skeleton } from "@/components/ui/skeleton";
import { useToast } from "@/context/ToastContext";
import { useQuery } from "@/hooks/useQuery";
import { accountApi } from "@/lib/api/account";
import { errorMessage } from "@/lib/api/errors";
import type { Address } from "@/types/api";
import { AddressCard } from "./AddressCard";
import { AddressFormModal } from "./AddressFormModal";

type Editing = { kind: "new" } | { kind: "edit"; address: Address } | null;

export function AddressBook() {
  const { showToast } = useToast();
  const addresses = useQuery("account-addresses", accountApi.addresses);
  const [editing, setEditing] = useState<Editing>(null);
  const [deleting, setDeleting] = useState<Address | null>(null);
  const [defaultingId, setDefaultingId] = useState<string | null>(null);
  const list = addresses.data;

  const makeDefault = async (address: Address) => {
    setDefaultingId(address.id);
    try {
      await accountApi.updateAddress(address.id, { isDefault: true });
      showToast(`${address.label || "Address"} is now your default.`, "success");
      addresses.reload();
    } catch (error) {
      showToast(errorMessage(error), "error");
    } finally {
      setDefaultingId(null);
    }
  };

  const confirmDelete = async () => {
    if (!deleting) return;
    await accountApi.deleteAddress(deleting.id);
    setDeleting(null);
    showToast("Address deleted.", "success");
    addresses.reload();
  };

  return (
    <SectionCard
      title="Saved addresses"
      description="Pick one in a tap at checkout."
      actions={
        <Button variant="secondary" size="sm" leadingIcon={<Plus className="size-4" aria-hidden />} onClick={() => setEditing({ kind: "new" })}>
          Add
        </Button>
      }
    >
      {addresses.loading && !list ? (
        <div className="space-y-3" aria-label="Loading addresses">
          <Skeleton className="h-24 w-full" />
          <Skeleton className="h-24 w-full" />
        </div>
      ) : null}

      {addresses.error && !list ? (
        <Banner tone="danger" title="We couldn't load your addresses" description={addresses.error}>
          <Button variant="secondary" size="sm" onClick={addresses.reload}>
            Try again
          </Button>
        </Banner>
      ) : null}

      {list && !list.length ? (
        <EmptyState icon={<MapPin className="size-5" />} title="No saved addresses yet" description="Add one now and checkout fills it in for you." className="py-6" />
      ) : null}

      {list?.length ? (
        <ul className="space-y-3">
          {list.map((address) => (
            <AddressCard
              key={address.id}
              address={address}
              settingDefault={defaultingId === address.id}
              onEdit={() => setEditing({ kind: "edit", address })}
              onMakeDefault={() => void makeDefault(address)}
              onDelete={() => setDeleting(address)}
            />
          ))}
        </ul>
      ) : null}

      {editing ? (
        <AddressFormModal
          address={editing.kind === "edit" ? editing.address : null}
          isFirstAddress={!list?.length}
          onClose={() => setEditing(null)}
          onSaved={() => {
            showToast(editing.kind === "edit" ? "Address updated." : "Address saved.", "success");
            setEditing(null);
            addresses.reload();
          }}
        />
      ) : null}

      <ConfirmDialog
        open={deleting !== null}
        onClose={() => setDeleting(null)}
        onConfirm={confirmDelete}
        tone="danger"
        icon={Trash2}
        title="Delete this address?"
        description={deleting ? `${deleting.line}, ${deleting.city} ${deleting.pincode}` : undefined}
        consequences={["It will no longer appear at checkout.", "Orders already placed keep their delivery address."]}
        confirmLabel="Delete address"
        cancelLabel="Keep address"
      />
    </SectionCard>
  );
}
