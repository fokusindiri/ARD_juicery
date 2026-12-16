"use client";

import React, { useEffect, useRef, useState } from "react";
import { Quote, Sparkles, X, ChevronLeft, ChevronRight } from "lucide-react";
import { testimonialsConfig } from "@/config/testimonials";
import { businessConfig } from "@/config/business";
import { TestimonialItem } from "@/types/store";

function isImageTestimonial(item: TestimonialItem) {
  return Boolean(item.image);
}

export function TestimonialCarousel() {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const [isHovered, setIsHovered] = useState(false);
  const [isTouching, setIsTouching] = useState(false);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  // Drag-to-scroll state for desktop pointer
  const dragState = useRef({
    isDragging: false,
    startX: 0,
    scrollLeft: 0,
    moved: false,
  });

  useEffect(() => {
    const mediaQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    setPrefersReducedMotion(mediaQuery.matches);
    const handler = (e: MediaQueryListEvent) => setPrefersReducedMotion(e.matches);
    mediaQuery.addEventListener("change", handler);
    return () => mediaQuery.removeEventListener("change", handler);
  }, []);

  const hasTestimonials = testimonialsConfig.length > 0;
  const imageOnlyMode =
    hasTestimonials && testimonialsConfig.every((t) => isImageTestimonial(t));

  const shouldAutoScroll =
    hasTestimonials &&
    !isHovered &&
    !isTouching &&
    !prefersReducedMotion &&
    lightboxIndex === null;

  // Seamless auto-scroll loop using requestAnimationFrame on duplicated track
  useEffect(() => {
    if (!shouldAutoScroll) return;

    let animationFrameId: number;
    let lastTimestamp = performance.now();
    const speedPixelsPerSecond = 34; // Gerakan perlahan, halus, konsisten

    const step = (now: number) => {
      const container = containerRef.current;
      if (container) {
        const deltaSeconds = (now - lastTimestamp) / 1000;
        lastTimestamp = now;
        container.scrollLeft += speedPixelsPerSecond * deltaSeconds;

        // Track diduplikasi 2x: reset mulus di titik tengah tanpa melompat
        const halfScrollWidth = container.scrollWidth / 2;
        if (halfScrollWidth > 0 && container.scrollLeft >= halfScrollWidth) {
          container.scrollLeft -= halfScrollWidth;
        }
      }
      animationFrameId = window.requestAnimationFrame(step);
    };

    animationFrameId = window.requestAnimationFrame(step);
    return () => window.cancelAnimationFrame(animationFrameId);
  }, [shouldAutoScroll]);

  // Lightbox keyboard controls
  useEffect(() => {
    if (lightboxIndex === null) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setLightboxIndex(null);
      if (e.key === "ArrowRight") {
        setLightboxIndex((prev) =>
          prev === null ? null : (prev + 1) % testimonialsConfig.length
        );
      }
      if (e.key === "ArrowLeft") {
        setLightboxIndex((prev) =>
          prev === null
            ? null
            : (prev - 1 + testimonialsConfig.length) % testimonialsConfig.length
        );
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [lightboxIndex]);

  // Lock body scroll when lightbox is open
  useEffect(() => {
    if (lightboxIndex === null) return;
    const original = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = original;
    };
  }, [lightboxIndex]);

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.pointerType === "touch") return; // Biarkan native touch scroll bekerja mulus
    const container = containerRef.current;
    if (!container) return;
    dragState.current = {
      isDragging: true,
      startX: e.pageX - container.offsetLeft,
      scrollLeft: container.scrollLeft,
      moved: false,
    };
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!dragState.current.isDragging) return;
    const container = containerRef.current;
    if (!container) return;
    e.preventDefault();
    const x = e.pageX - container.offsetLeft;
    const walk = x - dragState.current.startX;
    if (Math.abs(walk) > 6) dragState.current.moved = true;
    container.scrollLeft = dragState.current.scrollLeft - walk * 1.2;
  };

  const handlePointerUp = () => {
    dragState.current.isDragging = false;
  };

  const openLightbox = (index: number) => {
    // Ignore click when it was actually a drag
    if (dragState.current.moved) {
      dragState.current.moved = false;
      return;
    }
    setLightboxIndex(index);
  };

  // Duplicate track items when testimonials are populated
  const loopItems = hasTestimonials
    ? [...testimonialsConfig, ...testimonialsConfig]
    : [];

  return (
    <section
      id="testimoni"
      className="border-t border-beige-200/80 bg-cream-100/70 py-16 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="space-y-2">
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-cocoa-700">
            Suara Pelanggan
          </p>
          <h2 className="font-serif text-3xl font-bold text-cocoa-900 sm:text-4xl">
            Testimoni {businessConfig.brandName}
          </h2>
        </div>

        {/* Editorial Placeholder when no real testimonials exist yet */}
        {!hasTestimonials ? (
          <div className="mt-8 rounded-3xl border border-dashed border-beige-400 bg-cream-50 p-8 sm:p-12">
            <div className="mx-auto max-w-2xl text-center space-y-4">
              <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-beige-100 text-cocoa-800">
                <Sparkles className="h-5 w-5" aria-hidden="true" />
              </div>
              <h3 className="font-serif text-2xl font-bold text-cocoa-900">
                Ruang Testimoni Pelanggan Asli
              </h3>
              <p className="text-sm leading-relaxed text-stonegray-600 sm:text-base">
                Sesuai komitmen transparansi {businessConfig.brandName}, kami tidak menampilkan ulasan buatan. Section carousel horizontal otomatis ini sudah siap menampung kutipan asli pelanggan begitu data diterima.
              </p>
              <div className="inline-block rounded-2xl border border-beige-200 bg-cream-100 px-4 py-2.5 text-xs text-stonegray-600">
                Pemilik website dapat menambahkan testimoni resmi di{" "}
                <code className="font-semibold text-cocoa-900">
                  src/config/testimonials.ts
                </code>
              </div>
            </div>
          </div>
        ) : (
          /* Seamless Infinite Horizontal Carousel */
          <div
            className="relative mt-10"
            onMouseEnter={() => setIsHovered(true)}
            onMouseLeave={() => {
              setIsHovered(false);
              handlePointerUp();
            }}
            onTouchStart={() => setIsTouching(true)}
            onTouchEnd={() => setIsTouching(false)}
          >
            <div
              ref={containerRef}
              onPointerDown={handlePointerDown}
              onPointerMove={handlePointerMove}
              onPointerUp={handlePointerUp}
              onPointerLeave={handlePointerUp}
              role="region"
              aria-label="Carousel testimoni pelanggan"
              className="flex gap-5 overflow-x-auto px-1 pb-6 pt-4 scrollbar-none touch-pan-x cursor-grab active:cursor-grabbing sm:gap-6"
              style={{ scrollbarWidth: "none" }}
            >
              {loopItems.map((item, idx) => {
                const isDuplicate = idx >= testimonialsConfig.length;
                const originalIndex = idx % testimonialsConfig.length;

                if (isImageTestimonial(item)) {
                  return (
                    <button
                      key={`${item.id}-${idx}`}
                      type="button"
                      aria-hidden={isDuplicate ? true : undefined}
                      tabIndex={isDuplicate ? -1 : 0}
                      onClick={() => openLightbox(originalIndex)}
                      className="group relative w-[240px] shrink-0 rounded-2xl border-[6px] border-cream-50 bg-beige-100 shadow-soft ring-1 ring-beige-200/80 transition-transform duration-300 hover:-translate-y-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cocoa-700 sm:w-[300px] lg:w-[320px]"
                      aria-label={`Buka testimoni ${originalIndex + 1} lebih besar`}
                    >
                      <div className="aspect-[4/5] w-full overflow-hidden rounded-[10px] bg-beige-100">
                        <img
                          src={item.image}
                          alt={item.alt || `Testimoni pelanggan ${originalIndex + 1}`}
                          loading="lazy"
                          draggable={false}
                          className="block h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.02]"
                        />
                      </div>
                      <div className="pointer-events-none absolute inset-[6px] rounded-[10px] bg-gradient-to-t from-cocoa-900/10 via-transparent to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
                      <div className="pointer-events-none absolute bottom-3 right-3 rounded-full bg-cream-50/90 px-2.5 py-1 text-[10px] font-semibold tracking-wide text-cocoa-800 opacity-0 shadow-sm transition-opacity duration-300 group-hover:opacity-100">
                        Klik untuk perbesar
                      </div>
                    </button>
                  );
                }

                const name = item.customerName || "Pelanggan";
                const initials = name
                  .split(" ")
                  .map((part) => part[0])
                  .join("")
                  .slice(0, 2)
                  .toUpperCase();

                return (
                  <article
                    key={`${item.id}-${idx}`}
                    aria-hidden={isDuplicate}
                    className="flex w-[290px] shrink-0 flex-col justify-between rounded-3xl border border-beige-200 bg-cream-50 p-6 shadow-soft sm:w-[360px]"
                  >
                    <div className="space-y-4">
                      <Quote
                        className="h-6 w-6 text-beige-400"
                        aria-hidden="true"
                      />
                      <p className="text-sm leading-relaxed text-cocoa-900 sm:text-base">
                        &ldquo;{item.quote}&rdquo;
                      </p>
                    </div>

                    <div className="mt-6 flex items-center gap-3 border-t border-beige-200/80 pt-4">
                      {item.avatar ? (
                        <img
                          src={item.avatar}
                          alt={name}
                          className="h-10 w-10 rounded-full object-cover border border-beige-300"
                        />
                      ) : (
                        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-beige-100 text-xs font-bold text-cocoa-800">
                          {initials}
                        </div>
                      )}
                      <div>
                        <p className="text-sm font-bold text-cocoa-900">
                          {name}
                        </p>
                        {item.roleOrLabel && (
                          <p className="text-xs text-stonegray-500">
                            {item.roleOrLabel}
                          </p>
                        )}
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>

            {imageOnlyMode && (
              <p className="mt-3 text-center text-xs text-stonegray-500">
                Geser untuk melihat testimoni lain, atau klik foto untuk memperbesar.
              </p>
            )}
          </div>
        )}
      </div>

      {/* Lightbox / modal untuk memperbesar foto testimoni */}
      {lightboxIndex !== null && testimonialsConfig[lightboxIndex]?.image && (
        <div
          className="fixed inset-0 z-[80] flex items-center justify-center bg-cocoa-900/80 p-4 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-label="Foto testimoni diperbesar"
          onClick={(e) => {
            if (e.target === e.currentTarget) setLightboxIndex(null);
          }}
        >
          <div className="relative flex w-full max-w-5xl items-center justify-center gap-3">
            <button
              type="button"
              onClick={() =>
                setLightboxIndex(
                  (lightboxIndex - 1 + testimonialsConfig.length) %
                    testimonialsConfig.length
                )
              }
              className="absolute left-0 top-1/2 z-10 hidden -translate-y-1/2 rounded-full bg-cream-50/95 p-3 text-cocoa-900 shadow-lg transition hover:bg-cream-50 sm:inline-flex"
              aria-label="Testimoni sebelumnya"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>

            <figure className="relative max-h-[88vh] w-full max-w-[min(88vw,520px)]">
              <div className="overflow-hidden rounded-2xl border-[6px] border-cream-50 bg-beige-100 shadow-2xl">
                <div className="aspect-[4/5] max-h-[82vh] w-full">
                  <img
                    src={testimonialsConfig[lightboxIndex].image}
                    alt={
                      testimonialsConfig[lightboxIndex].alt ||
                      `Testimoni pelanggan ${lightboxIndex + 1}`
                    }
                    className="h-full w-full object-contain bg-beige-50"
                  />
                </div>
              </div>
              <figcaption className="mt-3 text-center text-xs font-medium tracking-wide text-cream-100/90">
                {lightboxIndex + 1} / {testimonialsConfig.length}
              </figcaption>
            </figure>

            <button
              type="button"
              onClick={() =>
                setLightboxIndex((lightboxIndex + 1) % testimonialsConfig.length)
              }
              className="absolute right-0 top-1/2 z-10 hidden -translate-y-1/2 rounded-full bg-cream-50/95 p-3 text-cocoa-900 shadow-lg transition hover:bg-cream-50 sm:inline-flex"
              aria-label="Testimoni berikutnya"
            >
              <ChevronRight className="h-5 w-5" />
            </button>
          </div>

          {/* Mobile nav + close */}
          <div className="absolute bottom-5 left-1/2 flex -translate-x-1/2 items-center gap-3 sm:hidden">
            <button
              type="button"
              onClick={() =>
                setLightboxIndex(
                  (lightboxIndex - 1 + testimonialsConfig.length) %
                    testimonialsConfig.length
                )
              }
              className="inline-flex rounded-full bg-cream-50/95 p-3 text-cocoa-900 shadow-lg"
              aria-label="Testimoni sebelumnya"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>
            <button
              type="button"
              onClick={() => setLightboxIndex(null)}
              className="inline-flex rounded-full bg-cream-50/95 px-4 py-3 text-xs font-semibold text-cocoa-900 shadow-lg"
              aria-label="Tutup"
            >
              Tutup
            </button>
            <button
              type="button"
              onClick={() =>
                setLightboxIndex((lightboxIndex + 1) % testimonialsConfig.length)
              }
              className="inline-flex rounded-full bg-cream-50/95 p-3 text-cocoa-900 shadow-lg"
              aria-label="Testimoni berikutnya"
            >
              <ChevronRight className="h-5 w-5" />
            </button>
          </div>

          <button
            type="button"
            onClick={() => setLightboxIndex(null)}
            className="absolute right-4 top-4 inline-flex rounded-full bg-cream-50/95 p-2.5 text-cocoa-900 shadow-lg transition hover:bg-cream-50"
            aria-label="Tutup tampilan testimoni"
          >
            <X className="h-5 w-5" />
          </button>
        </div>
      )}
    </section>
  );
}
