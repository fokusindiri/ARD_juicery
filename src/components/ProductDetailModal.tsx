"use client";

import React, { useEffect, useState } from "react";
import { Check, Info, Minus, Plus, ShoppingBag, X } from "lucide-react";
import { ProductItem, ProductVariant } from "@/types/store";
import {
  formatRupiah,
  getProductDisplayName,
  isProductOrderable,
} from "@/lib/format";
import { businessConfig } from "@/config/business";
import { useCart } from "@/context/CartContext";

interface ProductDetailModalProps {
  product: ProductItem | null;
  onClose: () => void;
}

export function ProductDetailModal({ product, onClose }: ProductDetailModalProps) {
  const { addToCart, openDrawer } = useCart();
  const [selectedVariant, setSelectedVariant] = useState<ProductVariant | undefined>(
    undefined
  );
  const [quantity, setQuantity] = useState(1);

  useEffect(() => {
    if (!product) return;
    setSelectedVariant(product.variants[0]);
    setQuantity(1);
  }, [product]);

  useEffect(() => {
    if (!product) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [product, onClose]);

  if (!product) return null;

  const orderable = isProductOrderable(product);
  const displayName = getProductDisplayName(product);
  const activePrice =
    selectedVariant && typeof selectedVariant.price === "number"
      ? selectedVariant.price
      : product.price;

  const handleAdd = () => {
    if (!orderable) return;
    const added = addToCart(product, quantity, selectedVariant);
    if (added) {
      onClose();
      openDrawer();
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-end justify-center bg-cocoa-900/50 p-0 backdrop-blur-xs sm:items-center sm:p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="product-modal-title"
      onClick={onClose}
    >
      <div
        className="relative max-h-[92vh] w-full max-w-3xl overflow-y-auto rounded-t-3xl border border-beige-200 bg-cream-50 shadow-soft-lg sm:rounded-3xl"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Tutup detail produk"
          className="absolute right-4 top-4 z-10 flex h-10 w-10 items-center justify-center rounded-full border border-beige-200 bg-cream-50/90 text-cocoa-900 transition-colors hover:bg-beige-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cocoa-800"
        >
          <X className="h-5 w-5" />
        </button>

        <div className="grid grid-cols-1 md:grid-cols-12">
          {/* Product Image */}
          <div className="bg-[#F7F4EF] md:col-span-5 aspect-square md:aspect-auto md:min-h-[420px] p-4 sm:p-5">
            <div className="h-full w-full overflow-hidden rounded-2xl border-[6px] border-cream-50 bg-beige-50 ring-1 ring-beige-200/80 shadow-[inset_0_0_0_1px_rgba(255,255,255,0.6)]">
              <img
                src={product.image}
                alt={displayName}
                className="h-full w-full object-cover"
              />
            </div>
          </div>

          {/* Product Details */}
          <div className="flex flex-col justify-between p-6 sm:p-8 md:col-span-7 space-y-6">
            <div className="space-y-4">
              <div className="flex flex-wrap items-center gap-2">
                <span className="rounded-full bg-beige-100 px-3 py-1 text-xs font-semibold text-cocoa-800">
                  {product.category}
                </span>
                <span className="rounded-full border border-beige-300 px-3 py-1 text-xs font-medium text-stonegray-600">
                  {product.inStock ? businessConfig.stockSystem : "Stok Habis"}
                </span>
              </div>

              <h3
                id="product-modal-title"
                className="font-serif text-2xl font-bold text-cocoa-900 sm:text-3xl"
              >
                {displayName}
              </h3>

              <p className="text-xl font-bold text-cocoa-800">
                {formatRupiah(activePrice)}
              </p>

              <p className="text-sm leading-relaxed text-stonegray-600">
                {product.description
                  ? product.description
                  : "Deskripsi resmi produk ini sedang disiapkan dan akan diperbarui segera. Dibuat 100% alami tanpa tambahan air, gula, pengawet, maupun pewarna."}
              </p>

              {/* Variants Selector if available */}
              {product.variants.length > 0 && (
                <div className="space-y-2 pt-2">
                  <p className="text-xs font-bold uppercase tracking-wider text-cocoa-800">
                    Pilih Varian
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {product.variants.map((variant) => {
                      const active = selectedVariant?.id === variant.id;
                      return (
                        <button
                          key={variant.id}
                          type="button"
                          onClick={() => setSelectedVariant(variant)}
                          className={`min-h-[40px] rounded-full border px-4 py-1.5 text-xs font-semibold transition-all ${
                            active
                              ? "border-cocoa-800 bg-cocoa-800 text-cream-50"
                              : "border-beige-300 bg-cream-100 text-cocoa-900 hover:bg-beige-100"
                          }`}
                        >
                          {variant.label}
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}

              {/* Standards */}
              <div className="grid grid-cols-2 gap-2 pt-2 border-t border-beige-200">
                {businessConfig.highlights.slice(0, 4).map((hl) => (
                  <div key={hl} className="flex items-center gap-1.5 text-xs text-stonegray-600">
                    <Check className="h-3.5 w-3.5 text-cocoa-800 shrink-0" />
                    <span>{hl}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Action Area */}
            {orderable ? (
              <div className="flex flex-col gap-3 pt-4 border-t border-beige-200 sm:flex-row">
                <div className="inline-flex h-12 items-center justify-between rounded-full border border-beige-300 bg-cream-100 px-3 sm:w-36">
                  <button
                    type="button"
                    onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                    aria-label="Kurangi jumlah"
                    className="flex h-8 w-8 items-center justify-center rounded-full text-cocoa-900 hover:bg-beige-200"
                  >
                    <Minus className="h-4 w-4" />
                  </button>
                  <span className="text-sm font-bold text-cocoa-900">{quantity}</span>
                  <button
                    type="button"
                    onClick={() => setQuantity((q) => q + 1)}
                    aria-label="Tambah jumlah"
                    className="flex h-8 w-8 items-center justify-center rounded-full text-cocoa-900 hover:bg-beige-200"
                  >
                    <Plus className="h-4 w-4" />
                  </button>
                </div>

                <button
                  type="button"
                  onClick={handleAdd}
                  className="inline-flex h-12 flex-1 items-center justify-center gap-2 rounded-full bg-cocoa-800 px-6 text-sm font-semibold text-cream-50 transition-colors hover:bg-cocoa-900"
                >
                  <ShoppingBag className="h-4 w-4" />
                  <span>Tambah ke Keranjang</span>
                </button>
              </div>
            ) : (
              <div className="rounded-2xl border border-beige-300 bg-beige-100/70 p-4 text-xs leading-relaxed text-cocoa-900">
                <div className="flex items-start gap-2.5">
                  <Info className="h-4 w-4 shrink-0 text-cocoa-800 mt-0.5" />
                  <div>
                    <p className="font-semibold">
                      Detail Nama & Harga Produk Sedang Diperbarui
                    </p>
                    <p className="mt-1 text-stonegray-600">
                      Slot katalog #{String(product.slotNumber).padStart(2, "0")} siap menerima data resmi di{" "}
                      <code className="rounded bg-cream-50 px-1 py-0.5 text-[11px]">
                        src/config/products.ts
                      </code>
                      . Anda tetap dapat menanyakan ketersediaan varian langsung melalui WhatsApp resmi kami.
                    </p>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
