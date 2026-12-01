import { Suspense } from "react";
import type { Metadata } from "next";
import { PageSpinner } from "@/components/ui/skeleton";
import { LoginView } from "./_components/LoginView";

export const metadata: Metadata = { title: "Sign in" };

export default function AdminLoginPage() {
  return (
    <Suspense fallback={<PageSpinner label="Loading sign-in" />}>
      <LoginView />
    </Suspense>
  );
}
