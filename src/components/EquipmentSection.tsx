"use client";

import { motion, useReducedMotion } from "framer-motion";
import { EQUIPMENT_LIST } from "@/data/photographer";

export function EquipmentSection() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section
      id="equipment"
      aria-labelledby="equipment-heading"
      className="border-b border-white/[0.08] bg-[#080808] py-20 sm:py-28 lg:py-32"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <p className="font-mono text-[11px] tracking-[0.28em] text-[#c8a97e] uppercase">
              05 / Tools &amp; Gear
            </p>
            <h2
              id="equipment-heading"
              className="mt-3 font-serif text-4xl leading-[1.05] font-light tracking-[-0.02em] text-[#f4f1ea] sm:text-5xl"
            >
              Equipment Timeline
            </h2>
            <p className="mt-5 max-w-sm text-sm leading-relaxed text-[#a39e93]">
              Every frame in this portfolio is made with a smartphone camera and
              occasional mobile editing—focusing on composition over complex
              gear.
            </p>
          </div>

          <div className="divide-y divide-white/[0.08] border-t border-b border-white/[0.08] lg:col-span-8">
            {EQUIPMENT_LIST.map((item, index) => (
              <motion.div
                key={item.index}
                initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  duration: 0.55,
                  delay: index * 0.08,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="grid grid-cols-1 gap-4 py-7 sm:grid-cols-12 sm:items-baseline sm:gap-6 sm:py-9"
              >
                <div className="flex items-baseline gap-4 sm:col-span-4">
                  <span className="font-mono text-xs tracking-[0.2em] text-[#c8a97e]">
                    {item.index}
                  </span>
                  <div>
                    <p className="font-mono text-[11px] tracking-[0.18em] text-[#6e6a61] uppercase">
                      {item.period}
                    </p>
                    <p className="mt-0.5 text-xs tracking-[0.14em] text-[#a39e93] uppercase">
                      {item.role}
                    </p>
                  </div>
                </div>

                <div className="sm:col-span-8">
                  <h3 className="font-serif text-2xl font-normal text-[#f4f1ea] sm:text-3xl">
                    {item.name}
                  </h3>
                  <p className="mt-2 max-w-xl text-sm leading-relaxed text-[#a39e93]">
                    {item.note}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
