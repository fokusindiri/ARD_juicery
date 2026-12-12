import React from "react";
import {
  Clock,
  ExternalLink,
  Mail,
  MapPin,
  MessageCircle,
  Truck,
} from "lucide-react";
import { businessConfig } from "@/config/business";

export function ContactAndLocation() {
  return (
    <section
      id="kontak"
      className="border-t border-beige-200/80 bg-cream-100/60 py-16 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-stretch">
          {/* Contact Info Card */}
          <div className="lg:col-span-5 flex flex-col justify-between rounded-3xl border border-beige-200 bg-cream-50 p-6 shadow-soft sm:p-8 space-y-6">
            <div className="space-y-3">
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-cocoa-700">
                Hubungi & Lokasi
              </p>
              <h2 className="font-serif text-3xl font-bold text-cocoa-900">
                Kunjungi atau Pesan Langsung
              </h2>
              <p className="text-sm leading-relaxed text-stonegray-600">
                Melayani pemesanan ready stock untuk wilayah{" "}
                <strong className="text-cocoa-800">{businessConfig.serviceArea}</strong>.
              </p>
            </div>

            <div className="space-y-4 text-sm">
              <div className="flex items-start gap-3">
                <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-cocoa-800" aria-hidden="true" />
                <div>
                  <p className="font-semibold text-cocoa-900">Alamat Produksi</p>
                  <p className="mt-0.5 text-stonegray-600 leading-relaxed">
                    {businessConfig.address}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Clock className="mt-0.5 h-5 w-5 shrink-0 text-cocoa-800" aria-hidden="true" />
                <div>
                  <p className="font-semibold text-cocoa-900">Jam Operasional</p>
                  <p className="mt-0.5 text-stonegray-600">
                    {businessConfig.operationalHours}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Truck className="mt-0.5 h-5 w-5 shrink-0 text-cocoa-800" aria-hidden="true" />
                <div>
                  <p className="font-semibold text-cocoa-900">Jam Pengiriman</p>
                  <p className="mt-0.5 text-stonegray-600">
                    {businessConfig.deliveryHours} ({businessConfig.serviceArea})
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Mail className="mt-0.5 h-5 w-5 shrink-0 text-cocoa-800" aria-hidden="true" />
                <div>
                  <p className="font-semibold text-cocoa-900">Email Resmi</p>
                  <a
                    href={`mailto:${businessConfig.email}`}
                    className="mt-0.5 inline-block text-stonegray-600 underline decoration-beige-400 hover:text-cocoa-900"
                  >
                    {businessConfig.email}
                  </a>
                </div>
              </div>
            </div>

            {/* Direct WhatsApp CTA */}
            <div className="pt-2 space-y-2.5">
              <a
                href={businessConfig.whatsappDirectLink}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-full bg-cocoa-800 px-6 py-3 text-sm font-semibold text-cream-50 transition-colors hover:bg-cocoa-900"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                <span>Chat WhatsApp ({businessConfig.whatsappNumber})</span>
              </a>

              <a
                href={businessConfig.socials.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-full border border-beige-300 bg-cream-100 px-6 py-2.5 text-xs font-semibold text-cocoa-900 transition-colors hover:bg-beige-100"
              >
                <span>Instagram {businessConfig.socials.instagramHandle}</span>
                <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </div>
          </div>

          {/* Google Maps Embed Card */}
          <div className="lg:col-span-7 flex flex-col overflow-hidden rounded-3xl border border-beige-200 bg-cream-50 shadow-soft">
            <div className="relative min-h-[300px] flex-1 bg-beige-100">
              <iframe
                title={`Peta Lokasi ${businessConfig.brandName}`}
                src={businessConfig.googleMaps.embedUrl}
                className="h-full min-h-[320px] w-full border-0"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>

            <div className="flex flex-col justify-between gap-3 border-t border-beige-200 bg-cream-50 p-4 sm:flex-row sm:items-center sm:px-6">
              <div>
                <p className="text-xs font-semibold text-cocoa-900">
                  {businessConfig.googleMaps.placeLabel}
                </p>
                {!businessConfig.googleMaps.isExactPinConfirmed && (
                  <p className="text-[11px] text-stonegray-500">
                    Catatan: Pin koordinat Google Maps mengikuti alamat jalan dan dapat diperbarui setelah konfirmasi pin dari pemilik.
                  </p>
                )}
              </div>

              <a
                href={businessConfig.googleMaps.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[40px] shrink-0 items-center justify-center gap-1.5 rounded-full border border-beige-300 bg-cream-100 px-4 py-2 text-xs font-semibold text-cocoa-900 hover:bg-beige-100"
              >
                <span>Buka Google Maps</span>
                <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
