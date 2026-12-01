"use client";

import { PageHeader } from "@/components/admin/PageHeader";
import { PageSpinner } from "@/components/ui/skeleton";
import { useAdminAuth } from "@/context/AdminAuthContext";
import { ChangePasswordForm } from "./ChangePasswordForm";
import { ProfileCard } from "./ProfileCard";

export function AccountView() {
  const { admin } = useAdminAuth();

  if (!admin) return <PageSpinner label="Loading your account" />;

  return (
    <>
      <PageHeader title="Your account" description="Your profile and sign-in details." />
      <div className="grid items-start gap-6 lg:grid-cols-[minmax(0,2fr)_minmax(0,3fr)]">
        <ProfileCard admin={admin} />
        <ChangePasswordForm />
      </div>
    </>
  );
}
