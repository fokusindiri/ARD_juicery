import type { Metadata } from "next";
import "./globals.css";
import { businessConfig } from "@/config/business";
import { CartProvider } from "@/context/CartContext";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { CartDrawerAndCheckout } from "@/components/CartDrawerAndCheckout";

export const metadata: Metadata = {
  title: `${businessConfig.brandName} | 100% Natural Cold Pressed Juice & Healthy Beverage`,
  description: `${businessConfig.brandName} (${businessConfig.tagline}) — Minuman sehat alami sejak ${businessConfig.establishedYear}. 100% Natural Cold Pressed Juice, Plant Based Milk, dan Artisan Juice tanpa tambahan air, gula, pengawet, maupun pewarna. Melayani Kota Bekasi dan Jabodetabek.`,
  keywords: [
    "ARD Juicery",
    "Cold Pressed Juice Bekasi",
    "Plant Based Milk Jabodetabek",
    "Artisan Juice",
    "Minuman Sehat Tanpa Gula",
    "healthylifestylestartwithARD",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="id">
      <body className="font-sans min-h-screen flex flex-col">
        <CartProvider>
          <Navbar />
          <main className="flex-1">{children}</main>
          <Footer />
          <CartDrawerAndCheckout />
        </CartProvider>
      </body>
    </html>
  );
}