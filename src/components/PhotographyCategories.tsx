"use client";

import { useMemo, useRef, useState } from "react";
import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowDownRight } from "lucide-react";
import {
  CATEGORIES,
  type PhotoCategory,
  type Photograph,
} from "@/data/photographs";
import { cn } from "@/lib/utils";
import { MasonryGallery } from "./MasonryGallery";

interface PhotographyCategoriesProps {
  allPhotos: Photograph[];
  categoryCounts: Record<PhotoCategory, number>;
  categoryCovers: Record<PhotoCategory, Photograph>;
  onOpenPhoto: (photo: Photograph, collection: Photograph[]) => void;
}

export function PhotographyCategories({
  allPhotos,
  categoryCounts,
  categoryCovers,
  onOpenPhoto,
}: PhotographyCategoriesProps) {
  const prefersReducedMotion = useReducedMotion();
  const [activeCategory, setActiveCategory] = useState<PhotoCategory | "all">(
    "all"
  );
  const galleryRef = useRef<HTMLDivElement | null>(null);

  const filteredPhotos = useMemo(() => {
    if (activeCategory === "all") return allPhotos;
    return allPhotos.filter((photo) => photo.category === activeCategory);
  }, [activeCategory, allPhotos]);

  const activeCategoryMeta = useMemo(
    () => CATEGORIES.find((c) => c.slug === activeCategory),
    [activeCategory]
  );

  const handleSelectCategory = (slug: PhotoCategory, scrollToGallery = false) => {
    setActiveCategory(slug);
    if (scrollToGallery && galleryRef.current) {
      galleryRef.current.scrollIntoView({
        behavior: prefersReducedMotion ? "auto" : "smooth",
        block: "start",
      });
    }
  };

  return (
    <section
      id="categories"
      aria-labelledby="categories-heading"
      className="border-b border-white/[0.08] bg-[#0b0b0b] py-20 sm:py-28 lg:py-36"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        {/* Section Header */}
        <div className="grid grid-cols-1 items-end gap-6 border-b border-white/[0.08] pb-10 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <p className="font-mono text-[11px] tracking-[0.28em] text-[#c8a97e] uppercase">
              02 / Visual Genres
            </p>
            <h2
              id="categories-heading"
              className="mt-3 font-serif text-4xl leading-[1.04] font-light tracking-[-0.02em] text-[#f4f1ea] sm:text-5xl lg:text-6xl"
            >
              Eight Photography Categories
            </h2>
          </div>

          <div className="lg:col-span-5">
            <p className="text-sm leading-relaxed text-[#a39e93] sm:text-base">
              Select a genre below to explore its curated gallery without
              leaving the exhibition.
            </p>
          </div>
        </div>

        {/* 8 Independent Category Cover Plates */}
        <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {CATEGORIES.map((category, index) => {
            const cover = categoryCovers[category.slug];
            const isSelected = activeCategory === category.slug;

            return (
              <motion.button
                key={category.slug}
                type="button"
                onClick={() => handleSelectCategory(category.slug, true)}
                initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.1 }}
                transition={{
                  duration: 0.6,
                  delay: Math.min(index * 0.04, 0.25),
                  ease: [0.22, 1, 0.36, 1],
                }}
                className={cn(
                  "group relative flex flex-col overflow-hidden border bg-[#111111] text-left transition-colors duration-300",
                  isSelected
                    ? "border-[#c8a97e]"
                    : "border-white/[0.09] hover:border-white/25"
                )}
              >
                <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#0c0c0c]">
                  <Image
                    src={cover ? cover.src : category.coverPlaceholder}
                    alt={`${category.title} category cover`}
                    fill
                    sizes="(max-width: 640px) 94vw, (max-width: 1024px) 46vw, 23vw"
                    className="object-cover transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.04]"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#111111] via-[#111111]/25 to-transparent" />
                  <div className="absolute top-3 right-3 left-3 flex items-center justify-between">
                    <span className="font-mono text-[10px] tracking-[0.22em] text-[#c8a97e]">
                      {category.index}
                    </span>
                    <span className="font-mono text-[10px] tracking-[0.18em] text-[#a39e93] uppercase">
                      {categoryCounts[category.slug]}{" "}
                      {categoryCounts[category.slug] === 1 ? "frame" : "frames"}
                    </span>
                  </div>
                </div>

                <div className="flex flex-1 flex-col justify-between p-5">
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <h3 className="font-serif text-2xl font-normal tracking-[-0.01em] text-[#f4f1ea] transition-colors group-hover:text-[#c8a97e]">
                        {category.title}
                      </h3>
                      <ArrowDownRight
                        className={cn(
                          "h-4 w-4 shrink-0 transition-transform duration-300",
                          isSelected
                            ? "text-[#c8a97e]"
                            : "text-[#6e6a61] group-hover:translate-x-0.5 group-hover:translate-y-0.5 group-hover:text-[#f4f1ea]"
                        )}
                        aria-hidden="true"
                      />
                    </div>
                    <p className="mt-2 text-xs leading-relaxed text-[#a39e93]">
                      {category.shortDescription}
                    </p>
                  </div>
                </div>
              </motion.button>
            );
          })}
        </div>

        {/* Category Filter Bar + Live Filtered Masonry Gallery */}
        <div ref={galleryRef} className="mt-16 scroll-mt-24 pt-4 sm:mt-20">
          <div className="flex flex-col gap-6 border-b border-white/[0.08] pb-6 lg:flex-row lg:items-end lg:justify-between">
            <div>
              <p className="font-mono text-[10px] tracking-[0.24em] text-[#c8a97e] uppercase">
                Exhibition Archive
              </p>
              <h3 className="mt-2 font-serif text-3xl font-light text-[#f4f1ea] sm:text-4xl">
                {activeCategoryMeta ? activeCategoryMeta.title : "All Categories"}
              </h3>
              {activeCategoryMeta && (
                <p className="mt-1.5 max-w-xl text-sm text-[#a39e93]">
                  {activeCategoryMeta.shortDescription}
                </p>
              )}
            </div>

            <div
              role="tablist"
              aria-label="Filter photographs by category"
              className="flex flex-wrap gap-2"
            >
              <button
                type="button"
                role="tab"
                aria-selected={activeCategory === "all"}
                onClick={() => setActiveCategory("all")}
                className={cn(
                  "min-h-[44px] border px-4 py-2 font-mono text-[11px] tracking-[0.18em] uppercase transition-colors",
                  activeCategory === "all"
                    ? "border-[#c8a97e] bg-[#c8a97e] text-[#080808]"
                    : "border-white/15 bg-transparent text-[#a39e93] hover:border-white/35 hover:text-[#f4f1ea]"
                )}
              >
                All ({allPhotos.length})
              </button>

              {CATEGORIES.map((category) => {
                const selected = activeCategory === category.slug;
                return (
                  <button
                    key={category.slug}
                    type="button"
                    role="tab"
                    aria-selected={selected}
                    onClick={() => setActiveCategory(category.slug)}
                    className={cn(
                      "min-h-[44px] border px-3.5 py-2 font-mono text-[11px] tracking-[0.16em] uppercase transition-colors",
                      selected
                        ? "border-[#c8a97e] bg-[#c8a97e] text-[#080808]"
                        : "border-white/15 bg-transparent text-[#a39e93] hover:border-white/35 hover:text-[#f4f1ea]"
                    )}
                  >
                    {category.title}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="mt-10">
            <MasonryGallery
              photos={filteredPhotos}
              onOpenPhoto={onOpenPhoto}
            />
          </div>
        </div>
      </div>
    </section>
  );
}
