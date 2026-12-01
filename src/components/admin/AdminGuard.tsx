"use client";

import { useEffect, type ReactNode } from "react";
import { usePathname, useRouter } from "next/navigation";
import { ShieldAlert } from "lucide-react";
import { LinkButton } from "@/components/ui/link-button";
import { EmptyState } from "@/components/ui/empty-state";
import { PageSpinner } from "@/components/ui/skeleton";
import { useAdminAuth } from "@/context/AdminAuthContext";
import type { AdminRole } from "@/types/api";
import { ADMIN_NAV } from "./nav";

export function AdminGuard({ children }: { children: ReactNode }) {
  const { status, can } = useAdminAuth();
  const router = useRouter();
  const pathname = usePathname();

  useEffect(() => {
    if (status === "signedOut") router.replace(`/admin/login?next=${encodeURIComponent(pathname)}`);
  }, [status, router, pathname]);

  if (status !== "signedIn") return <PageSpinner label="Checking your access" />;

  const section = ADMIN_NAV.filter((item) => item.href !== "/admin").find((item) => pathname.startsWith(item.href));
  if (section && !can(...section.roles)) {
    return (
      <EmptyState
        icon={<ShieldAlert className="size-5" />}
        title="You don't have access to this page"
        description="Ask the store owner to change your role if you need it."
        action={<LinkButton href="/admin" variant="secondary">Back to dashboard</LinkButton>}
      />
    );
  }
  return <>{children}</>;
}

export function RequireRole({ roles, children, fallback = null }: { roles: AdminRole[]; children: ReactNode; fallback?: ReactNode }) {
  const { can } = useAdminAuth();
  return <>{can(...roles) ? children : fallback}</>;
}
