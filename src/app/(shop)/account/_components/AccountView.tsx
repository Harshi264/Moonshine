"use client";

import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { Container, PageHeading } from "@/components/shop/Container";
import { Skeleton } from "@/components/ui/skeleton";
import { useCustomerAuth } from "@/context/CustomerAuthContext";
import { useToast } from "@/context/ToastContext";
import { AddressBook } from "./AddressBook";
import { OrderHistory } from "./OrderHistory";
import { ProfileCard } from "./ProfileCard";
import { QuickLinks } from "./QuickLinks";

const LOGIN_HREF = "/login?next=/account";

function AccountSkeleton() {
  return (
    <Container className="space-y-8 py-10 sm:py-14" aria-busy>
      <Skeleton className="h-12 w-72" />
      <div className="grid gap-6 lg:grid-cols-[360px_minmax(0,1fr)]">
        <div className="space-y-6">
          <Skeleton className="h-64 w-full" />
          <Skeleton className="h-48 w-full" />
        </div>
        <Skeleton className="h-96 w-full" />
      </div>
    </Container>
  );
}

export function AccountView() {
  const router = useRouter();
  const { customer, status, setCustomer, signOut } = useCustomerAuth();
  const { showToast } = useToast();
  const [signingOut, setSigningOut] = useState(false);

  useEffect(() => {
    if (status === "signedOut" && !signingOut) router.replace(LOGIN_HREF);
  }, [status, signingOut, router]);

  const handleSignOut = async () => {
    setSigningOut(true);
    await signOut();
    showToast("You have been signed out.", "info");
    router.replace("/");
  };

  if (status !== "signedIn" || !customer) return <AccountSkeleton />;

  const firstName = customer.name.split(" ")[0] || "there";

  return (
    <Container className="space-y-8 py-10 sm:py-14">
      <PageHeading eyebrow="My account" title={`Hello, ${firstName}`} description="Manage your details, saved addresses and orders." />
      <div className="grid gap-6 lg:grid-cols-[360px_minmax(0,1fr)] lg:items-start">
        <div className="space-y-6">
          <ProfileCard customer={customer} onUpdated={setCustomer} onSignOut={() => void handleSignOut()} signingOut={signingOut} />
          <AddressBook />
          <QuickLinks />
        </div>
        <OrderHistory />
      </div>
    </Container>
  );
}
