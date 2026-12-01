"use client";

import type { ReactNode } from "react";
import { ShieldAlert } from "lucide-react";
import { RequireRole } from "@/components/admin/AdminGuard";
import { EmptyState } from "@/components/ui/empty-state";
import { LinkButton } from "@/components/ui/link-button";

export function ProductEditorAccess({ children }: { children: ReactNode }) {
  return (
    <RequireRole
      roles={["OWNER", "MANAGER"]}
      fallback={
        <EmptyState
          icon={<ShieldAlert className="size-5" />}
          title="Only owners and managers can edit products"
          description="You can still see every product and update stock from Inventory."
          action={
            <LinkButton href="/admin/products" variant="secondary">
              Back to products
            </LinkButton>
          }
        />
      }
    >
      {children}
    </RequireRole>
  );
}
