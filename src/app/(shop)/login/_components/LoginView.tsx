"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { ChevronRight, ShieldCheck } from "lucide-react";
import { Container } from "@/components/shop/Container";
import { Card } from "@/components/ui/card";
import { PageSpinner } from "@/components/ui/skeleton";
import { useCustomerAuth } from "@/context/CustomerAuthContext";
import type { OtpChannel } from "@/types/api";
import { CodeStep, type SentCode } from "./CodeStep";
import { IdentifierStep } from "./IdentifierStep";
import { LoginPerks } from "./LoginPerks";

export function LoginView({ redirectTo }: { redirectTo: string }) {
  const router = useRouter();
  const { status } = useCustomerAuth();
  const [channel, setChannel] = useState<OtpChannel>("email");
  const [identifier, setIdentifier] = useState("");
  const [sent, setSent] = useState<SentCode | null>(null);

  useEffect(() => {
    if (status === "signedIn") router.replace(redirectTo);
  }, [status, router, redirectTo]);

  if (status !== "signedOut") return <PageSpinner label={status === "signedIn" ? "Signing you in" : "Loading"} />;

  return (
    <Container className="py-10 sm:py-16">
      <Card padding="none" className="mx-auto grid max-w-4xl overflow-hidden lg:grid-cols-2">
        <LoginPerks />
        <div className="flex flex-col justify-center gap-6 p-6 sm:p-10">
          {sent ? (
            <CodeStep
              channel={channel}
              identifier={identifier}
              sent={sent}
              onResent={setSent}
              onChangeIdentifier={() => setSent(null)}
            />
          ) : (
            <IdentifierStep
              channel={channel}
              identifier={identifier}
              onChannelChange={(next) => {
                setChannel(next);
                setIdentifier("");
              }}
              onIdentifierChange={setIdentifier}
              onCodeSent={(result) => setSent({ result, sentAt: Date.now() })}
            />
          )}

          <div className="space-y-3 border-t border-border pt-5">
            <Link
              href="/catalogue"
              className="group inline-flex items-center gap-1 rounded text-body-sm font-medium text-foreground transition-colors hover:text-coral focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-coral"
            >
              Continue shopping as a guest
              <ChevronRight className="size-4 transition-transform group-hover:translate-x-0.5" aria-hidden />
            </Link>
            <p className="flex items-start gap-2 text-caption text-foreground-muted">
              <ShieldCheck className="mt-0.5 size-4 shrink-0 text-mint" aria-hidden />
              Guest checkout is always available. Signing in just helps you track orders and get faster support.
            </p>
          </div>
        </div>
      </Card>
    </Container>
  );
}
