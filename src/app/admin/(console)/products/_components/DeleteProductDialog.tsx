"use client";

import { Trash2 } from "lucide-react";
import { ConfirmDialog } from "@/components/ui/confirm-dialog";
import { useToast } from "@/context/ToastContext";
import { adminApi } from "@/lib/api/admin";
import type { AdminProduct } from "@/types/api";

interface DeleteProductDialogProps {
  product: AdminProduct;
  onClose: () => void;
  onDeleted: () => void;
}

export function DeleteProductDialog({ product, onClose, onDeleted }: DeleteProductDialogProps) {
  const { showToast } = useToast();

  const remove = async () => {
    await adminApi.products.remove(product.id);
    showToast(`${product.name} was deleted.`, "success");
    onDeleted();
  };

  return (
    <ConfirmDialog
      open
      onClose={onClose}
      onConfirm={remove}
      tone="danger"
      icon={Trash2}
      title={`Delete ${product.name}?`}
      description="It's removed from the shop and from this list. You can't undo this."
      consequences={["Past orders keep their own copy of the product's name, price and image.", "Discounts aimed only at this product stop applying."]}
      confirmLabel="Delete product"
      cancelLabel="Keep product"
    />
  );
}
