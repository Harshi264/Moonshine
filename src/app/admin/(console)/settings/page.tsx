"use client";

import { PageHeader } from "@/components/admin/PageHeader";
import { RequireRole } from "@/components/admin/AdminGuard";
import { Skeleton } from "@/components/ui/skeleton";
import { useAdminAuth } from "@/context/AdminAuthContext";
import { useQuery } from "@/hooks/useQuery";
import { adminApi } from "@/lib/api/admin";
import { LoadError } from "@/components/ui/load-error";
import { AdminUsersSection } from "./_components/AdminUsersSection";
import { StoreSettingsForm } from "./_components/StoreSettingsForm";

function SettingsSkeleton() {
  return (
    <div role="status" aria-label="Loading settings" className="max-w-3xl space-y-5">
      <Skeleton className="h-56 rounded-lg" />
      <Skeleton className="h-48 rounded-lg" />
      <Skeleton className="h-36 rounded-lg" />
    </div>
  );
}

export default function SettingsPage() {
  const { can } = useAdminAuth();
  const settings = useQuery("admin-settings", () => adminApi.settings.get());

  return (
    <>
      <PageHeader title="Settings" description="Your business details, contact info and shipping rates." />
      <div className="space-y-10">
        {settings.data ? (
          <StoreSettingsForm
            key={settings.data.updatedAt}
            settings={settings.data}
            readOnly={!can("OWNER")}
            onSaved={(saved) => settings.setData(() => saved)}
          />
        ) : settings.error ? (
          <LoadError title="Couldn't load store settings" message={settings.error} onRetry={settings.reload} />
        ) : (
          <SettingsSkeleton />
        )}
        <RequireRole roles={["OWNER"]}>
          <AdminUsersSection />
        </RequireRole>
      </div>
    </>
  );
}
