"use client";

import { ArrowUp } from "lucide-react";
import { PHOTOGRAPHER } from "@/data/photographer";

export function Footer() {
  const scrollToTop = () => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    window.scrollTo({
      top: 0,
      behavior: reduced ? "auto" : "smooth",
    });
  };

  return (
    <footer className="bg-[#060606] py-12 sm:py-16">
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <div className="flex flex-col justify-between gap-8 border-b border-white/[0.08] pb-10 sm:flex-row sm:items-end">
          <div>
            <p className="font-serif text-2xl font-light text-[#f4f1ea] sm:text-3xl">
              {PHOTOGRAPHER.name}
            </p>
            <p className="mt-1 font-mono text-[11px] tracking-[0.22em] text-[#a39e93] uppercase">
              {PHOTOGRAPHER.title} · {PHOTOGRAPHER.location}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-6">
            <a
              href={PHOTOGRAPHER.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="min-h-[44px] inline-flex items-center text-xs tracking-[0.18em] text-[#a39e93] uppercase transition-colors hover:text-[#c8a97e]"
            >
              Instagram
            </a>
            <a
              href={`mailto:${PHOTOGRAPHER.email}`}
              className="min-h-[44px] inline-flex items-center text-xs tracking-[0.18em] text-[#a39e93] uppercase transition-colors hover:text-[#c8a97e]"
            >
              Email
            </a>
            <button
              type="button"
              onClick={scrollToTop}
              aria-label="Back to top"
              className="inline-flex min-h-[44px] items-center gap-2 border border-white/15 px-4 py-2 font-mono text-[11px] tracking-[0.18em] text-[#f4f1ea] uppercase transition-colors hover:border-[#c8a97e] hover:text-[#c8a97e]"
            >
              <span>Back to Top</span>
              <ArrowUp className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
          </div>
        </div>

        <div className="mt-8 flex flex-col justify-between gap-3 text-xs text-[#6e6a61] sm:flex-row sm:items-center">
          <p>
            &copy; {new Date().getFullYear()} {PHOTOGRAPHER.name}. All rights
            reserved.
          </p>
          <p className="font-mono text-[10px] tracking-[0.16em] uppercase">
            Personal Photography Archive
          </p>
        </div>
      </div>
    </footer>
  );
}
