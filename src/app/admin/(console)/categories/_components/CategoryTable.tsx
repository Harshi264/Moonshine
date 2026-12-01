"use client";

import { Pencil, Trash2 } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Img } from "@/components/ui/image";
import { Table, TBody, TD, TH, THead, TR } from "@/components/ui/table";
import type { Category } from "@/types/api";

interface CategoryTableProps {
  categories: Category[];
  onEdit: (category: Category) => void;
  onDelete: (category: Category) => void;
}

export function CategoryTable({ categories, onEdit, onDelete }: CategoryTableProps) {
  return (
    <Table className="min-w-[760px]">
      <THead>
        <tr>
          <TH>Category</TH>
          <TH>Slug</TH>
          <TH className="text-right">Products</TH>
          <TH className="text-right">Sort order</TH>
          <TH>Status</TH>
          <TH className="text-right">Actions</TH>
        </tr>
      </THead>
      <TBody>
        {categories.map((category) => (
          <TR key={category.id}>
            <TD>
              <div className="flex min-w-0 items-center gap-3">
                <Img src={category.image} alt="" className="size-12 shrink-0 rounded-md border border-border" sizes="48px" />
                <div className="min-w-0">
                  <p className="font-semibold text-foreground">{category.name}</p>
                  {category.description ? <p className="max-w-[320px] truncate text-caption font-normal text-foreground-muted">{category.description}</p> : null}
                </div>
              </div>
            </TD>
            <TD className="font-mono text-body-sm text-foreground-muted">{category.slug}</TD>
            <TD className="text-right tabular-nums">{category.productCount ?? "—"}</TD>
            <TD className="text-right tabular-nums">{category.sortOrder}</TD>
            <TD>{category.isActive ? <Badge variant="success">Active</Badge> : <Badge variant="muted">Hidden</Badge>}</TD>
            <TD>
              <div className="flex justify-end gap-1">
                <Button variant="ghost" size="sm" onClick={() => onEdit(category)} leadingIcon={<Pencil className="size-4" aria-hidden />} aria-label={`Edit ${category.name}`}>
                  Edit
                </Button>
                <Button
                  variant="danger-ghost"
                  size="sm"
                  onClick={() => onDelete(category)}
                  leadingIcon={<Trash2 className="size-4" aria-hidden />}
                  aria-label={`Delete ${category.name}`}
                >
                  Delete
                </Button>
              </div>
            </TD>
          </TR>
        ))}
      </TBody>
    </Table>
  );
}
