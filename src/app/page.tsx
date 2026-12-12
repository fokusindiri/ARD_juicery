import React from "react";
import { HeroSection } from "@/components/HeroSection";
import { AboutAndHighlights } from "@/components/AboutAndHighlights";
import { CatalogSection } from "@/components/CatalogSection";
import { TestimonialCarousel } from "@/components/TestimonialCarousel";
import { FAQSection } from "@/components/FAQSection";
import { ContactAndLocation } from "@/components/ContactAndLocation";

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <AboutAndHighlights />
      <CatalogSection />
      <TestimonialCarousel />
      <FAQSection />
      <ContactAndLocation />
    </>
  );
}
