import React from "react";
import Link from "next/link";
import { ArrowRight, Clock, ShieldCheck, Sparkles } from "lucide-react";
import { businessConfig } from "@/config/business";

export function HeroSection() {
  return (
    <section
      id="beranda"
      className="relative overflow-hidden bg-gradient-to-b from-cream-100 via-cream-50 to-cream-50 pt-8 pb-16 sm:pt-14 sm:pb-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Copy Column */}
          <div className="lg:col-span-7 space-y-6">
            <div className="inline-flex items-center gap-2 rounded-full border border-beige-300 bg-beige-100/80 px-4 py-1.5 text-xs font-semibold tracking-wide text-cocoa-800">
              <Sparkles className="h-3.5 w-3.5 text-cocoa-700" aria-hidden="true" />
              <span>{businessConfig.tagline}</span>
            </div>

            <h1 className="font-serif text-4xl font-bold tracking-tight text-cocoa-900 sm:text-5xl lg:text-6xl leading-[1.12]">
              Real Ingredients, Nothing Extra, Just Nature
            </h1>

            <p className="max-w-2xl text-base leading-relaxed text-stonegray-600 sm:text-lg">
              Sejak {businessConfig.establishedYear}, {businessConfig.brandName} menghadirkan{" "}
              <strong className="font-semibold text-cocoa-800">
                100% Natural Cold Pressed Juice
              </strong>
              ,{" "}
              <strong className="font-semibold text-cocoa-800">
                Plant Based Milk
              </strong>
              , dan{" "}
              <strong className="font-semibold text-cocoa-800">
                Artisan Juice
              </strong>
              . Dibuat murni tanpa tambahan air, gula, pengawet, maupun pewarna.
            </p>

            {/* Primary & Secondary CTAs */}
            <div className="flex flex-col gap-3 pt-2 sm:flex-row sm:items-center">
              <Link
                href="/#katalog"
                className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-full bg-cocoa-800 px-7 py-3.5 text-sm font-semibold text-cream-50 shadow-soft transition-all hover:bg-cocoa-900 hover:shadow-soft-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cocoa-800 focus-visible:ring-offset-2"
              >
                <span>Belanja Sekarang</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>

              <Link
                href="/#tentang"
                className="inline-flex min-h-[48px] items-center justify-center rounded-full border border-beige-300 bg-cream-50 px-7 py-3.5 text-sm font-semibold text-cocoa-900 transition-colors hover:bg-beige-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cocoa-800"
              >
                Kenali ARD Juicery
              </Link>
            </div>

            {/* Quick Operational Metadata */}
            <div className="grid grid-cols-1 gap-3 border-t border-beige-200 pt-6 sm:grid-cols-2">
              <div className="flex items-start gap-3">
                <div className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-beige-100 text-cocoa-800">
                  <ShieldCheck className="h-4 w-4" aria-hidden="true" />
                </div>
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-cocoa-800">
                    Kualitas Murni
                  </p>
                  <p className="mt-0.5 text-sm text-stonegray-600">
                    100% Natural • Dairy, Gluten & Soy Free
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <div className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-beige-100 text-cocoa-800">
                  <Clock className="h-4 w-4" aria-hidden="true" />
                </div>
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-cocoa-800">
                    {businessConfig.stockSystem} • Jabodetabek
                  </p>
                  <p className="mt-0.5 text-sm text-stonegray-600">
                    Kirim {businessConfig.deliveryHours}
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Visual Showcase Column */}
          <div className="lg:col-span-5">
            <div className="relative mx-auto max-w-md lg:max-w-none">
              <div className="overflow-hidden rounded-3xl border border-beige-200 bg-cream-50 shadow-soft-lg">
                <img
                  src="/images/poster-utama.jpg"
                  alt="Poster utama ARD Juicery - Real Ingredients, Nothing Extra, Just Nature"
                  width={896}
                  height={1120}
                  className="block h-auto w-full"
                  loading="eager"
                  decoding="async"
                />
              </div>

              <div className="mt-4 rounded-2xl border border-beige-200 bg-cream-50/95 p-4 shadow-soft sm:absolute sm:-bottom-5 sm:-left-5 sm:mt-0 sm:max-w-xs">
                <p className="font-serif text-lg font-bold text-cocoa-900">
                  23 Kapasitas Varian
                </p>
                <p className="mt-1 text-xs leading-relaxed text-stonegray-600">
                  Cold Pressed Juice, Plant Based Milk, dan Artisan Juice siap dipesan via WhatsApp.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
