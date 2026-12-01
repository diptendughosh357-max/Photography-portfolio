"use client";

import { useCallback, useMemo, useState } from "react";
import type { PhotoCategory, Photograph } from "@/data/photographs";
import { AboutSection } from "./AboutSection";
import { ContactSection } from "./ContactSection";
import { CustomCursor } from "./CustomCursor";
import { EquipmentSection } from "./EquipmentSection";
import { FeaturedGallery } from "./FeaturedGallery";
import { Footer } from "./Footer";
import { HeroSection } from "./HeroSection";
import { InstagramSection } from "./InstagramSection";
import { IntroScreen } from "./IntroScreen";
import { Lightbox } from "./Lightbox";
import { Navbar } from "./Navbar";
import { PhotographyCategories } from "./PhotographyCategories";
import { PhotographyPhilosophy } from "./PhotographyPhilosophy";
import { ScrollProgress } from "./ScrollProgress";

interface PortfolioExperienceProps {
  heroPhoto: Photograph;
  featuredPhotos: Photograph[];
  allPhotos: Photograph[];
  categoryCounts: Record<PhotoCategory, number>;
  categoryCovers: Record<PhotoCategory, Photograph>;
}

export function PortfolioExperience({
  heroPhoto,
  featuredPhotos,
  allPhotos,
  categoryCounts,
  categoryCovers,
}: PortfolioExperienceProps) {
  const [lightboxPhotos, setLightboxPhotos] = useState<Photograph[]>([]);
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const openLightbox = useCallback(
    (selected: Photograph, collection: Photograph[]) => {
      const idx = collection.findIndex((item) => item.id === selected.id);
      setLightboxPhotos(collection);
      setLightboxIndex(idx >= 0 ? idx : 0);
    },
    []
  );

  const closeLightbox = useCallback(() => {
    setLightboxIndex(null);
  }, []);

  const supportingAboutPhotos = useMemo(() => {
    const picked = [allPhotos[2], allPhotos[0]].filter(Boolean) as Photograph[];
    return picked.length > 0 ? picked : featuredPhotos.slice(0, 2);
  }, [allPhotos, featuredPhotos]);

  const instagramPreviews = useMemo(() => {
    const distinctByCategory = Object.values(categoryCovers).slice(0, 6);
    return distinctByCategory.length >= 6
      ? distinctByCategory
      : allPhotos.slice(0, 6);
  }, [allPhotos, categoryCovers]);

  return (
    <>
      <IntroScreen />
      <ScrollProgress />
      <CustomCursor />
      <Navbar />

      <main className="relative">
        <HeroSection
          heroPhoto={heroPhoto}
          onOpenPhoto={(photo) => openLightbox(photo, [heroPhoto, ...featuredPhotos])}
        />

        <FeaturedGallery
          photos={featuredPhotos}
          onOpenPhoto={openLightbox}
        />

        <PhotographyCategories
          allPhotos={allPhotos}
          categoryCounts={categoryCounts}
          categoryCovers={categoryCovers}
          onOpenPhoto={openLightbox}
        />

        <AboutSection
          supportingPhotos={supportingAboutPhotos}
          onOpenPhoto={openLightbox}
        />

        <PhotographyPhilosophy />

        <EquipmentSection />

        <InstagramSection
          previews={instagramPreviews}
          onOpenPhoto={openLightbox}
        />

        <ContactSection />
      </main>

      <Footer />

      <Lightbox
        photos={lightboxPhotos}
        currentIndex={lightboxIndex}
        onClose={closeLightbox}
        onNavigate={setLightboxIndex}
      />
    </>
  );
}
