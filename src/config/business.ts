export const businessConfig = {
  brandName: "ARD Juicery",
  ownerName: "Muhammad Reza Fahlefi",
  businessType: "Healthy Beverage / Minuman Sehat",
  establishedYear: 2022,
  tagline: "#healthylifestylestartwithARD",

  // Kontak & WhatsApp Order
  // Format nomor internasional tanpa '+' atau spasi untuk URL wa.me/[NOMOR]
  whatsappNumber: "6287814732854",
  whatsappDirectLink: "https://wa.me/message/VUIBMCWKRIKWL1",
  email: "ard.juicery@gmail.com",

  // Media Sosial
  socials: {
    instagramHandle: "@ard.juicery",
    instagramUrl: "https://www.instagram.com/ard.juicery",
    facebookName: "ARD Juicery",
    facebookUrl: "https://www.facebook.com/search/top?q=ARD%20Juicery",
    tiktokHandle: "@ard.juicery",
    tiktokUrl: "https://www.tiktok.com/@ard.juicery",
  },

  // Lokasi & Jam Layanan
  address:
    "Jalan Kemang Sari 4 No. 70, Jatibening Baru, Kecamatan Pondok Gede, Kota Bekasi, Jawa Barat",
  serviceArea: "Kota Bekasi dan Jabodetabek",
  operationalHours: "08.00–20.00 WIB",
  deliveryHours: "07.00–19.00 WIB",
  stockSystem: "Ready Stock",
  shippingFeePolicy:
    "Biaya pengiriman disesuaikan dan diinformasikan admin setelah form order terkirim di WhatsApp.",

  // Konfigurasi Google Maps (Perlu konfirmasi pin lokasi spesifik dari klien)
  googleMaps: {
    placeLabel: "ARD Juicery — Jatibening Baru, Pondok Gede, Kota Bekasi",
    isExactPinConfirmed: false,
    // Ganti URL di bawah jika link Google Maps pin resmi sudah dikonfirmasi klien
    mapsUrl:
      "https://www.google.com/maps/search/?api=1&query=Jalan+Kemang+Sari+4+No.+70+Jatibening+Baru+Pondok+Gede+Kota+Bekasi",
    embedUrl:
      "https://maps.google.com/maps?q=Jalan%20Kemang%20Sari%204%20No.%2070%2C%20Jatibening%20Baru%2C%20Pondok%20Gede%2C%20Bekasi&t=&z=15&ie=UTF8&iwloc=&output=embed",
  },

  // Cerita Brand & Keunggulan Resmi
  aboutStory: [
    "ARD Juicery merupakan brand minuman sehat yang berdiri sejak tahun 2022, menghadirkan pilihan minuman berbahan alami melalui produk 100% Natural Cold Pressed Juice, Plant Based Milk, dan Artisan Juice.",
    "Setiap produk ARD Juicery dibuat tanpa tambahan air, gula, pengawet, maupun pewarna. Mengutamakan bahan alami untuk menghadirkan pengalaman menikmati minuman yang lebih sehat dan berkualitas.",
  ],

  targetAudienceNote: {
    description:
      "Konsumen yang menjalani gaya hidup sehat, pecinta minuman natural, individu yang memperhatikan asupan nutrisi, serta masyarakat yang mencari alternatif minuman tanpa bahan tambahan sintetis.",
    isConfirmedByClient: false,
  },

  highlights: [
    "100% Natural",
    "Tanpa tambahan air",
    "Tanpa tambahan gula",
    "Tanpa pengawet",
    "Tanpa pewarna",
    "Dairy Free",
    "Gluten Free",
    "Soy Free",
  ],

  categories: [
    {
      name: "100% Natural Cold Pressed Juice" as const,
      summary:
        "Sari buah dan sayuran alami tanpa tambahan air, gula, pengawet, maupun pewarna.",
    },
    {
      name: "Plant Based Milk" as const,
      summary:
        "Susu nabati alami yang bebas dairy, bebas gluten, dan bebas kedelai.",
    },
    {
      name: "Artisan Juice" as const,
      summary:
        "Racikan jus alami berkarakter untuk menemani rutinitas gaya hidup sehat harian.",
    },
  ],
};
