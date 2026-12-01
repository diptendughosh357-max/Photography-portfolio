"use client";

import { useEffect, useState, useSyncExternalStore } from "react";
import { motion, useMotionValue, useReducedMotion, useSpring } from "framer-motion";

function subscribePointerFine(callback: () => void) {
  const mql = window.matchMedia("(pointer: fine)");
  mql.addEventListener("change", callback);
  return () => mql.removeEventListener("change", callback);
}

function getPointerFineSnapshot() {
  return window.matchMedia("(pointer: fine)").matches;
}

function getPointerFineServerSnapshot() {
  return false;
}

export function CustomCursor() {
  const prefersReducedMotion = useReducedMotion();
  const isFinePointer = useSyncExternalStore(
    subscribePointerFine,
    getPointerFineSnapshot,
    getPointerFineServerSnapshot
  );
  const enabled = isFinePointer && !prefersReducedMotion;
  const [cursorMode, setCursorMode] = useState<"default" | "view" | "link">("default");

  const cursorX = useMotionValue(-100);
  const cursorY = useMotionValue(-100);
  const smoothX = useSpring(cursorX, { stiffness: 420, damping: 34, mass: 0.5 });
  const smoothY = useSpring(cursorY, { stiffness: 420, damping: 34, mass: 0.5 });

  useEffect(() => {
    if (!enabled) return;

    const handleMove = (e: MouseEvent) => {
      cursorX.set(e.clientX);
      cursorY.set(e.clientY);

      const target = e.target as HTMLElement | null;
      if (!target) return;

      if (target.closest("[data-cursor='view']")) {
        setCursorMode("view");
      } else if (target.closest("a, button, input, textarea, select")) {
        setCursorMode("link");
      } else {
        setCursorMode("default");
      }
    };

    const handleLeave = () => {
      cursorX.set(-100);
      cursorY.set(-100);
    };

    window.addEventListener("mousemove", handleMove, { passive: true });
    document.addEventListener("mouseleave", handleLeave);

    return () => {
      window.removeEventListener("mousemove", handleMove);
      document.removeEventListener("mouseleave", handleLeave);
    };
  }, [cursorX, cursorY, enabled]);

  if (!enabled) return null;

  return (
    <motion.div
      aria-hidden="true"
      style={{ x: smoothX, y: smoothY }}
      className="pointer-events-none fixed top-0 left-0 z-[80] -translate-x-1/2 -translate-y-1/2"
    >
      <div
        className={`flex items-center justify-center rounded-full border transition-all duration-200 ${
          cursorMode === "view"
            ? "h-14 w-14 border-[#c8a97e]/80 bg-[#080808]/60 backdrop-blur-xs"
            : cursorMode === "link"
              ? "h-8 w-8 border-[#f4f1ea]/50 bg-transparent"
              : "h-4 w-4 border-[#f4f1ea]/30 bg-transparent"
        }`}
      >
        {cursorMode === "view" && (
          <span className="font-mono text-[9px] tracking-[0.2em] text-[#f4f1ea] uppercase">
            View
          </span>
        )}
      </div>
    </motion.div>
  );
}
