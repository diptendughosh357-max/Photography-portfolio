"use client";

import { motion, useReducedMotion } from "framer-motion";
import { JOURNEY_TIMELINE } from "@/data/photographer";

export function PhotographyJourney() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <div className="border-t border-white/[0.08] pt-10">
      <p className="font-mono text-[10px] tracking-[0.26em] text-[#c8a97e] uppercase">
        Photography Timeline
      </p>

      <ol className="mt-6 space-y-8 border-l border-white/15 pl-6 sm:pl-8">
        {JOURNEY_TIMELINE.map((milestone, index) => (
          <motion.li
            key={milestone.period}
            initial={prefersReducedMotion ? false : { opacity: 0, x: -12 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{
              duration: 0.55,
              delay: index * 0.08,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="relative"
          >
            <span
              aria-hidden="true"
              className="absolute top-1.5 -left-[29px] h-2 w-2 rounded-full border border-[#c8a97e] bg-[#080808] sm:-left-[37px]"
            />

            <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
              <span className="font-mono text-xs tracking-[0.18em] text-[#c8a97e]">
                {milestone.period}
              </span>
              {milestone.device && (
                <span className="font-mono text-[11px] tracking-[0.16em] text-[#6e6a61] uppercase">
                  · {milestone.device}
                </span>
              )}
            </div>

            <h3 className="mt-1.5 font-serif text-2xl font-normal text-[#f4f1ea]">
              {milestone.title}
            </h3>

            <p className="mt-2 max-w-xl text-sm leading-relaxed text-[#a39e93]">
              {milestone.summary}
            </p>
          </motion.li>
        ))}
      </ol>
    </div>
  );
}
