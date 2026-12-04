"use client";

import { useState } from "react";
import { CinematicLoader } from "@/components/core/CinematicLoader";
import { CustomCursor } from "@/components/core/CustomCursor";
import { FilmGrain } from "@/components/core/FilmGrain";
import { SmoothScrollProvider } from "@/components/core/SmoothScrollProvider";
import { FloatingWhatsApp } from "@/components/layout/FloatingWhatsApp";
import { Footer } from "@/components/layout/Footer";
import { ScrollProgress } from "@/components/layout/ScrollProgress";
import { StickyHeader } from "@/components/layout/StickyHeader";
import { AboutSection } from "@/components/sections/AboutSection";
import { BookingSection } from "@/components/sections/BookingSection";
import { ContactSection } from "@/components/sections/ContactSection";
import { FaqSection } from "@/components/sections/FaqSection";
import { GallerySection } from "@/components/sections/GallerySection";
import { HeroSection } from "@/components/sections/HeroSection";
import { MarqueeBand } from "@/components/sections/MarqueeBand";
import { PricingSection } from "@/components/sections/PricingSection";
import { ReviewsSection } from "@/components/sections/ReviewsSection";
import { SavoirFaireScroll } from "@/components/sections/SavoirFaireScroll";
import { ServicesGrid } from "@/components/sections/ServicesGrid";
import { TeamSection } from "@/components/sections/TeamSection";

export function HomeClient() {
  const [preselectedServiceId, setPreselectedServiceId] = useState<string | null>(null);
  const [preselectedStaffId, setPreselectedStaffId] = useState<string | null>(null);

  const handleSelectService = (id: string) => {
    setPreselectedServiceId(id);
  };

  const handleSelectStaff = (id: string) => {
    setPreselectedStaffId(id);
  };

  return (
    <SmoothScrollProvider>
      <CinematicLoader />
      <CustomCursor />
      <FilmGrain />
      <ScrollProgress />
      <StickyHeader />

      <main id="contenu-principal">
        <HeroSection />
        <AboutSection />
        <ServicesGrid onSelectService={handleSelectService} />
        <MarqueeBand />
        <SavoirFaireScroll />
        <PricingSection onSelectService={handleSelectService} />
        <GallerySection />
        <TeamSection onSelectStaff={handleSelectStaff} />
        <ReviewsSection />
        <BookingSection
          preselectedServiceId={preselectedServiceId}
          preselectedStaffId={preselectedStaffId}
        />
        <FaqSection />
        <ContactSection />
      </main>

      <Footer />
      <FloatingWhatsApp />
    </SmoothScrollProvider>
  );
}
