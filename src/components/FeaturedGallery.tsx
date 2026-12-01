"use client";

import { motion, useReducedMotion } from "framer-motion";
import type { Photograph } from "@/data/photographs";
import { PhotoFrame } from "./PhotoFrame";

interface FeaturedGalleryProps {
  photos: Photograph[];
  onOpenPhoto: (photo: Photograph, collection: Photograph[]) => void;
}

const EDITORIAL_LAYOUT_CLASSES = [
  "md:col-span-7",
  "md:col-span-5 md:mt-16",
  "md:col-span-4",
  "md:col-span-8 md:-mt-6",
  "md:col-span-6",
  "md:col-span-6 md:mt-14",
];

const EDITORIAL_ASPECTS = [
  "aspect-[16/10]",
  "aspect-[4/5]",
  "aspect-[4/5]",
  "aspect-[16/10]",
  "aspect-[3/2]",
  "aspect-[4/5]",
];

export function FeaturedGallery({
  photos,
  onOpenPhoto,
}: FeaturedGalleryProps) {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section
      id="featured"
      aria-labelledby="featured-heading"
      className="border-b border-white/[0.08] bg-[#080808] py-20 sm:py-28 lg:py-36"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 items-end gap-6 border-b border-white/[0.08] pb-10 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <p className="font-mono text-[11px] tracking-[0.28em] text-[#c8a97e] uppercase">
              01 / Selected Works
            </p>
            <h2
              id="featured-heading"
              className="mt-3 font-serif text-4xl leading-[1.04] font-light tracking-[-0.02em] text-[#f4f1ea] sm:text-5xl lg:text-6xl"
            >
              Featured Exhibition
            </h2>
          </div>

          <div className="lg:col-span-5">
            <p className="text-sm leading-relaxed text-[#a39e93] sm:text-base">
              An asymmetric selection of frames across everyday surroundings,
              quiet natural light, and visual studies. Select any photograph to
              open the full-screen exhibition viewer.
            </p>
          </div>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-x-8 gap-y-12 md:grid-cols-12 lg:mt-16 lg:gap-x-12 lg:gap-y-16">
          {photos.map((photo, index) => {
            const colSpan =
              EDITORIAL_LAYOUT_CLASSES[index % EDITORIAL_LAYOUT_CLASSES.length];
            const aspect =
              EDITORIAL_ASPECTS[index % EDITORIAL_ASPECTS.length];

            return (
              <motion.div
                key={photo.id}
                initial={
                  prefersReducedMotion ? false : { opacity: 0, y: 24 }
                }
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.04 }}
                transition={{
                  duration: 0.7,
                  delay: Math.min(index * 0.06, 0.24),
                  ease: [0.22, 1, 0.36, 1],
                }}
                className={colSpan}
              >
                <PhotoFrame
                  photo={photo}
                  onOpen={(selected) => onOpenPhoto(selected, photos)}
                  sizes="(max-width: 768px) 94vw, (max-width: 1280px) 52vw, 48vw"
                  aspectClassName={aspect}
                  indexLabel={String(index + 1).padStart(2, "0")}
                />
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
