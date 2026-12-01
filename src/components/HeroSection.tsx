"use client";

import { useRef } from "react";
import Image from "next/image";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { ArrowDownRight, ArrowUpRight, Maximize2 } from "lucide-react";
import { PHOTOGRAPHER } from "@/data/photographer";
import type { Photograph } from "@/data/photographs";

interface HeroSectionProps {
  heroPhoto: Photograph;
  onOpenPhoto: (photo: Photograph) => void;
}

export function HeroSection({ heroPhoto, onOpenPhoto }: HeroSectionProps) {
  const prefersReducedMotion = useReducedMotion();
  const sectionRef = useRef<HTMLElement | null>(null);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });

  const imageY = useTransform(scrollYProgress, [0, 1], ["0%", "14%"]);
  const imageScale = useTransform(scrollYProgress, [0, 1], [1, 1.06]);

  return (
    <section
      id="top"
      ref={sectionRef}
      className="relative flex min-h-[100svh] flex-col justify-end overflow-hidden border-b border-white/[0.08] bg-[#080808] pt-24 pb-12 sm:pt-32 sm:pb-16 lg:pb-20"
    >
      {/* Full-bleed Hero Photograph with subtle scroll parallax */}
      <motion.div
        style={
          prefersReducedMotion ? undefined : { y: imageY, scale: imageScale }
        }
        className="absolute inset-0 z-0"
      >
        <Image
          src={heroPhoto.src}
          alt={heroPhoto.alt}
          fill
          priority
          fetchPriority="high"
          sizes="100vw"
          quality={92}
          className="object-cover"
        />
        {/* Controlled exhibition scrims preserving photographic tone */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#080808] via-[#080808]/45 to-[#080808]/55" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#080808]/85 via-[#080808]/35 to-transparent" />
      </motion.div>

      {/* Honest placeholder indicator when awaiting user's lead photograph */}
      {heroPhoto.isPlaceholder && (
        <div className="pointer-events-none relative z-10 mx-auto mb-auto w-full max-w-[1440px] px-5 pt-4 sm:px-8 lg:px-12">
          <div className="inline-flex items-center gap-3 border border-white/10 bg-[#080808]/75 px-3.5 py-2 backdrop-blur-xs">
            <span className="h-1.5 w-1.5 rounded-full bg-[#c8a97e]" />
            <span className="font-mono text-[10px] tracking-[0.18em] text-[#a39e93] uppercase">
              Lead Placeholder · Add hero photo in{" "}
              <span className="text-[#f4f1ea]">public/images/featured/</span>
            </span>
          </div>
        </div>
      )}

      {/* Editorial Foreground */}
      <div className="relative z-10 mx-auto w-full max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 items-end gap-10 lg:grid-cols-12 lg:gap-12">
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-8"
          >
            <div className="mb-5 flex flex-wrap items-center gap-3 font-mono text-[11px] tracking-[0.26em] text-[#c8a97e] uppercase">
              <span>{PHOTOGRAPHER.title}</span>
              <span className="h-[1px] w-6 bg-[#c8a97e]/50" />
              <span className="text-[#a39e93]">{PHOTOGRAPHER.location}</span>
              <span className="text-[#6e6a61]">·</span>
              <span className="text-[#a39e93]">Since 2020</span>
            </div>

            <h1 className="font-serif text-[clamp(3rem,8.5vw,6.75rem)] leading-[0.94] font-light tracking-[-0.03em] text-[#f4f1ea]">
              {PHOTOGRAPHER.name}
            </h1>

            <p className="mt-6 max-w-xl text-base leading-relaxed font-light text-[#d6d2c8] sm:text-lg">
              {PHOTOGRAPHER.heroIntro}
            </p>

            <div className="mt-9 flex flex-wrap items-center gap-4">
              <a
                href="#featured"
                className="group inline-flex min-h-[46px] items-center gap-3 border border-[#f4f1ea] bg-[#f4f1ea] px-6 py-3 text-xs font-medium tracking-[0.2em] text-[#080808] uppercase transition-all duration-300 hover:border-[#c8a97e] hover:bg-[#c8a97e]"
              >
                <span>Explore Portfolio</span>
                <ArrowDownRight
                  className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:translate-y-0.5"
                  aria-hidden="true"
                />
              </a>

              <a
                href="#about"
                className="inline-flex min-h-[46px] items-center gap-2 border border-white/25 bg-[#080808]/60 px-6 py-3 text-xs font-medium tracking-[0.2em] text-[#f4f1ea] uppercase backdrop-blur-xs transition-colors duration-300 hover:border-[#c8a97e] hover:text-[#c8a97e]"
              >
                <span>About Me</span>
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </div>
          </motion.div>

          {/* Right exhibition frame trigger & index */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.85, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
            className="flex items-end justify-between border-t border-white/15 pt-5 lg:col-span-4 lg:flex-col lg:items-end lg:border-t-0 lg:border-l lg:pt-0 lg:pl-8"
          >
            <div className="lg:text-right">
              <p className="font-mono text-[10px] tracking-[0.24em] text-[#a39e93] uppercase">
                Exhibition Notes
              </p>
              <p className="mt-1.5 font-serif text-lg font-light text-[#f4f1ea] italic">
                Observation, Light &amp; Mobile Craft
              </p>
            </div>

            <button
              type="button"
              onClick={() => onOpenPhoto(heroPhoto)}
              data-cursor="view"
              className="mt-0 inline-flex min-h-[44px] items-center gap-2.5 border border-white/15 bg-[#0e0e0e]/75 px-4 py-2 font-mono text-[11px] tracking-[0.18em] text-[#f4f1ea] uppercase backdrop-blur-xs transition-colors hover:border-[#c8a97e] hover:text-[#c8a97e] lg:mt-6"
            >
              <Maximize2 className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Inspect Frame</span>
            </button>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
