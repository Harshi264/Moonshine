"use client";

import { useState } from "react";
import { Plus, Tag, Trash2 } from "lucide-react";
import { PageHeader } from "@/components/admin/PageHeader";
import { Banner } from "@/components/ui/banner";
import { Button } from "@/components/ui/button";
import { ConfirmDialog } from "@/components/ui/confirm-dialog";
import { EmptyState } from "@/components/ui/empty-state";
import { useToast } from "@/context/ToastContext";
import { useQuery } from "@/hooks/useQuery";
import { adminApi } from "@/lib/api/admin";
import { plural } from "@/lib/format";
import type { Discount, DiscountMutation } from "@/types/api";
import { LoadError } from "@/components/ui/load-error";
import { TableSkeleton } from "@/components/admin/TableSkeleton";
import { DiscountFormModal } from "./_components/DiscountFormModal";
import { DiscountTable } from "./_components/DiscountTable";

type Editing = { discount: Discount | null } | null;

async function loadProductNames(ids: string[]): Promise<Record<string, string>> {
  const results = await Promise.allSettled(ids.map((id) => adminApi.products.get(id)));
  return Object.fromEntries(results.flatMap((result) => (result.status === "fulfilled" ? [[result.value.id, result.value.name]] : [])));
}

function savedMessage(result: DiscountMutation): string {
  const { discount, affectedProducts } = result;
  if (discount.kind === "coupon") return `Coupon ${discount.code} is saved.`;
  return `${discount.title} is applied to ${plural(affectedProducts, "product")}.`;
}

function deleteConsequences(discount: Discount): string[] {
  if (discount.kind === "coupon") return [`Customers can no longer use the code ${discount.code}.`, "Orders that already used it keep their discount."];
  return ["Prices on the products it covers go back to normal right away.", "Past orders keep the price they were placed at."];
}

export default function DiscountsPage() {
  const { showToast } = useToast();
  const discounts = useQuery("admin-discounts", () => adminApi.discounts.list());
  const categories = useQuery("admin-categories", () => adminApi.categories.list());
  const productIds = [...new Set((discounts.data ?? []).flatMap((d) => (d.targetType === "product" && d.targetId ? [d.targetId] : [])))].sort();
  const productNames = useQuery(productIds.length ? `discount-products:${productIds.join(",")}` : null, () => loadProductNames(productIds));
  const [editing, setEditing] = useState<Editing>(null);
  const [deleting, setDeleting] = useState<Discount | null>(null);
  const [notice, setNotice] = useState<string | null>(null);

  const targetLabel = (discount: Discount): string => {
    if (discount.targetType === "all") return "All products";
    if (discount.targetType === "category") {
      const category = categories.data?.find((c) => c.id === discount.targetId);
      return category ? `Category: ${category.name}` : "A category";
    }
    return (discount.targetId && productNames.data?.[discount.targetId]) || "A product";
  };

  const handleSaved = (result: DiscountMutation) => {
    const message = savedMessage(result);
    setEditing(null);
    setNotice(message);
    showToast(message, "success");
    discounts.reload();
  };

  const remove = async (discount: Discount) => {
    await adminApi.discounts.remove(discount.id);
    setDeleting(null);
    showToast(`${discount.title} was deleted.`, "success");
    discounts.reload();
  };

  const openNew = () => setEditing({ discount: null });

  const renderList = () => {
    if (discounts.error && !discounts.data) {
      return <LoadError title="Couldn't load discounts" message={discounts.error} onRetry={discounts.reload} />;
    }
    if (!discounts.data) return <TableSkeleton rows={4} label="Loading discounts" />;
    if (!discounts.data.length) {
      return (
        <EmptyState
          icon={<Tag className="size-5" />}
          title="No discounts yet"
          description="Run a festival sale across the shop or create a coupon code for loyal customers."
          action={
            <Button variant="secondary" onClick={openNew} leadingIcon={<Plus className="size-4" aria-hidden />}>
              New discount
            </Button>
          }
        />
      );
    }
    return <DiscountTable discounts={discounts.data} targetLabel={targetLabel} onEdit={(discount) => setEditing({ discount })} onDelete={setDeleting} />;
  };

  return (
    <>
      <PageHeader
        title="Discounts"
        description="Automatic sales and coupon codes."
        actions={
          <Button onClick={openNew} leadingIcon={<Plus className="size-4" aria-hidden />}>
            New discount
          </Button>
        }
      />
      <div className="space-y-4">
        {notice ? <Banner tone="success" title={notice} onDismiss={() => setNotice(null)} /> : null}
        {renderList()}
      </div>
      {editing ? (
        <DiscountFormModal discount={editing.discount} categories={categories.data ?? []} onClose={() => setEditing(null)} onSaved={handleSaved} />
      ) : null}
      {deleting ? (
        <ConfirmDialog
          open
          onClose={() => setDeleting(null)}
          onConfirm={() => remove(deleting)}
          tone="danger"
          icon={Trash2}
          title={`Delete ${deleting.title}?`}
          description="You can't undo this. To pause it instead, edit it and turn it off."
          consequences={deleteConsequences(deleting)}
          confirmLabel="Delete discount"
          cancelLabel="Keep discount"
        />
      ) : null}
    </>
  );
}
