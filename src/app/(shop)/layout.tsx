import { Suspense } from "react";
import { FloatingWhatsApp } from "@/components/shop/FloatingWhatsApp";
import { Footer } from "@/components/shop/Footer";
import { Navbar } from "@/components/shop/Navbar";
import { CartProvider } from "@/context/CartContext";
import { CustomerAuthProvider } from "@/context/CustomerAuthContext";
import { StoreSettingsProvider } from "@/context/StoreSettingsContext";
import { WishlistProvider } from "@/context/WishlistContext";

export default function ShopLayout({ children }: { children: React.ReactNode }) {
  return (
    <StoreSettingsProvider>
      <CustomerAuthProvider>
        <CartProvider>
          <WishlistProvider>
            <div className="flex min-h-screen flex-col">
              <Suspense fallback={<div className="h-[116px] border-b border-border bg-surface" />}>
                <Navbar />
              </Suspense>
              <main className="flex-1">{children}</main>
              <Footer />
            </div>
            <FloatingWhatsApp />
          </WishlistProvider>
        </CartProvider>
      </CustomerAuthProvider>
    </StoreSettingsProvider>
  );
}
