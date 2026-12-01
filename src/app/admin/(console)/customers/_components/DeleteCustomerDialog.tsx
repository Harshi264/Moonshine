"use client";

import { Trash2 } from "lucide-react";
import { ConfirmDialog } from "@/components/ui/confirm-dialog";
import { useToast } from "@/context/ToastContext";
import { adminApi } from "@/lib/api/admin";
import { plural } from "@/lib/format";
import type { AdminCustomer } from "@/types/api";

interface DeleteCustomerDialogProps {
  customer: AdminCustomer;
  onClose: () => void;
  onDeleted: () => void;
}

export function DeleteCustomerDialog({ customer, onClose, onDeleted }: DeleteCustomerDialogProps) {
  const { showToast } = useToast();

  return (
    <ConfirmDialog
      open
      onClose={onClose}
      onConfirm={async () => {
        await adminApi.customers.remove(customer.id);
        showToast(`${customer.name} was deleted.`, "success");
        onDeleted();
      }}
      tone="danger"
      icon={Trash2}
      title={`Delete ${customer.name}?`}
      description="Their account is removed for good. This can't be undone."
      consequences={[
        "Their saved addresses and sign-in are removed.",
        customer.orderCount > 0
          ? `Their ${plural(customer.orderCount, "order")} stay in Orders with the contact details from checkout.`
          : "Orders are never deleted with a customer.",
      ]}
      confirmLabel="Delete customer"
      cancelLabel="Keep customer"
    />
  );
}
