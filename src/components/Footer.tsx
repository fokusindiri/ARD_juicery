import React from "react";
import Image from "next/image";
import Link from "next/link";
import { businessConfig } from "@/config/business";

export function Footer() {
  return (
    <footer className="border-t border-beige-200 bg-cocoa-900 text-cream-100">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-12">
          <div className="md:col-span-5 space-y-3">
            <div className="inline-flex rounded-xl bg-cream-50 px-3 py-2">
              <Image
                src="/images/Logo-ARD-Juicery.PNG"
                alt={businessConfig.brandName}
                width={180}
                height={64}
                className="h-12 w-auto object-contain"
              />
            </div>
            <p className="text-xs font-semibold tracking-wider text-beige-300">
              {businessConfig.tagline}
            </p>
            <p className="text-sm leading-relaxed text-beige-200/90">
              Minuman sehat berbahan alami sejak {businessConfig.establishedYear}. 100% Natural Cold Pressed Juice, Plant Based Milk, dan Artisan Juice.
            </p>
          </div>

          <div className="md:col-span-3 space-y-3">
            <p className="text-xs font-bold uppercase tracking-widest text-beige-300">
              Navigasi
            </p>
            <ul className="space-y-2 text-sm text-beige-100">
              <li>
                <Link href="/#beranda" className="hover:text-white">
                  Beranda
                </Link>
              </li>
              <li>
                <Link href="/#tentang" className="hover:text-white">
                  Tentang Kami
                </Link>
              </li>
              <li>
                <Link href="/#katalog" className="hover:text-white">
                  Katalog 23 Produk
                </Link>
              </li>
              <li>
                <Link href="/#faq" className="hover:text-white">
                  FAQ & Pengiriman
                </Link>
              </li>
            </ul>
          </div>

          <div className="md:col-span-4 space-y-3">
            <p className="text-xs font-bold uppercase tracking-widest text-beige-300">
              Kanal Resmi
            </p>
            <ul className="space-y-2 text-sm text-beige-100">
              <li>
                <a
                  href={businessConfig.whatsappDirectLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-white"
                >
                  WhatsApp: {businessConfig.whatsappNumber}
                </a>
              </li>
              <li>
                <a
                  href={businessConfig.socials.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-white"
                >
                  Instagram: {businessConfig.socials.instagramHandle}
                </a>
              </li>
              <li>
                <a
                  href={businessConfig.socials.tiktokUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-white"
                >
                  TikTok: {businessConfig.socials.tiktokHandle}
                </a>
              </li>
              <li>
                <a
                  href={businessConfig.socials.facebookUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-white"
                >
                  Facebook: {businessConfig.socials.facebookName}
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${businessConfig.email}`}
                  className="hover:text-white"
                >
                  Email: {businessConfig.email}
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 border-t border-cocoa-700 pt-6 flex flex-col justify-between gap-2 text-xs text-beige-300 sm:flex-row">
          <p>
            &copy; {new Date().getFullYear()} {businessConfig.brandName} ({businessConfig.ownerName}). Seluruh hak cipta dilindungi.
          </p>
          <p>
            Operasional: {businessConfig.operationalHours} • Pengiriman: {businessConfig.deliveryHours}
          </p>
        </div>
      </div>
    </footer>
  );
}
