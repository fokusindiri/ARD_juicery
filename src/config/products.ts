import { ProductCategory, ProductItem } from "@/types/store";

/**
 * KAPASITAS KATALOG: 23 PRODUK ARD JUICERY
 * ---------------------------------------------------------------------------
 * Status saat ini: Nama produk, harga, foto, varian, dan deskripsi masih
 * menunggu konfirmasi data resmi dari pemilik brand ("Menyusul").
 *
 * Cara mengisi produk asli:
 * 1. Ubah `name` dari `null` menjadi nama produk asli (contoh: "Green Detox").
 * 2. Ubah `price` dari `null` menjadi angka Rupiah tanpa titik (contoh: 35000).
 * 3. Isi `description` dengan komposisi/deskripsi asli produk.
 * 4. Ganti `image` dengan path foto lokal di `public/images/products/...`.
 * 5. Jika produk memiliki pilihan ukuran/varian, tambahkan pada array `variants`.
 */

const CATEGORY_DISTRIBUTION: ProductCategory[] = [
  // Slot 1 - 8: 100% Natural Cold Pressed Juice
  "100% Natural Cold Pressed Juice",
  "100% Natural Cold Pressed Juice",
  "100% Natural Cold Pressed Juice",
  "100% Natural Cold Pressed Juice",
  "100% Natural Cold Pressed Juice",
  "100% Natural Cold Pressed Juice",
  "100% Natural Cold Pressed Juice",
  "100% Natural Cold Pressed Juice",
  // Slot 9 - 16: Plant Based Milk
  "Plant Based Milk",
  "Plant Based Milk",
  "Plant Based Milk",
  "Plant Based Milk",
  "Plant Based Milk",
  "Plant Based Milk",
  "Plant Based Milk",
  "Plant Based Milk",
  // Slot 17 - 23: Artisan Juice
  "Artisan Juice",
  "Artisan Juice",
  "Artisan Juice",
  "Artisan Juice",
  "Artisan Juice",
  "Artisan Juice",
  "Artisan Juice",
];

export const TOTAL_CATALOG_CAPACITY = 23;

export const productsConfig: ProductItem[] = Array.from(
  { length: TOTAL_CATALOG_CAPACITY },
  (_, index) => {
    const slotNumber = index + 1;
    const padded = String(slotNumber).padStart(2, "0");
    const category = CATEGORY_DISTRIBUTION[index];

    return {
      id: `ard-product-${padded}`,
      slotNumber,
      slug: `produk-${padded}`,
      name: null, // Menyusul dari pemilik brand
      category,
      price: null, // Menyusul dari pemilik brand
      description: null, // Menyusul dari pemilik brand
      image: "/images/product-placeholder.svg",
      inStock: true, // Sistem ready stock
      featured: slotNumber <= 6,
      variants: [], // Isi jika produk memiliki varian ukuran/kemasan
    };
  }
);
