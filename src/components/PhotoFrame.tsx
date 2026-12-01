"use client";

import Image from "next/image";
import { Maximize2 } from "lucide-react";
import type { Photograph } from "@/data/photographs";
import { cn } from "@/lib/utils";

interface PhotoFrameProps {
  photo: Photograph;
  onOpen: (photo: Photograph) => void;
  sizes: string;
  aspectClassName?: string;
  priority?: boolean;
  indexLabel?: string;
  className?: string;
}

export function PhotoFrame({
  photo,
  onOpen,
  sizes,
  aspectClassName,
  priority = false,
  indexLabel,
  className,
}: PhotoFrameProps) {
  return (
    <figure className={cn("group relative", className)}>
      <button
        type="button"
        onClick={() => onOpen(photo)}
        data-cursor="view"
        aria-label={
          photo.title
            ? `View photograph: ${photo.title}`
            : `View photograph (${photo.alt})`
        }
        className="relative block w-full overflow-hidden border border-white/[0.08] bg-[#111111] text-left transition-colors duration-500 hover:border-[#c8a97e]/45 focus-visible:border-[#c8a97e]"
      >
        <div
          className={cn(
            "relative w-full overflow-hidden bg-[#0e0e0e]",
            aspectClassName
          )}
          style={
            !aspectClassName
              ? { aspectRatio: `${photo.width} / ${photo.height}` }
              : undefined
          }
        >
          <Image
            src={photo.src}
            alt={photo.alt}
            fill={!aspectClassName ? true : true}
            sizes={sizes}
            priority={priority}
            quality={90}
            className="object-cover transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.025]"
          />

          {/* Honest archival placeholder plate overlay — vanishes automatically when real photos are added */}
          {photo.isPlaceholder && (
            <div className="pointer-events-none absolute inset-0 flex flex-col justify-between p-4 sm:p-5">
              <div className="flex items-center justify-between gap-2">
                <span className="font-mono text-[10px] tracking-[0.22em] text-[#c8a97e]/85 uppercase">
                  {photo.slotLabel ?? "ARCHIVE PLATE"}
                </span>
                <span className="border border-white/10 bg-[#080808]/60 px-2 py-0.5 font-mono text-[9px] tracking-[0.18em] text-[#a39e93] uppercase">
                  Placeholder
                </span>
              </div>

              <div className="border-t border-white/[0.08] pt-2.5 pr-12">
                <p className="font-mono text-[10px] tracking-[0.14em] text-[#a39e93]/85">
                  Add original photo to{" "}
                  <span className="text-[#f4f1ea]/90">
                    {photo.dropFolder ?? "public/images/"}
                  </span>
                </p>
              </div>
            </div>
          )}

          {/* Subtle hover frame indicator */}
          <div className="pointer-events-none absolute right-3 bottom-3 flex h-8 w-8 items-center justify-center border border-white/15 bg-[#080808]/75 text-[#f4f1ea] opacity-0 backdrop-blur-xs transition-opacity duration-300 group-hover:opacity-100">
            <Maximize2 className="h-3.5 w-3.5" aria-hidden="true" />
          </div>
        </div>
      </button>

      {/* Only render caption metadata if an explicit title/description exists or index label is shown */}
      {(indexLabel || photo.title || photo.description) && (
        <figcaption className="mt-3 flex items-baseline justify-between gap-4">
          <div className="min-w-0">
            {photo.title && (
              <p className="font-serif text-lg font-normal tracking-[-0.01em] text-[#f4f1ea]">
                {photo.title}
              </p>
            )}
            {photo.description && (
              <p className="mt-0.5 text-xs leading-relaxed text-[#a39e93]">
                {photo.description}
              </p>
            )}
          </div>
          {indexLabel && (
            <span className="shrink-0 font-mono text-[11px] tracking-[0.2em] text-[#6e6a61]">
              {indexLabel}
            </span>
          )}
        </figcaption>
      )}
    </figure>
  );
}
