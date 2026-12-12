"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import {
  ChevronLeft,
  ChevronRight,
  Eye,
  Search,
  ShoppingBag,
  Sparkles,
} from "lucide-react";
import { productsConfig, TOTAL_CATALOG_CAPACITY } from "@/config/products";
import { ProductCategory, ProductItem } from "@/types/store";
import {
  formatRupiah,
  getProductDisplayName,
  isProductOrderable,
} from "@/lib/format";
import { useCart } from "@/context/CartContext";
import { ProductDetailModal } from "./ProductDetailModal";

const CATEGORY_FILTERS: Array<"Semua" | ProductCategory> = [
  "Semua",
  "100% Natural Cold Pressed Juice",
  "Plant Based Milk",
  "Artisan Juice",
];

export function CatalogSection() {
  const { addToCart } = useCart();
  const [selectedCategory, setSelectedCategory] = useState<"Semua" | ProductCategory>(
    "Semua"
  );
  const [searchQuery, setSearchQuery] = useState("");
  const [showAllSlots, setShowAllSlots] = useState(false);
  const [activeProduct, setActiveProduct] = useState<ProductItem | null>(null);

  const mobileTrackRef = useRef<HTMLDivElement | null>(null);
  const [canScrollPrev, setCanScrollPrev] = useState(false);
  const [canScrollNext, setCanScrollNext] = useState(false);

  const namedProductsCount = useMemo(
    () => productsConfig.filter((p) => Boolean(p.name && p.name.trim())).length,
    []
  );

  const filteredProducts = useMemo(() => {
    return productsConfig.filter((item) => {
      const matchesCat =
        selectedCategory === "Semua" || item.category === selectedCategory;
      const displayName = getProductDisplayName(item).toLowerCase();
      const matchesQuery =
        searchQuery.trim() === "" ||
        displayName.includes(searchQuery.toLowerCase()) ||
        item.category.toLowerCase().includes(searchQuery.toLowerCase());
      return matchesCat && matchesQuery;
    });
  }, [selectedCategory, searchQuery]);

  const displayedProducts = showAllSlots
    ? filteredProducts
    : filteredProducts.slice(0, 8);

  const updateMobileScrollButtons = () => {
    const el = mobileTrackRef.current;
    if (!el) return;
    setCanScrollPrev(el.scrollLeft > 8);
    setCanScrollNext(el.scrollLeft + el.clientWidth < el.scrollWidth - 8);
  };

  useEffect(() => {
    updateMobileScrollButtons();
    window.addEventListener("resize", updateMobileScrollButtons, { passive: true });
    return () => window.removeEventListener("resize", updateMobileScrollButtons);
  }, [displayedProducts.length, selectedCategory, searchQuery, showAllSlots]);

  const handleMobileStepScroll = (direction: "prev" | "next") => {
    const el = mobileTrackRef.current;
    if (!el) return;
    const stepAmount = el.clientWidth;
    const targetLeft =
      direction === "next"
        ? el.scrollLeft + stepAmount
        : el.scrollLeft - stepAmount;
    el.scrollTo({ left: targetLeft, behavior: "smooth" });
  };

  const renderProductCard = (product: ProductItem, isMobileTrack: boolean) => {
    const displayName = getProductDisplayName(product);
    const orderable = isProductOrderable(product);

    return (
      <article
        key={product.id}
        className={`group flex flex-col overflow-hidden rounded-3xl border border-beige-200 bg-cream-50 shadow-soft transition-all duration-300 hover:-translate-y-1 hover:shadow-soft-lg ${
          isMobileTrack ? "w-[calc(50%-6px)] shrink-0 snap-start" : "w-full"
        }`}
      >
        <div className="relative aspect-[4/5] w-full overflow-hidden bg-beige-100">
          <img
            src={product.image}
            alt={displayName}
            loading="lazy"
            className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
          />
          <div className="absolute left-2.5 top-2.5 flex flex-wrap gap-1.5 sm:left-3 sm:top-3">
            <span className="rounded-full bg-cream-50/95 px-2.5 py-0.5 text-[11px] font-semibold text-cocoa-900 shadow-xs sm:px-3 sm:py-1">
              #{String(product.slotNumber).padStart(2, "0")}
            </span>
            {product.featured && (
              <span className="inline-flex items-center gap-1 rounded-full bg-cocoa-800 px-2 py-0.5 text-[10px] font-semibold text-cream-50 sm:px-2.5 sm:py-1 sm:text-[11px]">
                <Sparkles className="h-3 w-3" />
                <span className="hidden sm:inline">Unggulan</span>
              </span>
            )}
          </div>
        </div>

        <div className="flex flex-1 flex-col justify-between p-3.5 sm:p-5 space-y-3 sm:space-y-4">
          <div className="space-y-1 sm:space-y-1.5">
            <p className="text-[10px] font-semibold uppercase tracking-wider text-cocoa-700 sm:text-[11px] line-clamp-1">
              {product.category}
            </p>
            <h3 className="font-serif text-base font-bold text-cocoa-900 leading-snug sm:text-xl line-clamp-2">
              {displayName}
            </h3>
            <p className="text-xs leading-relaxed text-stonegray-600 line-clamp-2 hidden sm:block">
              {product.description
                ? product.description
                : "Komposisi dan deskripsi resmi menyusul. 100% Natural tanpa tambahan air & gula."}
            </p>
          </div>

          <div className="space-y-2.5 pt-2 border-t border-beige-200/80 sm:space-y-3">
            <div className="flex flex-col gap-0.5 sm:flex-row sm:items-center sm:justify-between">
              <span className="text-xs font-bold text-cocoa-900 sm:text-sm">
                {formatRupiah(product.price)}
              </span>
              <span className="text-[10px] font-medium text-stonegray-500 sm:text-[11px]">
                {product.inStock ? "Ready Stock" : "Habis"}
              </span>
            </div>

            <div className="flex flex-col gap-1.5 sm:flex-row sm:items-center sm:gap-2">
              <button
                type="button"
                onClick={() => setActiveProduct(product)}
                className="inline-flex min-h-[38px] flex-1 items-center justify-center gap-1.5 rounded-full border border-beige-300 bg-cream-100 px-3 py-1.5 text-xs font-semibold text-cocoa-900 transition-colors hover:bg-beige-100 sm:min-h-[42px] sm:py-2"
              >
                <Eye className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Detail</span>
              </button>

              {orderable ? (
                <button
                  type="button"
                  onClick={() => addToCart(product, 1, product.variants[0])}
                  aria-label={`Tambah ${displayName} ke keranjang`}
                  className="inline-flex min-h-[38px] items-center justify-center gap-1.5 rounded-full bg-cocoa-800 px-3.5 py-1.5 text-xs font-semibold text-cream-50 transition-colors hover:bg-cocoa-900 sm:min-h-[42px] sm:px-4 sm:py-2"
                >
                  <ShoppingBag className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Tambah</span>
                </button>
              ) : (
                <span className="inline-flex min-h-[34px] items-center justify-center rounded-full bg-beige-100 px-2.5 py-1 text-[10px] font-medium text-stonegray-600 sm:min-h-[42px] sm:px-3.5 sm:py-2 sm:text-[11px]">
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
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div className="max-w-2xl space-y-2">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-cocoa-700">
              Katalog Produk ({TOTAL_CATALOG_CAPACITY} Kapasitas Varian)
            </p>
            <h2 className="font-serif text-3xl font-bold text-cocoa-900 sm:text-4xl">
              Pilihan Minuman Sehat ARD Juicery
            </h2>
            <p className="text-sm leading-relaxed text-stonegray-600 sm:text-base">
              Struktur katalog disiapkan untuk seluruh {TOTAL_CATALOG_CAPACITY} produk di tiga kategori utama.{" "}
              {namedProductsCount === 0
                ? "Nama, harga, dan foto produk resmi akan segera diperbarui tanpa data fiktif."
                : `${namedProductsCount} dari ${TOTAL_CATALOG_CAPACITY} produk telah terisi.`}
            </p>
          </div>

          <div className="w-full md:w-72">
            <label htmlFor="catalog-search" className="sr-only">
              Cari produk atau slot katalog
            </label>
            <div className="relative">
              <Search
                className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-stonegray-500"
                aria-hidden="true"
              />
              <input
                id="catalog-search"
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Cari slot atau kategori..."
                className="h-11 w-full rounded-full border border-beige-300 bg-cream-100 pl-10 pr-4 text-sm text-cocoa-900 placeholder:text-stonegray-500 focus:border-cocoa-800 focus:bg-cream-50 focus:outline-none focus:ring-2 focus:ring-cocoa-800/20"
              />
            </div>
          </div>
        </div>

        <div
          role="tablist"
          aria-label="Filter Kategori Produk"
          className="mt-8 flex flex-wrap gap-2"
        >
          {CATEGORY_FILTERS.map((category) => {
            const active = selectedCategory === category;
            return (
              <button
                key={category}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setSelectedCategory(category)}
                className={`min-h-[42px] rounded-full px-5 py-2 text-xs font-semibold transition-all sm:text-sm ${
                  active
                    ? "bg-cocoa-800 text-cream-50 shadow-soft"
                    : "border border-beige-300 bg-cream-100 text-cocoa-900 hover:bg-beige-100"
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>

        {displayedProducts.length === 0 ? (
          <div className="mt-10 rounded-3xl border border-beige-200 bg-cream-100 p-10 text-center">
            <p className="font-serif text-xl font-bold text-cocoa-900">
              Tidak ada item yang sesuai dengan pencarian
            </p>
            <p className="mt-1 text-sm text-stonegray-600">
              Coba pilih kategori lain atau hapus kata kunci pencarian.
            </p>
          </div>
        ) : (
          <>
            <div className="mt-8 space-y-3.5 sm:hidden">
              <div
                ref={mobileTrackRef}
                onScroll={updateMobileScrollButtons}
                role="region"
                aria-label="Katalog produk mobile 2 item per scroll"
                className="flex gap-3 overflow-x-auto pb-2 scrollbar-none snap-x snap-mandatory touch-pan-x"
                style={{ scrollbarWidth: "none" }}
              >
                {displayedProducts.map((product) => renderProductCard(product, true))}
              </div>

              <div className="flex items-center justify-between gap-2 pt-1">
                <p className="text-[11px] text-stonegray-500">
                  Geser kiri/kanan untuk melihat 2 produk berikutnya.
                </p>

                <div className="flex items-center gap-2 shrink-0">
                  <button
                    type="button"
                    onClick={() => handleMobileStepScroll("prev")}
                    disabled={!canScrollPrev}
                    aria-label="Lihat 2 produk sebelumnya"
                    className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-beige-300 bg-cream-100 text-cocoa-900 transition-colors hover:bg-beige-100 disabled:cursor-not-allowed disabled:opacity-40"
                  >
                    <ChevronLeft className="h-4 w-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => handleMobileStepScroll("next")}
                    disabled={!canScrollNext}
                    aria-label="Lihat 2 produk berikutnya"
                    className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-beige-300 bg-cream-100 text-cocoa-900 transition-colors hover:bg-beige-100 disabled:cursor-not-allowed disabled:opacity-40"
                  >
                    <ChevronRight className="h-4 w-4" />
                  </button>
                </div>
              </div>
            </div>

            <div className="mt-8 hidden sm:grid sm:grid-cols-2 lg:grid-cols-4 sm:gap-6">
              {displayedProducts.map((product) => renderProductCard(product, false))}
            </div>
          </>
        )}

        {filteredProducts.length > 8 && (
          <div className="mt-10 flex justify-center">
            <button
              type="button"
              onClick={() => setShowAllSlots((prev) => !prev)}
              className="inline-flex min-h-[46px] items-center justify-center rounded-full border border-cocoa-800 bg-cream-50 px-7 py-3 text-sm font-semibold text-cocoa-900 transition-colors hover:bg-cocoa-800 hover:text-cream-50"
            >
              {showAllSlots
                ? "Tampilkan Lebih Ringkas (8 Slot)"
                : `Lihat Seluruh ${filteredProducts.length} Slot Katalog`}
            </button>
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
