import type { Metadata } from "next";
import { Inter, Playfair_Display } from "next/font/google";
import { ToastContainer } from "@/components/ui/toast-container";
import { SpotlightProvider } from "@/components/ui/spotlight-provider";
import { ToastProvider } from "@/context/ToastContext";
import "./globals.css";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter", display: "swap" });
const playfair = Playfair_Display({ subsets: ["latin"], variable: "--font-playfair", display: "swap" });

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_APP_URL ?? "https://thelittlecozymoonshine.in"),
  title: {
    default: "The Little Cozy Moonshine | Handcrafted Soy Candles & Resin Crafts",
    template: "%s | The Little Cozy Moonshine",
  },
  description:
    "Hand-poured soy wax candles, resin coasters, custom bookmarks and gift hampers, made by hand in Hyderabad.",
  keywords: ["Handmade candles", "Soy wax candles", "Resin crafts", "Resin coasters", "Custom bookmarks", "Gift hampers", "Hyderabad"],
  alternates: { canonical: "/" },
  openGraph: {
    title: "The Little Cozy Moonshine",
    description: "Handcrafted soy wax candles and resin creations from Hyderabad",
    siteName: "The Little Cozy Moonshine",
    locale: "en_IN",
    type: "website",
    images: [{ url: "/logo.jpg", width: 512, height: 512, alt: "Moonshine" }],
  },
  robots: { index: true, follow: true },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${inter.variable} ${playfair.variable} min-h-screen bg-background font-sans text-foreground antialiased`}>
        <ToastProvider>
          {children}
          <ToastContainer />
          <SpotlightProvider />
        </ToastProvider>
      </body>
    </html>
  );
}
