"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { PHOTOGRAPHER } from "@/data/photographer";

export function IntroScreen() {
  const prefersReducedMotion = useReducedMotion();
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    let delayMs = 1250;

    if (prefersReducedMotion) {
      delayMs = 80;
    } else {
      try {
        const alreadySeen = window.sessionStorage.getItem("dg_intro_seen");
        if (alreadySeen === "1") {
          delayMs = 0;
        } else {
          window.sessionStorage.setItem("dg_intro_seen", "1");
        }
      } catch {
        // Ignore storage access issues
      }
    }

    const timer = window.setTimeout(() => {
      setVisible(false);
    }, delayMs);

    return () => window.clearTimeout(timer);
  }, [prefersReducedMotion]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          role="dialog"
          aria-label="Exhibition introduction"
          initial={{ opacity: 1 }}
          exit={{
            opacity: 0,
            transition: { duration: 0.45, ease: [0.22, 1, 0.36, 1] },
          }}
          className="fixed inset-0 z-[90] flex flex-col items-center justify-center bg-[#060606] px-6 text-[#f4f1ea]"
        >
          <div className="relative flex flex-col items-center text-center">
            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0, scale: 0.94 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
              className="relative px-10 py-8"
            >
              <span className="pointer-events-none absolute top-0 left-0 h-3 w-3 border-t border-l border-[#c8a97e]/60" />
              <span className="pointer-events-none absolute top-0 right-0 h-3 w-3 border-t border-r border-[#c8a97e]/60" />
              <span className="pointer-events-none absolute bottom-0 left-0 h-3 w-3 border-b border-l border-[#c8a97e]/60" />
              <span className="pointer-events-none absolute bottom-0 right-0 h-3 w-3 border-b border-r border-[#c8a97e]/60" />

              <span className="font-mono text-[11px] tracking-[0.38em] text-[#c8a97e] uppercase">
                {PHOTOGRAPHER.monogram}
              </span>

              <h1 className="mt-3 font-serif text-3xl font-light tracking-[-0.02em] text-[#f4f1ea] sm:text-4xl">
                {PHOTOGRAPHER.name}
              </h1>

              <p className="mt-1.5 text-xs tracking-[0.26em] text-[#a39e93] uppercase">
                {PHOTOGRAPHER.title}
              </p>
            </motion.div>

            <div className="mt-5 h-[1px] w-40 overflow-hidden bg-white/10">
              <motion.div
                initial={{ x: "-100%" }}
                animate={{ x: "0%" }}
                transition={{
                  duration: prefersReducedMotion ? 0.1 : 1.05,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="h-full w-full bg-[#c8a97e]"
              />
            </div>

            <button
              type="button"
              onClick={() => setVisible(false)}
              className="mt-6 min-h-[44px] px-4 text-[11px] tracking-[0.22em] text-[#6e6a61] uppercase transition-colors hover:text-[#f4f1ea]"
            >
              Skip
            </button>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
