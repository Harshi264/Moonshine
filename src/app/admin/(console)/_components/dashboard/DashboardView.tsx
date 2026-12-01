"use client";

import { PageHeader } from "@/components/admin/PageHeader";
import { LinkButton } from "@/components/ui/link-button";
import { useAdminAuth } from "@/context/AdminAuthContext";
import { AnalyticsDashboard } from "./AnalyticsDashboard";
import { StaffWelcome } from "./StaffWelcome";

export function DashboardView() {
  const { admin, can } = useAdminAuth();
  const firstName = admin?.name.split(" ")[0];
  const seesAnalytics = can("OWNER", "MANAGER");

  return (
    <>
      <PageHeader
        title={firstName ? `Welcome back, ${firstName}` : "Dashboard"}
        description={seesAnalytics ? "How the shop is doing and what needs your attention." : "Here's where the day's work lives."}
        actions={
          seesAnalytics ? (
            <>
              <LinkButton href="/admin/inventory" variant="secondary">
                Inventory
              </LinkButton>
              <LinkButton href="/admin/orders">Open orders</LinkButton>
            </>
          ) : null
        }
      />
      {seesAnalytics ? <AnalyticsDashboard /> : <StaffWelcome />}
    </>
  );
}
