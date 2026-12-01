"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { PHOTOGRAPHER } from "@/data/photographer";
import type { Photograph } from "@/data/photographs";

interface InstagramSectionProps {
  previews: Photograph[];
  onOpenPhoto: (photo: Photograph, collection: Photograph[]) => void;
}

export function InstagramSection({
  previews,
  onOpenPhoto,
}: InstagramSectionProps) {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section
      id="instagram"
      aria-labelledby="instagram-heading"
      className="border-b border-white/[0.08] bg-[#0b0b0b] py-20 sm:py-28 lg:py-32"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <div className="flex flex-col justify-between gap-8 border-b border-white/[0.08] pb-10 lg:flex-row lg:items-end">
          <div>
            <p className="font-mono text-[11px] tracking-[0.28em] text-[#c8a97e] uppercase">
              06 / Ongoing Visual Diary
            </p>
            <h2
              id="instagram-heading"
              className="mt-3 font-serif text-4xl leading-[1.05] font-light tracking-[-0.02em] text-[#f4f1ea] sm:text-5xl"
            >
              Instagram — {PHOTOGRAPHER.instagramHandle}
            </h2>
            <p className="mt-4 max-w-xl text-sm leading-relaxed text-[#a39e93] sm:text-base">
              New frames, everyday visual notes, and experiments are shared on
              Instagram. Below is a manually curated local preview from the
              portfolio archive—visit the profile directly for the live feed.
            </p>
          </div>

          <a
            href={PHOTOGRAPHER.instagramUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[46px] shrink-0 items-center justify-center gap-3 self-start border border-[#c8a97e] bg-transparent px-6 py-3 text-xs font-medium tracking-[0.2em] text-[#f4f1ea] uppercase transition-colors duration-300 hover:bg-[#c8a97e] hover:text-[#080808] lg:self-end"
          >
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.75"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="h-4 w-4"
              aria-hidden="true"
            >
              <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
              <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
              <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
            </svg>
            <span>Follow on Instagram</span>
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </a>
        </div>

        <div className="mt-10 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6 lg:gap-5">
          {previews.slice(0, 6).map((photo, index) => (
            <motion.button
              key={`ig-${photo.id}`}
              type="button"
              onClick={() => onOpenPhoto(photo, previews.slice(0, 6))}
              data-cursor="view"
              initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{
                duration: 0.5,
                delay: Math.min(index * 0.05, 0.2),
                ease: [0.22, 1, 0.36, 1],
              }}
              aria-label={`Preview frame ${index + 1} from portfolio archive`}
              className="group relative aspect-square overflow-hidden border border-white/[0.08] bg-[#111111] transition-colors hover:border-[#c8a97e]/50"
            >
              <Image
                src={photo.src}
                alt={photo.alt}
                fill
                sizes="(max-width: 640px) 46vw, (max-width: 1024px) 30vw, 15vw"
                className="object-cover transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.05]"
              />
              {photo.isPlaceholder && (
                <span className="pointer-events-none absolute right-2 bottom-2 border border-white/10 bg-[#080808]/75 px-1.5 py-0.5 font-mono text-[9px] tracking-[0.16em] text-[#a39e93] uppercase">
                  Preview
                </span>
              )}
            </motion.button>
          ))}
        </div>

        <div className="mt-6 flex flex-wrap items-center justify-between gap-3 text-xs text-[#6e6a61]">
          <span className="font-mono tracking-[0.14em]">
            Profile:{" "}
            <a
              href={PHOTOGRAPHER.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#a39e93] underline decoration-white/20 underline-offset-4 hover:text-[#f4f1ea]"
            >
              {PHOTOGRAPHER.instagramUrl}
            </a>
          </span>
          <span className="font-mono text-[11px] tracking-[0.14em] uppercase">
            Curated local preview (no live API token connected)
          </span>
        </div>
      </div>
    </section>
  );
}
