# ARD Juicery — Website Toko Online (Next.js App Router + TypeScript + Tailwind CSS)

Website toko online siap-deploy untuk **ARD Juicery** (`#healthylifestylestartwithARD`), brand minuman sehat alami yang berdiri sejak tahun 2022 di Kota Bekasi.

## Fitur Utama
- **Identitas & Cerita Brand Resmi**: Menampilkan profil ARD Juicery (pemilik: Muhammad Reza Fahlefi), 8 keunggulan produk (`100% Natural`, tanpa air, tanpa gula, tanpa pengawet, tanpa pewarna, `Dairy Free`, `Gluten Free`, `Soy Free`), serta 3 lini kategori utama.
- **Kapasitas Katalog 23 Produk**: Siap menampung 23 produk di kategori *100% Natural Cold Pressed Juice*, *Plant Based Milk*, dan *Artisan Juice* lengkap dengan filter kategori, pencarian, modal detail produk, dan dukungan varian tanpa data fiktif.
- **Keranjang Belanja (`localStorage`)**: Penyimpanan keranjang sisi klien yang aman dari *hydration mismatch*, kontrol tambah/kurang/hapus item, subtotal otomatis, dan notifikasi saat item ditambahkan.
- **Checkout & Order Otomatis via WhatsApp**: Validasi form pemesanan (nama, nomor WhatsApp, metode kirim/ambil, alamat Bekasi/Jabodetabek, catatan) dan penyusunan pesan otomatis dengan `encodeURIComponent` menuju `https://wa.me/6287814732854`, disertai informasi jelas bahwa pesanan baru terkirim setelah pengguna menekan tombol **Kirim** di WhatsApp.
- **Carousel Testimoni Auto-Play Seamless**: Mendukung infinite horizontal loop halus, jeda otomatis saat *hover* atau sentuhan (*touch*), tombol kontrol *pause/play*, kepatuhan terhadap `prefers-reduced-motion`, serta tampilan *editorial placeholder* selama testimoni asli belum diisi.
- **Lokasi, Jam Layanan & FAQ**: Informasi jam operasional (`08.00–20.00 WIB`), jam pengiriman (`07.00–19.00 WIB`), embed Google Maps, FAQ interaktif, dan tautan media sosial resmi.

## Struktur Folder
```text
ard-juicery-web/
├── package.json
├── next.config.mjs
├── tailwind.config.ts
├── tsconfig.json
├── README.md
├── public/
│   └── images/
│       ├── hero-placeholder.svg
│       ├── logo-placeholder.svg
│       └── product-placeholder.svg
└── src/
    ├── app/
    │   ├── globals.css
    │   ├── layout.tsx
    │   └── page.tsx
    ├── components/
    │   ├── AboutAndHighlights.tsx
    │   ├── CartDrawerAndCheckout.tsx
    │   ├── CatalogSection.tsx
    │   ├── ContactAndLocation.tsx
    │   ├── FAQSection.tsx
    │   ├── Footer.tsx
    │   ├── HeroSection.tsx
    │   ├── Navbar.tsx
    │   ├── ProductDetailModal.tsx
    │   └── TestimonialCarousel.tsx
    ├── config/
    │   ├── business.ts
    │   ├── faqs.ts
    │   ├── products.ts
    │   └── testimonials.ts
    ├── context/
    │   └── CartContext.tsx
    ├── lib/
    │   └── format.ts
    └── types/
        └── store.ts
```

## Cara Menjalankan di Lokal
1. Ekstrak file ZIP dan masuk ke folder project:
   ```bash
   cd ard-juicery-web
   ```
2. Install dependency:
   ```bash
   npm install
   ```
3. Jalankan server development:
   ```bash
   npm run dev
   ```
4. Buka `http://localhost:3000` di browser.

## Panduan Konfigurasi & Pembaruan Data
Seluruh data bisnis dipisahkan di folder `src/config/` agar mudah diperbarui tanpa mengubah komponen UI:
- **Data Bisnis, Nomor WhatsApp & Pin Google Maps (`src/config/business.ts`)**:
  - Ubah `whatsappNumber` (format `628...`) jika nomor order berubah.
  - Perbarui `googleMaps.mapsUrl` dan `googleMaps.embedUrl` serta ubah `isExactPinConfirmed: true` setelah pin lokasi Google Maps dikonfirmasi pemilik.
- **Data 23 Produk (`src/config/products.ts`)**:
  - Isi properti `name`, `price` (angka Rupiah), `description`, `image`, dan `variants` pada masing-masing dari 23 slot produk. Setelah `name` dan `price` terisi, tombol **Tambah ke Keranjang** otomatis aktif.
- **Foto Produk & Hero (`public/images/`)**:
  - Simpan foto studio produk di `public/images/products/` lalu arahkan path `image` di `src/config/products.ts` ke file tersebut. Ganti `public/images/hero-placeholder.svg` dengan foto hero asli jika sudah tersedia.
- **Testimoni Pelanggan (`src/config/testimonials.ts`)**:
  - Tambahkan objek testimoni asli ke array `testimonialsConfig`. Carousel otomatis akan langsung aktif.

## Build & Deploy ke Vercel
1. Jalankan pemeriksaan build produksi:
   ```bash
   npm run build
   ```
2. Push repository ke GitHub/GitLab/Bitbucket.
3. Import project di [Vercel](https://vercel.com), pastikan **Root Directory** mengarah ke folder yang berisi `package.json`, lalu klik **Deploy** (tidak memerlukan environment variable tambahan).
