"use client";

import { useState, type FormEvent } from "react";
import { TicketPercent } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import type { Quote } from "@/types/api";

interface CouponFormProps {
  appliedCode: string;
  coupon: Quote["coupon"] | undefined;
  couponError: string | null | undefined;
  onApply: (code: string) => void;
  onRemove: () => void;
}

export function CouponForm({ appliedCode, coupon, couponError, onApply, onRemove }: CouponFormProps) {
  const [code, setCode] = useState(appliedCode);
  const [attempted, setAttempted] = useState(false);
  const activeCoupon = coupon && coupon.code === appliedCode ? coupon : null;

  if (activeCoupon) {
    return (
      <div className="flex items-center justify-between gap-3 rounded-md bg-mint-soft py-1.5 pl-3 pr-1.5 text-mint-fg dark:text-mint">
        <p className="flex min-w-0 items-center gap-2 text-body-sm">
          <TicketPercent className="size-4 shrink-0" aria-hidden />
          <span className="truncate">
            <strong className="font-semibold">{activeCoupon.code}</strong> applied, {activeCoupon.percent}% off
          </span>
        </p>
        <Button
          variant="ghost"
          size="sm"
          onClick={() => {
            setCode("");
            setAttempted(false);
            onRemove();
          }}
        >
          Remove
        </Button>
      </div>
    );
  }

  const trimmed = code.trim().toUpperCase();
  const error = attempted && !trimmed ? "Enter a coupon code." : trimmed && trimmed === appliedCode ? couponError : null;

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setAttempted(true);
    if (trimmed) onApply(trimmed);
  };

  return (
    <form noValidate onSubmit={handleSubmit} className="flex items-start gap-2">
      <div className="min-w-0 flex-1">
        <Input
          aria-label="Coupon code"
          placeholder="Coupon code"
          value={code}
          onChange={(event) => setCode(event.target.value)}
          error={error}
          autoCapitalize="characters"
          autoComplete="off"
          leadingIcon={<TicketPercent className="size-4" aria-hidden />}
        />
      </div>
      <Button type="submit" variant="secondary">
        Apply
      </Button>
    </form>
  );
}
