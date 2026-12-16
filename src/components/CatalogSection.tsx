"use client";

import React, { useMemo, useState } from "react";
import { ChevronDown, ChevronUp, Eye, ShoppingBag, Sparkles } from "lucide-react";
import { productsConfig } from "@/config/products";
import { ProductItem } from "@/types/store";
import {
  formatRupiah,
  getProductDisplayName,
  isProductOrderable,
} from "@/lib/format";
import { useCart } from "@/context/CartContext";
import { ProductDetailModal } from "./ProductDetailModal";

export function CatalogSection() {
  const { addToCart } = useCart();
  const [activeProduct, setActiveProduct] = useState<ProductItem | null>(null);
  const [showAllMenu, setShowAllMenu] = useState(false);

  const featuredProducts = useMemo(
    () => productsConfig.filter((p) => p.featured),
    []
  );

  const moreProducts = useMemo(
    () => productsConfig.filter((p) => !p.featured),
    []
  );

  const renderProductCard = (product: ProductItem) => {
    const displayName = getProductDisplayName(product);
    const orderable = isProductOrderable(product);

    return (
      <article
        key={product.id}
        className="group flex h-full flex-col overflow-hidden rounded-2xl border border-beige-200 bg-cream-50 shadow-soft transition-all duration-300 hover:-translate-y-1 hover:shadow-soft-lg sm:rounded-3xl"
      >
        <div className="relative aspect-square w-full overflow-hidden bg-[#F7F4EF] p-1.5 sm:p-4">
          <div className="relative h-full w-full overflow-hidden rounded-xl border-[3px] border-cream-50 bg-beige-50 ring-1 ring-beige-200/80 shadow-[inset_0_0_0_1px_rgba(255,255,255,0.6)] sm:rounded-2xl sm:border-[6px]">
            <img
              src={product.image}
              alt={displayName}
              loading="lazy"
              className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
            />
          </div>
          <div className="absolute left-2.5 top-2.5 z-10 flex flex-wrap gap-1 sm:left-7 sm:top-7">
            {product.featured && (
              <span className="inline-flex items-center gap-0.5 rounded-full bg-cocoa-800 px-1.5 py-0.5 text-[8px] font-semibold text-cream-50 shadow-soft sm:gap-1 sm:px-2.5 sm:py-1 sm:text-[11px]">
                <Sparkles className="h-2.5 w-2.5 sm:h-3 sm:w-3" aria-hidden="true" />
                <span className="hidden sm:inline">Unggulan</span>
                <span className="sm:hidden">Top</span>
              </span>
            )}
          </div>
        </div>

        <div className="flex flex-1 flex-col justify-between space-y-2 p-2 sm:space-y-4 sm:p-5">
          <div className="space-y-1 sm:space-y-1.5">
            <p className="text-[8px] font-semibold uppercase tracking-[0.12em] text-cocoa-700 sm:text-[11px] sm:tracking-wider">
              {product.category}
            </p>
            <h3 className="font-serif text-[11px] font-bold leading-snug text-cocoa-900 sm:text-xl">
              {displayName}
            </h3>
            <p className="line-clamp-2 hidden text-xs leading-relaxed text-stonegray-600 sm:block sm:text-sm">
              {product.description
                ? product.description
                : "Minuman sehat berbahan alami, tanpa tambahan air, gula, dan pengawet."}
            </p>
          </div>

          <div className="space-y-2 border-t border-beige-200/80 pt-2 sm:space-y-3 sm:pt-3">
            <div className="flex flex-col items-start gap-0.5 sm:flex-row sm:items-center sm:justify-between sm:gap-3">
              <span className="text-[10px] font-bold text-cocoa-900 sm:text-base">
                {formatRupiah(product.price)}
              </span>
              <span className="text-[9px] font-medium text-stonegray-500 sm:text-[11px]">
                {product.inStock ? "Ready Stock" : "Habis"}
              </span>
            </div>

            <div className="flex flex-col gap-1.5 sm:flex-row sm:items-center sm:gap-2">
              <button
                type="button"
                onClick={() => setActiveProduct(product)}
                className="inline-flex min-h-[30px] w-full items-center justify-center gap-1 rounded-full border border-beige-300 bg-cream-100 px-1.5 py-1.5 text-[9px] font-semibold text-cocoa-900 transition-colors hover:bg-beige-100 sm:min-h-[42px] sm:flex-1 sm:gap-1.5 sm:px-3 sm:py-2 sm:text-sm"
              >
                <Eye className="h-3 w-3 sm:h-3.5 sm:w-3.5" aria-hidden="true" />
                <span>Detail</span>
              </button>

              {orderable ? (
                <button
                  type="button"
                  onClick={() => addToCart(product, 1, product.variants[0])}
                  aria-label={`Tambah ${displayName} ke keranjang`}
                  className="inline-flex min-h-[30px] w-full items-center justify-center gap-1 rounded-full bg-cocoa-800 px-1.5 py-1.5 text-[9px] font-semibold text-cream-50 transition-colors hover:bg-cocoa-900 sm:min-h-[42px] sm:w-auto sm:gap-1.5 sm:px-4 sm:py-2 sm:text-sm"
                >
                  <ShoppingBag className="h-3 w-3 sm:h-3.5 sm:w-3.5" aria-hidden="true" />
                  <span>Tambah</span>
                </button>
              ) : (
                <span className="inline-flex min-h-[30px] w-full items-center justify-center rounded-full bg-beige-100 px-1.5 py-1.5 text-[8px] font-medium text-stonegray-600 sm:min-h-[42px] sm:w-auto sm:px-3 sm:py-2 sm:text-[11px]">
                  Data Menyusul
                </span>
              )}
            </div>
          </div>
        </div>
      </article>
    );
  };

  return (
    <section id="katalog" className="bg-cream-50 py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl space-y-3 text-center">
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-cocoa-700">
            Produk Unggulan
          </p>
          <h2 className="font-serif text-3xl font-bold text-cocoa-900 sm:text-4xl">
            Pilihan Minuman Sehat ARD Juicery
          </h2>
          <p className="text-sm leading-relaxed text-stonegray-600 sm:text-base">
            Enam pilihan favorit berbahan alami, dibuat segar tanpa tambahan air, gula,
            pengawet, maupun pewarna.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-3 gap-2 sm:grid-cols-2 sm:gap-6 lg:grid-cols-3">
          {featuredProducts.map((product) => renderProductCard(product))}
        </div>

        <div className="mt-10 flex justify-center">
          <button
            type="button"
            onClick={() => setShowAllMenu((prev) => !prev)}
            aria-expanded={showAllMenu}
            aria-controls="menu-selengkapnya"
            className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-full border border-cocoa-800 bg-cream-50 px-7 py-3 text-sm font-semibold text-cocoa-900 shadow-soft transition-all hover:bg-cocoa-800 hover:text-cream-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cocoa-800"
          >
            <span>{showAllMenu ? "Tutup Menu" : "Menu Selengkapnya"}</span>
            {showAllMenu ? (
              <ChevronUp className="h-4 w-4" aria-hidden="true" />
            ) : (
              <ChevronDown className="h-4 w-4" aria-hidden="true" />
            )}
          </button>
        </div>

        {showAllMenu && (
          <div id="menu-selengkapnya" className="mt-12 border-t border-beige-200 pt-10">
            <div className="mx-auto mb-8 max-w-2xl space-y-2 text-center">
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-cocoa-700">
                Menu Selengkapnya
              </p>
              <h3 className="font-serif text-2xl font-bold text-cocoa-900 sm:text-3xl">
                Jelajahi Semua Menu ARD Juicery
              </h3>
              <p className="text-sm leading-relaxed text-stonegray-600">
                Temukan varian juice, plant based milk, dan paket detox favoritmu.
              </p>
            </div>

            <div className="grid grid-cols-3 gap-2 sm:grid-cols-2 sm:gap-6 lg:grid-cols-3">
              {moreProducts.map((product) => renderProductCard(product))}
            </div>
          </div>
        )}
      </div>

      <ProductDetailModal
        product={activeProduct}
        onClose={() => setActiveProduct(null)}
      />
    </section>
  );
}