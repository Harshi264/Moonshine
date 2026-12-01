"use client";

import { useState } from "react";
import { Trash2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { ConfirmDialog } from "@/components/ui/confirm-dialog";
import { useToast } from "@/context/ToastContext";
import { adminApi } from "@/lib/api/admin";
import type { AdminOrder, OrderStatus } from "@/types/api";

const OPEN_STATUSES = new Set<OrderStatus>(["New", "Contacted", "Confirmed", "Preparing", "Ready"]);

interface DeleteOrderButtonProps {
  order: AdminOrder;
  onDeleted: () => void;
}

export function DeleteOrderButton({ order, onDeleted }: DeleteOrderButtonProps) {
  const { showToast } = useToast();
  const [confirming, setConfirming] = useState(false);
  const releasesStock = !order.stockReleased && OPEN_STATUSES.has(order.status);

  return (
    <>
      <Button variant="danger-ghost" size="sm" leadingIcon={<Trash2 className="size-4" aria-hidden />} onClick={() => setConfirming(true)}>
        Delete order
      </Button>
      <ConfirmDialog
        open={confirming}
        onClose={() => setConfirming(false)}
        onConfirm={async () => {
          await adminApi.orders.remove(order.id);
          setConfirming(false);
          showToast(`Order ${order.id} deleted.`, "success");
          onDeleted();
        }}
        tone="danger"
        icon={Trash2}
        title={`Delete order ${order.id}?`}
        description="The order is removed for good. This can't be undone."
        consequences={[
          "Its items, payments and status timeline are deleted with it.",
          "The customer can no longer track it.",
          ...(releasesStock ? ["Reserved stock goes back to inventory."] : []),
        ]}
        confirmLabel="Delete order"
        cancelLabel="Keep order"
      />
    </>
  );
}
