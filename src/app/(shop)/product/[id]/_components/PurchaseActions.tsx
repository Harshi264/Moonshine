"use client";

import { ShoppingBag, Zap } from "lucide-react";
import { Button } from "@/components/ui/button";
import { QuantityStepper } from "@/components/ui/quantity-stepper";
import { WishlistButton } from "./WishlistButton";

interface PurchaseActionsProps {
  productId: string;
  productName: string;
  soldOut: boolean;
  available: number;
  maxQuantity: number;
  quantity: number;
  onQuantityChange: (quantity: number) => void;
  onAddToCart: () => void;
  onBuyNow: () => void;
}

function availabilityNote(soldOut: boolean, available: number): string {
  if (soldOut) return "This piece is sold out right now. Message us and we will let you know when it is back.";
  if (available <= 0) return "You already have all available stock of this option in your cart.";
  return `${available} available`;
}

export function PurchaseActions({
  productId,
  productName,
  soldOut,
  available,
  maxQuantity,
  quantity,
  onQuantityChange,
  onAddToCart,
  onBuyNow,
}: PurchaseActionsProps) {
  const canBuy = !soldOut && available > 0;

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center gap-3">
        {canBuy ? <QuantityStepper value={quantity} onChange={onQuantityChange} min={1} max={maxQuantity} /> : null}
        <p className="text-body-sm text-foreground-muted" aria-live="polite">
          {availabilityNote(soldOut, available)}
        </p>
      </div>
      <div className="flex gap-3">
        <Button size="lg" fullWidth onClick={onAddToCart} disabled={!canBuy} leadingIcon={<ShoppingBag className="size-4" aria-hidden />}>
          {soldOut ? "Sold out" : "Add to cart"}
        </Button>
        <WishlistButton productId={productId} productName={productName} />
      </div>
      <Button variant="secondary" size="lg" fullWidth onClick={onBuyNow} disabled={!canBuy} leadingIcon={<Zap className="size-4" aria-hidden />}>
        Buy now
      </Button>
    </div>
  );
}
