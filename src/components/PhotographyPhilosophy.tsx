"use client";

import { motion, useReducedMotion } from "framer-motion";
import { PHILOSOPHY_PILLARS } from "@/data/photographer";

export function PhotographyPhilosophy() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section
      id="philosophy"
      aria-labelledby="philosophy-heading"
      className="border-b border-white/[0.08] bg-[#0b0b0b] py-20 sm:py-28 lg:py-36"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 items-end gap-8 border-b border-white/[0.08] pb-12 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <p className="font-mono text-[11px] tracking-[0.28em] text-[#c8a97e] uppercase">
              04 / Approach
            </p>
            <h2
              id="philosophy-heading"
              className="mt-3 font-serif text-4xl leading-[1.04] font-light tracking-[-0.02em] text-[#f4f1ea] sm:text-5xl lg:text-6xl"
            >
              Photography Philosophy
            </h2>
          </div>

          <div className="lg:col-span-5">
            <blockquote className="border-l border-[#c8a97e]/50 pl-5 font-serif text-xl leading-relaxed font-light text-[#d6d2c8] italic sm:text-2xl">
              &ldquo;A mobile camera is enough when you slow down and genuinely
              observe the light already present in front of you.&rdquo;
            </blockquote>
          </div>
        </div>

        <div className="grid grid-cols-1 divide-y divide-white/[0.08] md:grid-cols-2 md:divide-y-0 lg:grid-cols-3">
          {PHILOSOPHY_PILLARS.map((pillar, index) => (
            <motion.article
              key={pillar.index}
              initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{
                duration: 0.55,
                delay: Math.min(index * 0.06, 0.25),
                ease: [0.22, 1, 0.36, 1],
              }}
              className="group border-white/[0.08] py-8 transition-colors hover:bg-[#111111]/60 md:border-b md:p-8 lg:p-10 lg:odd:border-r lg:[&:nth-child(3n)]:border-r-0 md:[&:nth-child(odd)]:border-r lg:[&:nth-child(2)]:border-r"
            >
              <span className="font-mono text-xs tracking-[0.24em] text-[#c8a97e]">
                {pillar.index}
              </span>
              <h3 className="mt-4 font-serif text-2xl leading-snug font-normal text-[#f4f1ea] transition-colors group-hover:text-[#c8a97e]">
                {pillar.title}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-[#a39e93]">
                {pillar.description}
              </p>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
