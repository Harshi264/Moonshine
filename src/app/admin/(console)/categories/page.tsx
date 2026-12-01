"use client";

import { useState } from "react";
import { FolderTree, Plus, Trash2 } from "lucide-react";
import { PageHeader } from "@/components/admin/PageHeader";
import { Button } from "@/components/ui/button";
import { ConfirmDialog } from "@/components/ui/confirm-dialog";
import { EmptyState } from "@/components/ui/empty-state";
import { useToast } from "@/context/ToastContext";
import { useQuery } from "@/hooks/useQuery";
import { adminApi } from "@/lib/api/admin";
import { plural } from "@/lib/format";
import type { Category } from "@/types/api";
import { LoadError } from "@/components/ui/load-error";
import { TableSkeleton } from "@/components/admin/TableSkeleton";
import { CategoryFormModal } from "./_components/CategoryFormModal";
import { CategoryTable } from "./_components/CategoryTable";

type Editing = { category: Category | null } | null;

function deleteConsequences(category: Category): string[] {
  const count = category.productCount ?? 0;
  if (count > 0) return [`It still has ${plural(count, "product")}. Move them to another category first, or the store will refuse.`];
  return ["It disappears from the shop menu.", "Discounts aimed at this category stop applying."];
}

export default function CategoriesPage() {
  const { showToast } = useToast();
  const categories = useQuery("admin-categories", () => adminApi.categories.list());
  const [editing, setEditing] = useState<Editing>(null);
  const [deleting, setDeleting] = useState<Category | null>(null);
  const list = categories.data ?? [];
  const nextSortOrder = list.reduce((max, category) => Math.max(max, category.sortOrder + 1), 0);

  const handleSaved = (saved: Category, created: boolean) => {
    setEditing(null);
    showToast(created ? `${saved.name} was added.` : `Saved changes to ${saved.name}.`, "success");
    categories.reload();
  };

  const remove = async (category: Category) => {
    await adminApi.categories.remove(category.id);
    setDeleting(null);
    showToast(`${category.name} was deleted.`, "success");
    categories.reload();
  };

  const openNew = () => setEditing({ category: null });

  const renderList = () => {
    if (categories.error && !categories.data) {
      return <LoadError title="Couldn't load categories" message={categories.error} onRetry={categories.reload} />;
    }
    if (!categories.data) return <TableSkeleton rows={4} label="Loading categories" />;
    if (!list.length) {
      return (
        <EmptyState
          icon={<FolderTree className="size-5" />}
          title="No categories yet"
          description="Create a category like Candles or Resin crafts before adding products."
          action={
            <Button variant="secondary" onClick={openNew} leadingIcon={<Plus className="size-4" aria-hidden />}>
              New category
            </Button>
          }
        />
      );
    }
    return <CategoryTable categories={list} onEdit={(category) => setEditing({ category })} onDelete={setDeleting} />;
  };

  return (
    <>
      <PageHeader
        title="Categories"
        description="How products are grouped in the shop."
        actions={
          <Button onClick={openNew} leadingIcon={<Plus className="size-4" aria-hidden />}>
            New category
          </Button>
        }
      />
      {renderList()}
      {editing ? (
        <CategoryFormModal
          category={editing.category}
          nextSortOrder={nextSortOrder}
          onClose={() => setEditing(null)}
          onSaved={(saved) => handleSaved(saved, editing.category === null)}
        />
      ) : null}
      {deleting ? (
        <ConfirmDialog
          open
          onClose={() => setDeleting(null)}
          onConfirm={() => remove(deleting)}
          tone="danger"
          icon={Trash2}
          title={`Delete ${deleting.name}?`}
          description="You can't undo this."
          consequences={deleteConsequences(deleting)}
          confirmLabel="Delete category"
          cancelLabel="Keep category"
        />
      ) : null}
    </>
  );
}
