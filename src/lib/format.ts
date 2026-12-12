import { CartItem, ProductItem } from "@/types/store";
import { businessConfig } from "@/config/business";

export function formatRupiah(amount: number | null): string {
  if (amount === null || Number.isNaN(amount)) {
    return "Harga Menyusul";
  }
  return new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    maximumFractionDigits: 0,
  }).format(amount);
}

export function getProductDisplayName(product: ProductItem): string {
  if (product.name && product.name.trim().length > 0) {
    return product.name.trim();
  }
  return `Produk #${String(product.slotNumber).padStart(2, "0")} (Nama Menyusul)`;
}

export function isProductOrderable(product: ProductItem): boolean {
  const hasNamedProduct = Boolean(product.name && product.name.trim().length > 0);
  const hasBasePrice = typeof product.price === "number" && product.price > 0;
  const hasVariantPrice = product.variants.some(
    (v) => typeof v.price === "number" && v.price > 0
  );
  return product.inStock && hasNamedProduct && (hasBasePrice || hasVariantPrice);
}

export function sanitizeWhatsappNumber(rawNumber: string): string {
  return rawNumber.replace(/[^0-9]/g, "");
}

export function isWhatsappConfigured(rawNumber: string): boolean {
  const clean = sanitizeWhatsappNumber(rawNumber);
  return clean.length >= 10 && clean.startsWith("62");
}

export interface OrderFormPayload {
  customerName: string;
  customerWhatsapp: string;
  fulfillmentMethod: "delivery" | "pickup";
  deliveryAddress: string;
  notes: string;
}

export function buildWhatsappOrderUrl(
  items: CartItem[],
  subtotal: number,
  form: OrderFormPayload
): string | null {
  const cleanPhone = sanitizeWhatsappNumber(businessConfig.whatsappNumber);
  if (!isWhatsappConfigured(cleanPhone)) {
    return null;
  }

  const itemLines = items
    .map((item, idx) => {
      const variantText = item.variantLabel ? ` [${item.variantLabel}]` : "";
      const lineTotal = item.unitPrice * item.quantity;
      return `${idx + 1}. ${item.productName}${variantText} (${item.category})\n   Jumlah: ${item.quantity} x ${formatRupiah(item.unitPrice)} = ${formatRupiah(lineTotal)}`;
    })
    .join("\n");

  const methodText =
    form.fulfillmentMethod === "delivery"
      ? `Pengiriman (Jam kirim: ${businessConfig.deliveryHours})`
      : `Ambil di Lokasi (${businessConfig.address})`;

  const addressLine =
    form.fulfillmentMethod === "delivery"
      ? `Alamat Pengiriman: ${form.deliveryAddress.trim()}`
      : `Lokasi Pengambilan: ${businessConfig.address}`;

  const notesLine = form.notes.trim() ? form.notes.trim() : "-";

  const message = [
    `Halo ${businessConfig.brandName}, saya ingin melakukan pemesanan:`,
    "",
    "*DATA PEMESAN*",
    `Nama: ${form.customerName.trim()}`,
    `No. WhatsApp: ${form.customerWhatsapp.trim()}`,
    `Metode: ${methodText}`,
    addressLine,
    "",
    "*RINGKASAN PESANAN*",
    itemLines,
    "",
    `*Subtotal Produk: ${formatRupiah(subtotal)}*`,
    `Biaya Pengiriman: ${businessConfig.shippingFeePolicy}`,
    `Catatan: ${notesLine}`,
    "",
    "Mohon konfirmasi ketersediaan stok dan total beserta biaya pengiriman. Terima kasih!",
  ].join("\n");

  return `https://wa.me/${cleanPhone}?text=${encodeURIComponent(message)}`;
}