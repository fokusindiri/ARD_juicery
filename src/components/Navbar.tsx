"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { Menu, ShoppingBag, X } from "lucide-react";
import { businessConfig } from "@/config/business";
import { useCart } from "@/context/CartContext";

const NAV_LINKS = [
  { href: "/#beranda", label: "Beranda" },
  { href: "/#tentang", label: "Tentang" },
  { href: "/#katalog", label: "Katalog" },
  { href: "/#testimoni", label: "Testimoni" },
  { href: "/#faq", label: "FAQ" },
  { href: "/#kontak", label: "Kontak" },
];

export function Navbar() {
  const { totalItems, isHydrated, openDrawer } = useCart();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`sticky top-0 z-40 transition-all duration-300 ${
        scrolled
          ? "bg-cream-50/95 backdrop-blur-md border-b border-beige-200/80 shadow-soft"
          : "bg-cream-50/85 backdrop-blur-sm border-b border-transparent"
      }`}
    >
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:h-20 sm:px-6 lg:px-8">
        {/* Brand Identity */}
        <Link
          href="/#beranda"
          className="group flex items-center gap-3 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cocoa-800 rounded-lg"
          aria-label={`${businessConfig.brandName} Beranda`}
        >
          <span className="flex h-10 w-10 items-center justify-center rounded-full bg-cocoa-800 text-cream-50 font-serif text-lg font-bold tracking-wider transition-transform duration-300 group-hover:scale-105">
            ARD
          </span>
          <div className="flex flex-col">
            <span className="font-serif text-xl font-bold tracking-tight text-cocoa-900 leading-none">
              {businessConfig.brandName}
            </span>
            <span className="mt-1 text-[11px] font-medium tracking-widest uppercase text-stonegray-500">
              Est. {businessConfig.establishedYear}
            </span>
          </div>
        </Link>

        {/* Desktop Nav */}
        <nav aria-label="Navigasi Utama" className="hidden md:flex items-center gap-7">
          {NAV_LINKS.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-stonegray-700 transition-colors hover:text-cocoa-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cocoa-800 rounded px-1 py-0.5"
            >
              {link.label}
            </Link>
          ))}
        </nav>

        {/* Actions: Cart + Mobile Menu */}
        <div className="flex items-center gap-2 sm:gap-3">
          <button
            type="button"
            onClick={openDrawer}
            aria-label="Buka keranjang belanja"
            className="relative inline-flex min-h-[44px] items-center gap-2 rounded-full border border-beige-300 bg-cream-100 px-3.5 py-2 text-sm font-semibold text-cocoa-900 transition-all hover:bg-beige-100 hover:border-cocoa-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cocoa-800"
          >
            <ShoppingBag className="h-4 w-4 text-cocoa-800" aria-hidden="true" />
            <span className="hidden sm:inline">Keranjang</span>
            <span
              aria-live="polite"
              className="inline-flex h-5 min-w-[20px] items-center justify-center rounded-full bg-cocoa-800 px-1.5 text-xs font-bold text-cream-50"
            >
              {isHydrated ? totalItems : 0}
            </span>
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-navigation"
            aria-label={mobileOpen ? "Tutup menu navigasi" : "Buka menu navigasi"}
            className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-beige-200 bg-cream-50 text-cocoa-900 transition-colors hover:bg-beige-100 md:hidden focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cocoa-800"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      <div
        id="mobile-navigation"
        className={`overflow-hidden border-t border-beige-200 bg-cream-50 transition-all duration-300 md:hidden ${
          mobileOpen ? "max-h-96 opacity-100" : "max-h-0 opacity-0 border-t-0"
        }`}
      >
        <nav aria-label="Navigasi Mobile" className="flex flex-col px-4 py-4 space-y-1">
          {NAV_LINKS.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              onClick={() => setMobileOpen(false)}
              className="flex min-h-[44px] items-center rounded-xl px-3 text-base font-medium text-cocoa-900 transition-colors hover:bg-beige-100"
            >
              {link.label}
            </Link>
          ))}
        </nav>
      </div>
    </header>
  );
}
