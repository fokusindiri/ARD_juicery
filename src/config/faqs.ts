import { FAQItem } from "@/types/store";
import { businessConfig } from "./business";

export const faqsConfig: FAQItem[] = [
  {
    id: "faq-ingredients",
    question: "Apakah produk ARD Juicery menggunakan tambahan air, gula, atau pengawet?",
    answer:
      "Tidak. Setiap produk ARD Juicery dibuat 100% dari bahan alami tanpa tambahan air, tanpa tambahan gula, tanpa pengawet, dan tanpa pewarna. Seluruh produk juga Dairy Free, Gluten Free, dan Soy Free.",
  },
  {
    id: "faq-categories",
    question: "Apa saja kategori minuman yang tersedia di ARD Juicery?",
    answer:
      "ARD Juicery menghadirkan 3 kategori minuman sehat berbahan alami: 100% Natural Cold Pressed Juice, Plant Based Milk, dan Artisan Juice dengan total kapasitas 23 varian produk.",
  },
  {
    id: "faq-stock-order",
    question: "Bagaimana sistem pemesanan dan ketersediaan stok?",
    answer: `ARD Juicery menerapkan sistem ${businessConfig.stockSystem}. Pemesanan dilakukan melalui website ini yang otomatis menyusun format pesanan ke WhatsApp resmi ARD Juicery (${businessConfig.whatsappNumber}). Pesanan baru diproses setelah Anda menekan tombol Kirim di aplikasi WhatsApp.`,
  },
  {
    id: "faq-hours",
    question: "Kapan jam operasional dan jam pengiriman ARD Juicery?",
    answer: `Jam operasional layanan ARD Juicery adalah pukul ${businessConfig.operationalHours}, sedangkan jam pengiriman berlangsung pada pukul ${businessConfig.deliveryHours}.`,
  },
  {
    id: "faq-shipping",
    question: "Wilayah mana saja yang dijangkau dan bagaimana perhitungan ongkos kirim?",
    answer: `ARD Juicery melayani pengiriman untuk wilayah ${businessConfig.serviceArea} dari lokasi kami di ${businessConfig.address}. Biaya pengiriman akan disesuaikan dengan alamat tujuan dan diinformasikan setelah form order terkirim di WhatsApp.`,
  },
];
