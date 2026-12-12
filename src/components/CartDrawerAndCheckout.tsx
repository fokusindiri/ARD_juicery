"use client";

import React, { useEffect, useState } from "react";
import {
  AlertCircle,
  ArrowLeft,
  CheckCircle2,
  ExternalLink,
  Minus,
  Plus,
  ShoppingBag,
  Trash2,
  X,
} from "lucide-react";
import { useCart } from "@/context/CartContext";
import {
  buildWhatsappOrderUrl,
  formatRupiah,
  isWhatsappConfigured,
  OrderFormPayload,
} from "@/lib/format";
import { businessConfig } from "@/config/business";

interface FormErrors {
  customerName?: string;
  customerWhatsapp?: string;
  deliveryAddress?: string;
}

export function CartDrawerAndCheckout() {
  const {
    items,
    totalItems,
    subtotal,
    isDrawerOpen,
    toastMessage,
    closeDrawer,
    updateQuantity,
    removeItem,
    dismissToast,
  } = useCart();

  const [step, setStep] = useState<"cart" | "checkout">("cart");
  const [form, setForm] = useState<OrderFormPayload>({
    customerName: "",
    customerWhatsapp: "",
    fulfillmentMethod: "delivery",
    deliveryAddress: "",
    notes: "",
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [preparedWaUrl, setPreparedWaUrl] = useState<string | null>(null);

  const waConfigured = isWhatsappConfigured(businessConfig.whatsappNumber);

  useEffect(() => {
    if (!isDrawerOpen) {
      setStep("cart");
      setPreparedWaUrl(null);
    }
  }, [isDrawerOpen]);

  useEffect(() => {
    if (!isDrawerOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeDrawer();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [isDrawerOpen, closeDrawer]);

  const validateForm = (): boolean => {
    const nextErrors: FormErrors = {};
    if (!form.customerName.trim() || form.customerName.trim().length < 2) {
      nextErrors.customerName = "Nama pemesan wajib diisi (minimal 2 karakter).";
    }
    const cleanPhone = form.customerWhatsapp.replace(/[^0-9]/g, "");
    if (!cleanPhone || cleanPhone.length < 9) {
      nextErrors.customerWhatsapp =
        "Nomor WhatsApp wajib diisi dengan format yang valid (contoh: 0812xxxxxxxx).";
    }
    if (
      form.fulfillmentMethod === "delivery" &&
      (!form.deliveryAddress.trim() || form.deliveryAddress.trim().length < 8)
    ) {
      nextErrors.deliveryAddress =
        "Alamat pengiriman lengkap (area Bekasi / Jabodetabek) wajib diisi.";
    }
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handlePrepareOrder = (e: React.FormEvent) => {
    e.preventDefault();
    if (items.length === 0) return;
    if (!validateForm()) return;

    const url = buildWhatsappOrderUrl(items, subtotal, form);
    setPreparedWaUrl(url);
  };

  return (
    <>
      {/* Toast Notification when product added */}
      {toastMessage && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-5 right-5 z-50 flex max-w-sm items-center gap-3 rounded-2xl border border-cocoa-700 bg-cocoa-900 px-4 py-3 text-sm text-cream-50 shadow-soft-lg"
        >
          <CheckCircle2 className="h-4 w-4 shrink-0 text-beige-300" />
          <span className="flex-1">{toastMessage}</span>
          <button
            type="button"
            onClick={dismissToast}
            aria-label="Tutup notifikasi"
            className="text-beige-300 hover:text-cream-50"
          >
            <X className="h-4 w-4" />
          </button>
        </div>
      )}

      {/* Drawer Backdrop & Panel */}
      {isDrawerOpen && (
        <div
          className="fixed inset-0 z-50 flex justify-end bg-cocoa-900/50 backdrop-blur-xs"
          role="dialog"
          aria-modal="true"
          aria-label="Keranjang Belanja dan Checkout"
          onClick={closeDrawer}
        >
          <div
            className="flex h-full w-full max-w-md flex-col bg-cream-50 shadow-soft-lg"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Drawer Header */}
            <div className="flex items-center justify-between border-b border-beige-200 px-5 py-4">
              <div className="flex items-center gap-2.5">
                {step === "checkout" && (
                  <button
                    type="button"
                    onClick={() => {
                      setStep("cart");
                      setPreparedWaUrl(null);
                    }}
                    aria-label="Kembali ke keranjang"
                    className="flex h-9 w-9 items-center justify-center rounded-full border border-beige-200 text-cocoa-900 hover:bg-beige-100"
                  >
                    <ArrowLeft className="h-4 w-4" />
                  </button>
                )}
                <div>
                  <h2 className="font-serif text-xl font-bold text-cocoa-900">
                    {step === "cart"
                      ? `Keranjang (${totalItems})`
                      : "Form Pemesanan WhatsApp"}
                  </h2>
                  <p className="text-xs text-stonegray-500">
                    {businessConfig.brandName} • {businessConfig.stockSystem}
                  </p>
                </div>
              </div>

              <button
                type="button"
                onClick={closeDrawer}
                aria-label="Tutup panel keranjang"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-beige-200 text-cocoa-900 hover:bg-beige-100"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {/* Drawer Body */}
            <div className="flex-1 overflow-y-auto px-5 py-5">
              {items.length === 0 ? (
                /* Empty State */
                <div className="flex h-full flex-col items-center justify-center text-center space-y-4 py-12">
                  <div className="flex h-16 w-16 items-center justify-center rounded-full bg-beige-100 text-cocoa-800">
                    <ShoppingBag className="h-7 w-7" aria-hidden="true" />
                  </div>
                  <div className="space-y-1">
                    <p className="font-serif text-xl font-bold text-cocoa-900">
                      Keranjang Belanja Kosong
                    </p>
                    <p className="max-w-xs text-sm text-stonegray-600">
                      Pilih minuman alami favorit Anda dari katalog untuk mulai menyusun pesanan WhatsApp.
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={closeDrawer}
                    className="min-h-[44px] rounded-full bg-cocoa-800 px-6 py-2.5 text-sm font-semibold text-cream-50 hover:bg-cocoa-900"
                  >
                    Lihat Katalog
                  </button>
                </div>
              ) : step === "cart" ? (
                /* Cart Items List */
                <div className="space-y-4">
                  {items.map((item) => (
                    <div
                      key={item.cartKey}
                      className="flex gap-3.5 rounded-2xl border border-beige-200 bg-cream-100/60 p-3.5"
                    >
                      <img
                        src={item.image}
                        alt={item.productName}
                        className="h-20 w-16 shrink-0 rounded-xl object-cover bg-beige-100"
                      />
                      <div className="flex flex-1 flex-col justify-between">
                        <div>
                          <p className="text-[11px] font-semibold text-cocoa-700">
                            {item.category}
                          </p>
                          <p className="font-serif text-base font-bold text-cocoa-900 leading-snug">
                            {item.productName}
                          </p>
                          {item.variantLabel && (
                            <p className="text-xs text-stonegray-500">
                              Varian: {item.variantLabel}
                            </p>
                          )}
                          <p className="mt-1 text-xs font-semibold text-cocoa-800">
                            {formatRupiah(item.unitPrice)}
                          </p>
                        </div>

                        <div className="mt-2 flex items-center justify-between">
                          <div className="inline-flex items-center rounded-full border border-beige-300 bg-cream-50 px-1.5 py-0.5">
                            <button
                              type="button"
                              onClick={() =>
                                updateQuantity(item.cartKey, item.quantity - 1)
                              }
                              aria-label={`Kurangi jumlah ${item.productName}`}
                              className="flex h-7 w-7 items-center justify-center rounded-full text-cocoa-900 hover:bg-beige-100"
                            >
                              <Minus className="h-3.5 w-3.5" />
                            </button>
                            <span className="min-w-[24px] text-center text-xs font-bold text-cocoa-900">
                              {item.quantity}
                            </span>
                            <button
                              type="button"
                              onClick={() =>
                                updateQuantity(item.cartKey, item.quantity + 1)
                              }
                              aria-label={`Tambah jumlah ${item.productName}`}
                              className="flex h-7 w-7 items-center justify-center rounded-full text-cocoa-900 hover:bg-beige-100"
                            >
                              <Plus className="h-3.5 w-3.5" />
                            </button>
                          </div>

                          <button
                            type="button"
                            onClick={() => removeItem(item.cartKey)}
                            aria-label={`Hapus ${item.productName} dari keranjang`}
                            className="flex h-8 w-8 items-center justify-center rounded-full text-stonegray-500 hover:bg-beige-200 hover:text-cocoa-900"
                          >
                            <Trash2 className="h-4 w-4" />
                          </button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                /* Checkout Form */
                <form
                  id="whatsapp-checkout-form"
                  onSubmit={handlePrepareOrder}
                  noValidate
                  className="space-y-4"
                >
                  {!waConfigured && (
                    <div className="rounded-2xl border border-amber-300 bg-amber-50 p-3.5 text-xs text-amber-900">
                      Nomor WhatsApp bisnis belum dikonfigurasi dengan format 628xxx di{" "}
                      <code>src/config/business.ts</code>.
                    </div>
                  )}

                  <div>
                    <label
                      htmlFor="customer-name"
                      className="block text-xs font-bold uppercase tracking-wider text-cocoa-900"
                    >
                      Nama Lengkap Pemesan <span className="text-red-600">*</span>
                    </label>
                    <input
                      id="customer-name"
                      type="text"
                      required
                      value={form.customerName}
                      onChange={(e) => {
                        setForm({ ...form, customerName: e.target.value });
                        setPreparedWaUrl(null);
                      }}
                      placeholder="Masukkan nama Anda"
                      className="mt-1.5 h-11 w-full rounded-xl border border-beige-300 bg-cream-100 px-3.5 text-sm text-cocoa-900 focus:border-cocoa-800 focus:bg-cream-50 focus:outline-none"
                    />
                    {errors.customerName && (
                      <p className="mt-1 flex items-center gap-1 text-xs text-red-700">
                        <AlertCircle className="h-3.5 w-3.5 shrink-0" />
                        <span>{errors.customerName}</span>
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="customer-wa"
                      className="block text-xs font-bold uppercase tracking-wider text-cocoa-900"
                    >
                      Nomor WhatsApp Aktif <span className="text-red-600">*</span>
                    </label>
                    <input
                      id="customer-wa"
                      type="tel"
                      required
                      value={form.customerWhatsapp}
                      onChange={(e) => {
                        setForm({ ...form, customerWhatsapp: e.target.value });
                        setPreparedWaUrl(null);
                      }}
                      placeholder="Contoh: 081234567890"
                      className="mt-1.5 h-11 w-full rounded-xl border border-beige-300 bg-cream-100 px-3.5 text-sm text-cocoa-900 focus:border-cocoa-800 focus:bg-cream-50 focus:outline-none"
                    />
                    {errors.customerWhatsapp && (
                      <p className="mt-1 flex items-center gap-1 text-xs text-red-700">
                        <AlertCircle className="h-3.5 w-3.5 shrink-0" />
                        <span>{errors.customerWhatsapp}</span>
                      </p>
                    )}
                  </div>

                  <div>
                    <span className="block text-xs font-bold uppercase tracking-wider text-cocoa-900">
                      Metode Penerimaan <span className="text-red-600">*</span>
                    </span>
                    <div className="mt-1.5 grid grid-cols-2 gap-2">
                      <button
                        type="button"
                        onClick={() => {
                          setForm({ ...form, fulfillmentMethod: "delivery" });
                          setPreparedWaUrl(null);
                        }}
                        className={`min-h-[42px] rounded-xl border px-3 py-2 text-xs font-semibold transition-colors ${
                          form.fulfillmentMethod === "delivery"
                            ? "border-cocoa-800 bg-cocoa-800 text-cream-50"
                            : "border-beige-300 bg-cream-100 text-cocoa-900"
                        }`}
                      >
                        Kirim Kurir
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          setForm({ ...form, fulfillmentMethod: "pickup" });
                          setPreparedWaUrl(null);
                        }}
                        className={`min-h-[42px] rounded-xl border px-3 py-2 text-xs font-semibold transition-colors ${
                          form.fulfillmentMethod === "pickup"
                            ? "border-cocoa-800 bg-cocoa-800 text-cream-50"
                            : "border-beige-300 bg-cream-100 text-cocoa-900"
                        }`}
                      >
                        Ambil di Lokasi
                      </button>
                    </div>
                  </div>

                  {form.fulfillmentMethod === "delivery" ? (
                    <div>
                      <label
                        htmlFor="delivery-address"
                        className="block text-xs font-bold uppercase tracking-wider text-cocoa-900"
                      >
                        Alamat Pengiriman ({businessConfig.serviceArea}){" "}
                        <span className="text-red-600">*</span>
                      </label>
                      <textarea
                        id="delivery-address"
                        rows={3}
                        required
                        value={form.deliveryAddress}
                        onChange={(e) => {
                          setForm({ ...form, deliveryAddress: e.target.value });
                          setPreparedWaUrl(null);
                        }}
                        placeholder="Jalan, nomor rumah, kelurahan, kecamatan, kota..."
                        className="mt-1.5 w-full rounded-xl border border-beige-300 bg-cream-100 p-3 text-sm text-cocoa-900 focus:border-cocoa-800 focus:bg-cream-50 focus:outline-none"
                      />
                      {errors.deliveryAddress && (
                        <p className="mt-1 flex items-center gap-1 text-xs text-red-700">
                          <AlertCircle className="h-3.5 w-3.5 shrink-0" />
                          <span>{errors.deliveryAddress}</span>
                        </p>
                      )}
                    </div>
                  ) : (
                    <div className="rounded-xl border border-beige-200 bg-beige-100/70 p-3 text-xs text-cocoa-900">
                      <p className="font-semibold">Alamat Pengambilan:</p>
                      <p className="mt-0.5 text-stonegray-600">
                        {businessConfig.address} ({businessConfig.operationalHours})
                      </p>
                    </div>
                  )}

                  <div>
                    <label
                      htmlFor="order-notes"
                      className="block text-xs font-bold uppercase tracking-wider text-cocoa-900"
                    >
                      Catatan Pesanan (Opsional)
                    </label>
                    <input
                      id="order-notes"
                      type="text"
                      value={form.notes}
                      onChange={(e) => {
                        setForm({ ...form, notes: e.target.value });
                        setPreparedWaUrl(null);
                      }}
                      placeholder="Contoh: Kirim jam 09.00 WIB atau titip satpam"
                      className="mt-1.5 h-11 w-full rounded-xl border border-beige-300 bg-cream-100 px-3.5 text-sm text-cocoa-900 focus:border-cocoa-800 focus:bg-cream-50 focus:outline-none"
                    />
                  </div>

                  {/* Order Summary Box */}
                  <div className="rounded-2xl border border-beige-200 bg-cream-100 p-4 space-y-2 text-xs">
                    <p className="font-bold uppercase tracking-wider text-cocoa-900">
                      Ringkasan Item ({totalItems})
                    </p>
                    {items.map((item) => (
                      <div
                        key={item.cartKey}
                        className="flex justify-between gap-2 text-stonegray-700"
                      >
                        <span>
                          {item.quantity}x {item.productName}
                          {item.variantLabel ? ` (${item.variantLabel})` : ""}
                        </span>
                        <span className="font-semibold text-cocoa-900">
                          {formatRupiah(item.unitPrice * item.quantity)}
                        </span>
                      </div>
                    ))}
                    <div className="border-t border-beige-300 pt-2 flex justify-between text-sm font-bold text-cocoa-900">
                      <span>Subtotal</span>
                      <span>{formatRupiah(subtotal)}</span>
                    </div>
                    <p className="text-[11px] text-stonegray-600">
                      * {businessConfig.shippingFeePolicy}
                    </p>
                  </div>

                  {/* Explicit Disclosure & WhatsApp Launch Action */}
                  <div className="rounded-2xl border border-beige-300 bg-beige-100/80 p-3.5 text-xs leading-relaxed text-cocoa-900">
                    <strong>Penting:</strong> Pesanan Anda <strong>baru terkirim</strong> setelah Anda membuka tautan WhatsApp dan menekan tombol <strong>Kirim (Send)</strong> di aplikasi WhatsApp.
                  </div>

                  {preparedWaUrl && (
                    <a
                      href={preparedWaUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-full bg-emerald-700 px-6 py-3 text-sm font-semibold text-white shadow-soft transition-colors hover:bg-emerald-800"
                    >
                      <span>Buka WhatsApp & Kirim Pesanan</span>
                      <ExternalLink className="h-4 w-4" aria-hidden="true" />
                    </a>
                  )}
                </form>
              )}
            </div>

            {/* Drawer Footer */}
            {items.length > 0 && (
              <div className="border-t border-beige-200 bg-cream-50 p-5 space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-sm text-stonegray-600">Subtotal Produk</span>
                  <span className="font-serif text-xl font-bold text-cocoa-900">
                    {formatRupiah(subtotal)}
                  </span>
                </div>

                {step === "cart" ? (
                  <button
                    type="button"
                    onClick={() => setStep("checkout")}
                    className="inline-flex min-h-[48px] w-full items-center justify-center rounded-full bg-cocoa-800 px-6 py-3 text-sm font-semibold text-cream-50 transition-colors hover:bg-cocoa-900"
                  >
                    Lanjut ke Form Pemesanan
                  </button>
                ) : (
                  <button
                    type="submit"
                    form="whatsapp-checkout-form"
                    disabled={!waConfigured}
                    className="inline-flex min-h-[48px] w-full items-center justify-center rounded-full bg-cocoa-800 px-6 py-3 text-sm font-semibold text-cream-50 transition-colors hover:bg-cocoa-900 disabled:cursor-not-allowed disabled:opacity-50"
                  >
                    Siapkan Format Pesanan WhatsApp
                  </button>
                )}
              </div>
            )}
          </div>
        </div>
      )}
    </>
  );
}
