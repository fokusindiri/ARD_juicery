"use client";

import React, { useState } from "react";
import { ChevronDown } from "lucide-react";
import { faqsConfig } from "@/config/faqs";

export function FAQSection() {
  const [openId, setOpenId] = useState<string | null>(faqsConfig[0]?.id ?? null);

  return (
    <section id="faq" className="bg-cream-50 py-16 sm:py-24">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <div className="text-center space-y-2">
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-cocoa-700">
            Informasi Pemesanan
          </p>
          <h2 className="font-serif text-3xl font-bold text-cocoa-900 sm:text-4xl">
            Pertanyaan yang Sering Diajukan
          </h2>
        </div>

        <div className="mt-10 space-y-3">
          {faqsConfig.map((faq) => {
            const isOpen = openId === faq.id;
            return (
              <div
                key={faq.id}
                className="overflow-hidden rounded-2xl border border-beige-200 bg-cream-100/60 transition-colors"
              >
                <button
                  type="button"
                  onClick={() => setOpenId(isOpen ? null : faq.id)}
                  aria-expanded={isOpen}
                  className="flex min-h-[56px] w-full items-center justify-between gap-4 px-5 py-4 text-left font-semibold text-cocoa-900 hover:bg-beige-100/70 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cocoa-800"
                >
                  <span className="text-sm sm:text-base">{faq.question}</span>
                  <ChevronDown
                    className={`h-5 w-5 shrink-0 text-cocoa-700 transition-transform duration-200 ${
                      isOpen ? "rotate-180" : ""
                    }`}
                    aria-hidden="true"
                  />
                </button>

                {isOpen && (
                  <div className="border-t border-beige-200/80 bg-cream-50 px-5 py-4 text-sm leading-relaxed text-stonegray-600">
                    {faq.answer}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
