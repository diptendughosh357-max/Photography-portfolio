"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import type { Photograph } from "@/data/photographs";
import { PhotoFrame } from "./PhotoFrame";

interface MasonryGalleryProps {
  photos: Photograph[];
  onOpenPhoto: (photo: Photograph, collection: Photograph[]) => void;
}

export function MasonryGallery({ photos, onOpenPhoto }: MasonryGalleryProps) {
  const prefersReducedMotion = useReducedMotion();

  if (photos.length === 0) {
    return (
      <div className="border border-white/10 bg-[#111111] p-12 text-center">
        <p className="font-serif text-2xl text-[#f4f1ea]">
          No photographs available in this category yet.
        </p>
      </div>
    );
  }

  return (
    <AnimatePresence mode="wait">
      <motion.div
        key={photos.map((p) => p.id).join("-")}
        initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        exit={prefersReducedMotion ? undefined : { opacity: 0, y: -8 }}
        transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
        className="columns-1 gap-6 space-y-6 sm:columns-2 lg:columns-3 lg:gap-8 lg:space-y-8"
      >
        {photos.map((photo, idx) => (
          <div key={photo.id} className="break-inside-avoid">
            <PhotoFrame
              photo={photo}
              onOpen={(selected) => onOpenPhoto(selected, photos)}
              sizes="(max-width: 640px) 94vw, (max-width: 1024px) 46vw, 31vw"
              indexLabel={String(idx + 1).padStart(2, "0")}
            />
          </div>
        ))}
      </motion.div>
    </AnimatePresence>
  );
}
