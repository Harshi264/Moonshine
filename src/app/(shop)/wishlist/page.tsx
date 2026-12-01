import type { Metadata } from "next";
import { WishlistView } from "./_components/WishlistView";

export const metadata: Metadata = {
  title: "Wishlist",
  description: "Your saved candles and resin crafts from The Little Cozy Moonshine.",
  robots: { index: false },
};

export default function WishlistPage() {
  return <WishlistView />;
}
