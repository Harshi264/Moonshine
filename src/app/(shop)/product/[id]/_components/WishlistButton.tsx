"use client";

import { Heart } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useToast } from "@/context/ToastContext";
import { useWishlist } from "@/context/WishlistContext";
import { cn } from "@/lib/cn";

export function WishlistButton({ productId, productName }: { productId: string; productName: string }) {
  const wishlist = useWishlist();
  const { showToast } = useToast();
  const saved = wishlist.has(productId);

  const toggle = () => {
    wishlist.toggle(productId);
    showToast(saved ? `${productName} removed from your wishlist` : `${productName} saved to your wishlist`, "info");
  };

  return (
    <Button
      variant="secondary"
      size="lg"
      onClick={toggle}
      aria-pressed={saved}
      aria-label={saved ? `Remove ${productName} from wishlist` : `Save ${productName} to wishlist`}
      className="shrink-0 px-3.5"
    >
      <Heart className={cn("size-5", saved && "fill-coral text-coral")} aria-hidden />
    </Button>
  );
}
