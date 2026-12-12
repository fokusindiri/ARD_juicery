"use client";

import React, { useEffect, useRef, useState } from "react";
import { Pause, Play, Quote, Sparkles } from "lucide-react";
import { testimonialsConfig } from "@/config/testimonials";
import { businessConfig } from "@/config/business";

export function TestimonialCarousel() {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const [isPaused, setIsPaused] = useState(false);
  const [isHovered, setIsHovered] = useState(false);
  const [isTouching, setIsTouching] = useState(false);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);

  // Drag-to-scroll state for desktop/touch
  const dragState = useRef({
    isDragging: false,
    startX: 0,
    scrollLeft: 0,
  });

  useEffect(() => {
    const mediaQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    setPrefersReducedMotion(mediaQuery.matches);
    const handler = (e: MediaQueryListEvent) => setPrefersReducedMotion(e.matches);
    mediaQuery.addEventListener("change", handler);
    return () => mediaQuery.removeEventListener("change", handler);
  }, []);

  const hasTestimonials = testimonialsConfig.length > 0;
  const shouldAutoScroll =
    hasTestimonials &&
    !isPaused &&
    !isHovered &&
    !isTouching &&
    !prefersReducedMotion;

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

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.pointerType === "touch") return; // Biarkan native touch scroll bekerja mulus
    const container = containerRef.current;
    if (!container) return;
    dragState.current = {
      isDragging: true,
      startX: e.pageX - container.offsetLeft,
      scrollLeft: container.scrollLeft,
    };
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!dragState.current.isDragging) return;
    const container = containerRef.current;
    if (!container) return;
    e.preventDefault();
    const x = e.pageX - container.offsetLeft;
    const walk = (x - dragState.current.startX) * 1.2;
    container.scrollLeft = dragState.current.scrollLeft - walk;
  };

  const handlePointerUp = () => {
    dragState.current.isDragging = false;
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
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div className="space-y-2">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-cocoa-700">
              Suara Pelanggan
            </p>
            <h2 className="font-serif text-3xl font-bold text-cocoa-900 sm:text-4xl">
              Testimoni {businessConfig.brandName}
            </h2>
          </div>

          {hasTestimonials && (
            <button
              type="button"
              onClick={() => setIsPaused((prev) => !prev)}
              aria-pressed={isPaused}
              aria-label={
                isPaused
                  ? "Jalankan otomatis carousel testimoni"
                  : "Jeda otomatis carousel testimoni"
              }
              className="inline-flex min-h-[42px] items-center gap-2 self-start rounded-full border border-beige-300 bg-cream-50 px-4 py-2 text-xs font-semibold text-cocoa-900 transition-colors hover:bg-beige-100 sm:self-auto"
            >
              {isPaused || prefersReducedMotion ? (
                <>
                  <Play className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Putar Otomatis</span>
                </>
              ) : (
                <>
                  <Pause className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Jeda Gerakan</span>
                </>
              )}
            </button>
          )}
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
              role="region"
              aria-label="Carousel testimoni pelanggan"
              className="flex gap-6 overflow-x-auto pb-4 scrollbar-none touch-pan-x cursor-grab active:cursor-grabbing"
              style={{ scrollbarWidth: "none" }}
            >
              {loopItems.map((item, idx) => {
                const isDuplicate = idx >= testimonialsConfig.length;
                const initials = item.customerName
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
                          alt={item.customerName}
                          className="h-10 w-10 rounded-full object-cover border border-beige-300"
                        />
                      ) : (
                        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-beige-100 text-xs font-bold text-cocoa-800">
                          {initials}
                        </div>
                      )}
                      <div>
                        <p className="text-sm font-bold text-cocoa-900">
                          {item.customerName}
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
          </div>
        )}
      </div>
    </section>
  );
}
