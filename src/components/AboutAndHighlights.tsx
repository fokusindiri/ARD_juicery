import React from "react";
import { CheckCircle2, Leaf, MapPin, Shield } from "lucide-react";
import { businessConfig } from "@/config/business";

export function AboutAndHighlights() {
  return (
    <section
      id="tentang"
      className="border-y border-beige-200/80 bg-cream-100/60 py-16 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Story + Highlights Grid */}
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-start">
          <div className="lg:col-span-6 space-y-5">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-cocoa-700">
              Tentang {businessConfig.brandName}
            </p>
            <h2 className="font-serif text-3xl font-bold text-cocoa-900 sm:text-4xl leading-tight">
              Kesegaran Bahan Alami Sejak {businessConfig.establishedYear}
            </h2>

            <div className="space-y-4 text-base leading-relaxed text-stonegray-600">
              {businessConfig.aboutStory.map((paragraph, idx) => (
                <p key={idx}>{paragraph}</p>
              ))}
            </div>

            <div className="rounded-2xl border border-beige-200 bg-cream-50 p-5 space-y-2">
              <div className="flex items-center gap-2 text-sm font-semibold text-cocoa-900">
                <MapPin className="h-4 w-4 text-cocoa-700 shrink-0" aria-hidden="true" />
                <span>Diproduksi di Kota Bekasi untuk Jabodetabek</span>
              </div>
              <p className="text-sm text-stonegray-600 leading-relaxed">
                {businessConfig.address}. Melayani pemesanan sistem{" "}
                <span className="font-medium text-cocoa-800">
                  {businessConfig.stockSystem}
                </span>{" "}
                setiap hari pukul {businessConfig.operationalHours}.
              </p>
            </div>
          </div>

          {/* 8 Product Advantages */}
          <div className="lg:col-span-6">
            <div className="rounded-3xl border border-beige-200 bg-cream-50 p-6 shadow-soft sm:p-8">
              <div className="flex items-center gap-3 mb-6">
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-beige-100 text-cocoa-800">
                  <Shield className="h-5 w-5" aria-hidden="true" />
                </div>
                <div>
                  <h3 className="font-serif text-2xl font-bold text-cocoa-900">
                    Keunggulan Produk
                  </h3>
                  <p className="text-xs text-stonegray-500">
                    Standar komposisi alami {businessConfig.brandName}
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                {businessConfig.highlights.map((item) => (
                  <div
                    key={item}
                    className="flex items-center gap-3 rounded-2xl border border-beige-200/80 bg-cream-100/70 px-4 py-3.5 transition-colors hover:bg-beige-100"
                  >
                    <CheckCircle2
                      className="h-5 w-5 shrink-0 text-cocoa-800"
                      aria-hidden="true"
                    />
                    <span className="text-sm font-semibold text-cocoa-900">
                      {item}
                    </span>
                  </div>
                ))}
              </div>

              <p className="mt-6 text-xs leading-relaxed text-stonegray-500">
                {businessConfig.tagline} — Pilihan minuman alami tanpa bahan tambahan sintetis.
              </p>
            </div>
          </div>
        </div>

        {/* 3 Product Categories Overview */}
        <div className="mt-16 pt-12 border-t border-beige-200">
          <div className="mb-8 flex flex-col justify-between gap-2 sm:flex-row sm:items-end">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-cocoa-700">
                Kategori Minuman
              </p>
              <h3 className="mt-1 font-serif text-2xl font-bold text-cocoa-900 sm:text-3xl">
                Tiga Lini Produk Alami
              </h3>
            </div>
            <p className="text-sm text-stonegray-500">
              Total kapasitas katalog: 23 produk
            </p>
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            {businessConfig.categories.map((cat, idx) => (
              <div
                key={cat.name}
                className="group rounded-3xl border border-beige-200 bg-cream-50 p-6 shadow-soft transition-all duration-300 hover:-translate-y-1 hover:shadow-soft-lg"
              >
                <div className="flex items-center justify-between">
                  <span className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-beige-100 text-cocoa-800">
                    <Leaf className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <span className="text-xs font-semibold text-stonegray-500">
                    0{idx + 1}
                  </span>
                </div>
                <h4 className="mt-5 font-serif text-xl font-bold text-cocoa-900">
                  {cat.name}
                </h4>
                <p className="mt-2 text-sm leading-relaxed text-stonegray-600">
                  {cat.summary}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
