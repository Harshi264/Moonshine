"use client";

import { useState, type FormEvent } from "react";
import { Hash, Search, UserRound } from "lucide-react";
import { Banner } from "@/components/ui/banner";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { useCustomerAuth } from "@/context/CustomerAuthContext";
import { ApiError, errorMessage } from "@/lib/api/errors";
import { shopApi } from "@/lib/api/shop";
import type { TrackedOrder } from "@/types/api";
import { isPhoneOrEmail, toLocalMobile } from "@/lib/validation";

interface TrackFormProps {
  initialOrderId: string;
  onFound: (order: TrackedOrder) => void;
}

function orderIdError(orderId: string): string | undefined {
  const length = orderId.trim().length;
  if (!length) return "Enter your order ID.";
  return length < 3 || length > 40 ? "Order IDs look like ORD-2026-00042." : undefined;
}

function contactError(contact: string): string | undefined {
  if (!contact.trim()) return "Enter the phone number or email used at checkout.";
  return isPhoneOrEmail(contact) ? undefined : "Enter a valid 10-digit mobile number or email address.";
}

export function TrackForm({ initialOrderId, onFound }: TrackFormProps) {
  const { customer } = useCustomerAuth();
  const [orderId, setOrderId] = useState(initialOrderId);
  const [contactEdit, setContactEdit] = useState<string | null>(null);
  const [attempted, setAttempted] = useState(false);
  const [searching, setSearching] = useState(false);
  const [failure, setFailure] = useState<{ title: string; description: string } | null>(null);

  const contact = contactEdit ?? (customer?.phone ? toLocalMobile(customer.phone) : (customer?.email ?? ""));
  const errors = attempted ? { orderId: orderIdError(orderId), contact: contactError(contact) } : {};

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setAttempted(true);
    setFailure(null);
    if (orderIdError(orderId) || contactError(contact)) return;
    setSearching(true);
    try {
      onFound(await shopApi.trackOrder(orderId.trim().toUpperCase(), contact.trim()));
    } catch (error) {
      setFailure(
        error instanceof ApiError && error.status === 404
          ? {
              title: "We couldn't find an order with these details",
              description: "Check the order ID and use the same phone number or email you entered at checkout.",
            }
          : { title: "We couldn't look up your order", description: errorMessage(error) },
      );
    } finally {
      setSearching(false);
    }
  };

  return (
    <Card as="section" aria-label="Find your order">
      <form noValidate onSubmit={handleSubmit} className="space-y-5">
        <div className="grid gap-4 sm:grid-cols-2">
          <Input
            label="Order ID"
            placeholder="e.g. ORD-2026-00042"
            autoCapitalize="characters"
            autoComplete="off"
            leadingIcon={<Hash className="size-4" aria-hidden />}
            hint="It is in your confirmation email."
            value={orderId}
            onChange={(event) => setOrderId(event.target.value)}
            error={errors.orderId}
            disabled={searching}
          />
          <Input
            label="Phone or email"
            placeholder="Used when you ordered"
            autoComplete="email"
            leadingIcon={<UserRound className="size-4" aria-hidden />}
            value={contact}
            onChange={(event) => setContactEdit(event.target.value)}
            error={errors.contact}
            disabled={searching}
          />
        </div>
        {failure ? <Banner tone="danger" title={failure.title} description={failure.description} /> : null}
        <Button type="submit" size="lg" loading={searching} leadingIcon={<Search className="size-4" aria-hidden />} className="w-full sm:w-auto">
          Track order
        </Button>
      </form>
    </Card>
  );
}
