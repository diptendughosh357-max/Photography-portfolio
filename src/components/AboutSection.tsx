"use client";

import { motion, useReducedMotion } from "framer-motion";
import { PHOTOGRAPHER } from "@/data/photographer";
import type { Photograph } from "@/data/photographs";
import { PhotoFrame } from "./PhotoFrame";
import { PhotographyJourney } from "./PhotographyJourney";

interface AboutSectionProps {
  supportingPhotos: Photograph[];
  onOpenPhoto: (photo: Photograph, collection: Photograph[]) => void;
}

export function AboutSection({
  supportingPhotos,
  onOpenPhoto,
}: AboutSectionProps) {
  const prefersReducedMotion = useReducedMotion();
  const primarySupport = supportingPhotos[0];
  const secondarySupport = supportingPhotos[1];

  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="border-b border-white/[0.08] bg-[#080808] py-20 sm:py-28 lg:py-36"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 gap-14 lg:grid-cols-12 lg:gap-16">
          {/* Editorial Biography & Timeline */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.04 }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-6"
          >
            <p className="font-mono text-[11px] tracking-[0.28em] text-[#c8a97e] uppercase">
              03 / About the Photographer
            </p>

            <h2
              id="about-heading"
              className="mt-3 font-serif text-4xl leading-[1.05] font-light tracking-[-0.02em] text-[#f4f1ea] sm:text-5xl lg:text-6xl"
            >
              Seeing through patience, observation, and a mobile lens.
            </h2>

            <div className="mt-8 space-y-5 text-base leading-relaxed text-[#d6d2c8]">
              <p className="font-serif text-xl leading-relaxed font-light text-[#f4f1ea] sm:text-2xl">
                {PHOTOGRAPHER.aboutLead}
              </p>

              {PHOTOGRAPHER.aboutBody.map((paragraph, index) => (
                <p
                  key={index}
                  className="text-sm leading-relaxed text-[#a39e93] sm:text-base"
                >
                  {paragraph}
                </p>
              ))}
            </div>

            <div className="mt-10 grid grid-cols-2 gap-6 border-y border-white/[0.08] py-6 sm:grid-cols-3">
              <div>
                <p className="font-mono text-[10px] tracking-[0.2em] text-[#6e6a61] uppercase">
                  Based in
                </p>
                <p className="mt-1 font-serif text-xl text-[#f4f1ea]">
                  {PHOTOGRAPHER.location}
                </p>
              </div>
              <div>
                <p className="font-mono text-[10px] tracking-[0.2em] text-[#6e6a61] uppercase">
                  Practice
                </p>
                <p className="mt-1 font-serif text-xl text-[#f4f1ea]">
                  {PHOTOGRAPHER.experienceType}
                </p>
              </div>
              <div className="col-span-2 sm:col-span-1">
                <p className="font-mono text-[10px] tracking-[0.2em] text-[#6e6a61] uppercase">
                  Started
                </p>
                <p className="mt-1 font-serif text-xl text-[#f4f1ea]">2020</p>
              </div>
            </div>

            <div className="mt-10">
              <PhotographyJourney />
            </div>
          </motion.div>

          {/* Supporting Asymmetric Photographs */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.04 }}
            transition={{ duration: 0.75, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
            className="flex flex-col gap-8 lg:col-span-6"
          >
            {primarySupport && (
              <PhotoFrame
                photo={primarySupport}
                onOpen={(selected) => onOpenPhoto(selected, supportingPhotos)}
                sizes="(max-width: 1024px) 94vw, 46vw"
                aspectClassName="aspect-[4/5]"
              />
            )}

            {secondarySupport && (
              <div className="sm:ml-14 lg:ml-20">
                <PhotoFrame
                  photo={secondarySupport}
                  onOpen={(selected) => onOpenPhoto(selected, supportingPhotos)}
                  sizes="(max-width: 1024px) 90vw, 36vw"
                  aspectClassName="aspect-[3/2]"
                />
              </div>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
