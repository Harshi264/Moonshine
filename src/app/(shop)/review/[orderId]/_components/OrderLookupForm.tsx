"use client";

import { useState, type FormEvent } from "react";
import { Search, UserRound } from "lucide-react";
import { Banner } from "@/components/ui/banner";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { ApiError, errorMessage } from "@/lib/api/errors";
import { shopApi } from "@/lib/api/shop";
import type { TrackedOrder } from "@/types/api";
import { isPhoneOrEmail } from "@/lib/validation";

interface OrderLookupFormProps {
  orderId: string;
  notice?: string;
  onFound: (order: TrackedOrder, contact: string) => void;
}

function contactError(contact: string): string | undefined {
  if (!contact.trim()) return "Enter the phone number or email used on this order.";
  return isPhoneOrEmail(contact) ? undefined : "Enter a valid 10-digit mobile number or email address.";
}

export function OrderLookupForm({ orderId, notice, onFound }: OrderLookupFormProps) {
  const [contact, setContact] = useState("");
  const [attempted, setAttempted] = useState(false);
  const [searching, setSearching] = useState(false);
  const [failure, setFailure] = useState<string | null>(null);
  const clientError = contactError(contact);

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setAttempted(true);
    setFailure(null);
    if (clientError) return;
    setSearching(true);
    try {
      const order = await shopApi.trackOrder(orderId, contact.trim());
      onFound(order, contact.trim());
    } catch (error) {
      setFailure(
        error instanceof ApiError && error.status === 404
          ? `We couldn't find order ${orderId} with these details. Use the phone or email you entered at checkout.`
          : errorMessage(error),
      );
      setSearching(false);
    }
  };

  return (
    <Card as="section" aria-label="Find your order" className="space-y-5">
      {notice ? <Banner tone="info" title={notice} /> : null}
      <form noValidate onSubmit={handleSubmit} className="space-y-4">
        <Input
          label="Phone or email used on the order"
          placeholder="10-digit mobile number or email"
          autoComplete="email"
          leadingIcon={<UserRound className="size-4" aria-hidden />}
          value={contact}
          onChange={(event) => setContact(event.target.value)}
          error={attempted ? clientError : undefined}
          disabled={searching}
        />
        {failure ? <Banner tone="danger" title="Order not found" description={failure} /> : null}
        <Button type="submit" size="lg" loading={searching} leadingIcon={<Search className="size-4" aria-hidden />} className="w-full sm:w-auto">
          Find my order
        </Button>
      </form>
    </Card>
  );
}
