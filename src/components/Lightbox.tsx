"use client";

import { useCallback, useEffect, useRef } from "react";
import Image from "next/image";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import { CATEGORIES, type Photograph } from "@/data/photographs";

interface LightboxProps {
  photos: Photograph[];
  currentIndex: number | null;
  onClose: () => void;
  onNavigate: (nextIndex: number) => void;
}

export function Lightbox({
  photos,
  currentIndex,
  onClose,
  onNavigate,
}: LightboxProps) {
  const prefersReducedMotion = useReducedMotion();
  const touchStartX = useRef<number | null>(null);
  const touchStartY = useRef<number | null>(null);
  const closeButtonRef = useRef<HTMLButtonElement | null>(null);

  const isOpen =
    currentIndex !== null &&
    currentIndex >= 0 &&
    currentIndex < photos.length;

  const activePhoto = isOpen ? photos[currentIndex] : null;
  const total = photos.length;

  const handlePrev = useCallback(() => {
    if (!isOpen || total <= 1 || currentIndex === null) return;
    onNavigate((currentIndex - 1 + total) % total);
  }, [currentIndex, isOpen, onNavigate, total]);

  const handleNext = useCallback(() => {
    if (!isOpen || total <= 1 || currentIndex === null) return;
    onNavigate((currentIndex + 1) % total);
  }, [currentIndex, isOpen, onNavigate, total]);

  // Lock body scroll and wire keyboard controls while Lightbox is open
  useEffect(() => {
    if (!isOpen) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeButtonRef.current?.focus();

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault();
        onClose();
      } else if (e.key === "ArrowLeft") {
        e.preventDefault();
        handlePrev();
      } else if (e.key === "ArrowRight") {
        e.preventDefault();
        handleNext();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [handleNext, handlePrev, isOpen, onClose]);

  const categoryTitle = activePhoto
    ? CATEGORIES.find((c) => c.slug === activePhoto.category)?.title ??
      activePhoto.category
    : "";

  return (
    <AnimatePresence>
      {isOpen && activePhoto && currentIndex !== null && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label="Full-screen photography viewer"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: prefersReducedMotion ? 0.1 : 0.28 }}
          className="fixed inset-0 z-[100] flex flex-col bg-[#050505]/97 backdrop-blur-md"
          onTouchStart={(e) => {
            touchStartX.current = e.changedTouches[0]?.clientX ?? null;
            touchStartY.current = e.changedTouches[0]?.clientY ?? null;
          }}
          onTouchEnd={(e) => {
            if (touchStartX.current === null || touchStartY.current === null)
              return;
            const endX = e.changedTouches[0]?.clientX ?? 0;
            const endY = e.changedTouches[0]?.clientY ?? 0;
            const dx = endX - touchStartX.current;
            const dy = endY - touchStartY.current;
            touchStartX.current = null;
            touchStartY.current = null;

            if (Math.abs(dx) > 45 && Math.abs(dx) > Math.abs(dy) * 1.2) {
              if (dx > 0) {
                handlePrev();
              } else {
                handleNext();
              }
            }
          }}
        >
          {/* Top Viewer Bar */}
          <header className="flex shrink-0 items-center justify-between border-b border-white/[0.08] px-4 py-3 sm:px-8 sm:py-4">
            <div className="flex items-center gap-4">
              <span className="font-mono text-xs tracking-[0.22em] text-[#c8a97e] uppercase">
                {String(currentIndex + 1).padStart(2, "0")} /{" "}
                {String(total).padStart(2, "0")}
              </span>
              <span className="hidden h-3 w-[1px] bg-white/15 sm:inline-block" />
              <span className="text-xs tracking-[0.18em] text-[#a39e93] uppercase">
                {categoryTitle}
              </span>
            </div>

            <button
              ref={closeButtonRef}
              type="button"
              onClick={onClose}
              aria-label="Close photography viewer"
              className="flex min-h-[44px] min-w-[44px] items-center justify-center gap-2 border border-white/15 bg-[#111111] px-3 text-xs tracking-[0.18em] text-[#f4f1ea] uppercase transition-colors hover:border-[#c8a97e]/60 hover:text-[#c8a97e]"
            >
              <span className="hidden sm:inline">Close</span>
              <X className="h-4 w-4" aria-hidden="true" />
            </button>
          </header>

          {/* Main Stage */}
          <div
            className="relative flex flex-1 items-center justify-center overflow-hidden px-4 py-4 sm:px-16 sm:py-8"
            onClick={(e) => {
              if (e.target === e.currentTarget) onClose();
            }}
          >
            {total > 1 && (
              <button
                type="button"
                onClick={handlePrev}
                aria-label="Previous photograph"
                className="absolute left-2 z-20 hidden min-h-[48px] min-w-[48px] items-center justify-center border border-white/10 bg-[#0c0c0c]/85 text-[#f4f1ea] transition-colors hover:border-[#c8a97e]/60 hover:text-[#c8a97e] sm:left-6 sm:flex"
              >
                <ChevronLeft className="h-5 w-5" aria-hidden="true" />
              </button>
            )}

            <AnimatePresence mode="wait">
              <motion.div
                key={activePhoto.id}
                initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, scale: 0.985 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, scale: 0.985 }}
                transition={{ duration: prefersReducedMotion ? 0.1 : 0.25, ease: [0.22, 1, 0.36, 1] }}
                className="relative flex h-[66vh] w-full max-w-6xl items-center justify-center sm:h-[76vh]"
              >
                <div className="relative h-full w-full">
                  <Image
                    src={activePhoto.src}
                    alt={activePhoto.alt}
                    fill
                    sizes="(max-width: 768px) 96vw, 85vw"
                    quality={95}
                    priority
                    className="object-contain"
                  />

                  {activePhoto.isPlaceholder && (
                    <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center p-6 text-center">
                      <span className="font-mono text-xs tracking-[0.26em] text-[#c8a97e] uppercase">
                        {activePhoto.slotLabel ?? "ARCHIVE PLATE"}
                      </span>
                      <p className="mt-2 font-serif text-xl text-[#f4f1ea] sm:text-2xl">
                        Original Photograph Placeholder
                      </p>
                      <p className="mt-2 max-w-md font-mono text-xs text-[#a39e93]">
                        Place your image file inside{" "}
                        <span className="text-[#f4f1ea]">
                          {activePhoto.dropFolder ?? "public/images/"}
                        </span>{" "}
                        to display it here in full resolution.
                      </p>
                    </div>
                  )}
                </div>
              </motion.div>
            </AnimatePresence>

            {total > 1 && (
              <button
                type="button"
                onClick={handleNext}
                aria-label="Next photograph"
                className="absolute right-2 z-20 hidden min-h-[48px] min-w-[48px] items-center justify-center border border-white/10 bg-[#0c0c0c]/85 text-[#f4f1ea] transition-colors hover:border-[#c8a97e]/60 hover:text-[#c8a97e] sm:right-6 sm:flex"
              >
                <ChevronRight className="h-5 w-5" aria-hidden="true" />
              </button>
            )}
          </div>

          {/* Bottom Caption & Mobile Touch Controls */}
          <footer className="flex shrink-0 flex-col gap-3 border-t border-white/[0.08] px-4 py-3 sm:flex-row sm:items-center sm:justify-between sm:px-8 sm:py-4">
            <div className="min-h-[1.25rem]">
              {activePhoto.title && (
                <p className="font-serif text-lg text-[#f4f1ea]">
                  {activePhoto.title}
                </p>
              )}
              {activePhoto.description && (
                <p className="mt-0.5 text-xs text-[#a39e93]">
                  {activePhoto.description}
                </p>
              )}
              {!activePhoto.title && !activePhoto.description && (
                <p className="font-mono text-[11px] tracking-[0.18em] text-[#6e6a61] uppercase">
                  {activePhoto.isPlaceholder
                    ? `Category: ${categoryTitle} · Archival Placeholder`
                    : `${categoryTitle} · Diptendu Ghosh`}
                </p>
              )}
            </div>

            <div className="flex items-center justify-between gap-3 sm:justify-end">
              <span className="font-mono text-[10px] tracking-[0.18em] text-[#6e6a61] uppercase sm:hidden">
                Swipe or tap arrows
              </span>
              <span className="hidden font-mono text-[10px] tracking-[0.18em] text-[#6e6a61] uppercase sm:inline">
                Arrow keys to navigate · Esc to close
              </span>

              {total > 1 && (
                <div className="flex items-center gap-2 sm:hidden">
                  <button
                    type="button"
                    onClick={handlePrev}
                    aria-label="Previous photograph"
                    className="flex min-h-[44px] min-w-[44px] items-center justify-center border border-white/15 bg-[#111111] text-[#f4f1ea]"
                  >
                    <ChevronLeft className="h-4 w-4" aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    onClick={handleNext}
                    aria-label="Next photograph"
                    className="flex min-h-[44px] min-w-[44px] items-center justify-center border border-white/15 bg-[#111111] text-[#f4f1ea]"
                  >
                    <ChevronRight className="h-4 w-4" aria-hidden="true" />
                  </button>
                </div>
              )}
            </div>
          </footer>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
