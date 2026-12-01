"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Menu, X } from "lucide-react";
import { PHOTOGRAPHER } from "@/data/photographer";
import { cn } from "@/lib/utils";

const NAV_ITEMS = [
  { label: "Selected", href: "#featured" },
  { label: "Categories", href: "#categories" },
  { label: "About", href: "#about" },
  { label: "Philosophy", href: "#philosophy" },
  { label: "Equipment", href: "#equipment" },
  { label: "Instagram", href: "#instagram" },
  { label: "Contact", href: "#contact" },
];

export function Navbar() {
  const prefersReducedMotion = useReducedMotion();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 36);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!mobileOpen) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMobileOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [mobileOpen]);

  return (
    <>
      <header
        className={cn(
          "fixed top-0 right-0 left-0 z-50 transition-all duration-500",
          scrolled
            ? "border-b border-white/[0.08] bg-[#080808]/88 backdrop-blur-md"
            : "border-b border-transparent bg-gradient-to-b from-[#080808]/85 to-transparent"
        )}
      >
        <div className="mx-auto flex h-16 max-w-[1440px] items-center justify-between px-5 sm:h-20 sm:px-8 lg:px-12">
          <a
            href="#top"
            className="group flex min-h-[44px] items-center gap-3"
            aria-label={`${PHOTOGRAPHER.name} — Back to top`}
          >
            <span className="flex h-8 w-8 items-center justify-center border border-white/20 font-mono text-[11px] tracking-[0.18em] text-[#c8a97e] transition-colors group-hover:border-[#c8a97e]">
              {PHOTOGRAPHER.monogram}
            </span>
            <span className="font-serif text-lg font-normal tracking-[0.01em] text-[#f4f1ea] sm:text-xl">
              {PHOTOGRAPHER.name}
            </span>
          </a>

          <nav aria-label="Primary navigation" className="hidden items-center gap-7 lg:flex">
            {NAV_ITEMS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="relative py-2 text-[11px] font-medium tracking-[0.2em] text-[#a39e93] uppercase transition-colors hover:text-[#f4f1ea]"
              >
                {item.label}
              </a>
            ))}
          </nav>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav-drawer"
            aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
            className="flex min-h-[44px] min-w-[44px] items-center justify-center border border-white/15 bg-[#0e0e0e]/80 text-[#f4f1ea] transition-colors hover:border-[#c8a97e]/60 lg:hidden"
          >
            {mobileOpen ? (
              <X className="h-5 w-5" aria-hidden="true" />
            ) : (
              <Menu className="h-5 w-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </header>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            id="mobile-nav-drawer"
            role="dialog"
            aria-modal="true"
            aria-label="Mobile navigation"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: prefersReducedMotion ? 0.1 : 0.24 }}
            className="fixed inset-0 z-40 flex flex-col justify-between bg-[#080808]/98 px-6 pt-24 pb-10 backdrop-blur-md lg:hidden"
          >
            <nav aria-label="Mobile sections" className="flex flex-col divide-y divide-white/[0.08]">
              {NAV_ITEMS.map((item, idx) => (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className="flex min-h-[54px] items-center justify-between py-3 font-serif text-2xl font-light text-[#f4f1ea] transition-colors hover:text-[#c8a97e]"
                >
                  <span>{item.label}</span>
                  <span className="font-mono text-xs tracking-[0.2em] text-[#6e6a61]">
                    {String(idx + 1).padStart(2, "0")}
                  </span>
                </a>
              ))}
            </nav>

            <div className="border-t border-white/[0.08] pt-6 text-xs text-[#a39e93]">
              <p className="font-mono tracking-[0.18em] text-[#c8a97e] uppercase">
                {PHOTOGRAPHER.title} · {PHOTOGRAPHER.location}
              </p>
              <div className="mt-3 flex flex-wrap gap-4">
                <a
                  href={`mailto:${PHOTOGRAPHER.email}`}
                  className="underline decoration-white/25 underline-offset-4 hover:text-[#f4f1ea]"
                >
                  {PHOTOGRAPHER.email}
                </a>
                <a
                  href={PHOTOGRAPHER.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="underline decoration-white/25 underline-offset-4 hover:text-[#f4f1ea]"
                >
                  {PHOTOGRAPHER.instagramHandle}
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
