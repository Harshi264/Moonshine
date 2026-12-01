"use client";

import { useEffect } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { ArrowLeft, Flame } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Spinner } from "@/components/ui/skeleton";
import { useAdminAuth } from "@/context/AdminAuthContext";
import { LoginForm } from "./LoginForm";

function safeDestination(next: string | null): string {
  if (!next || !next.startsWith("/admin") || next.startsWith("//") || next.startsWith("/admin/login")) return "/admin";
  return next;
}

export function LoginView() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const { status } = useAdminAuth();
  const destination = safeDestination(searchParams.get("next"));

  useEffect(() => {
    if (status === "signedIn") router.replace(destination);
  }, [status, destination, router]);

  return (
    <main className="flex min-h-screen flex-col items-center justify-center gap-6 bg-surface-tint/40 bg-brand-wash px-4 py-10">
      <Card padding="lg" className="animate-fade-up w-full max-w-sm space-y-6 shadow-panel">
        <div className="space-y-3 text-center">
          <span aria-hidden className="mx-auto flex size-12 items-center justify-center rounded-xl bg-brand-gradient text-white shadow-glow-coral">
            <Flame className="size-6" />
          </span>
          <div className="space-y-1">
            <h1 className="font-display text-h2 text-foreground">Sign in to the studio</h1>
            <p className="text-body-sm text-foreground-muted">Manage orders, products and messages for Moonshine.</p>
          </div>
        </div>
        {status === "signedIn" ? (
          <div className="flex flex-col items-center gap-3 py-6 text-body-sm text-foreground-muted">
            <Spinner label="Opening the studio" />
            Opening the studio…
          </div>
        ) : (
          <LoginForm />
        )}
      </Card>
      <Link
        href="/"
        className="inline-flex items-center gap-1.5 rounded-sm text-body-sm text-foreground-muted hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-coral"
      >
        <ArrowLeft className="size-4" aria-hidden />
        Back to the store
      </Link>
    </main>
  );
}
