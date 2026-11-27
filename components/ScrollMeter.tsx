"use client";

import { motion, useMotionValueEvent, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";

/**
 * The ruler from the brand artwork, working as the page's scroll indicator:
 * the ticks and spine fill with green from the top as the page is scrolled,
 * and a pointer rides along showing the percentage.
 *
 * It is drawn in the accent colour with `mix-blend-difference`, so it stays
 * visible over the dark sections, the bright sequence and the lime CTA band.
 */
export function ScrollMeter() {
  const { scrollYProgress } = useScroll();
  const readout = useRef<HTMLSpanElement>(null);

  // Side insets are negative so the fill's glow isn't clipped.
  const clipPath = useTransform(scrollYProgress, (v) => `inset(0 -24px ${100 - v * 100}% -24px)`);
  const top = useTransform(scrollYProgress, (v) => `${v * 100}%`);

  useMotionValueEvent(scrollYProgress, "change", (v) => {
    if (readout.current) readout.current.textContent = String(Math.round(v * 100)).padStart(2, "0");
  });

  return (
    <div
      aria-hidden
      className="pointer-events-none fixed top-1/2 right-1.5 z-40 flex -translate-y-1/2 flex-col items-end gap-3 text-volt mix-blend-difference lg:right-6"
    >
      <svg viewBox="0 0 24 24" className="hidden h-5 w-5 lg:block" fill="none">
        <circle cx="12" cy="12" r="6" stroke="currentColor" strokeWidth="1" />
        <circle cx="12" cy="12" r="1.5" fill="currentColor" />
        <path d="M12 1v6M12 17v6M1 12h6M17 12h6" stroke="currentColor" strokeWidth="1" />
      </svg>

      <div className="relative h-[34svh] w-2 lg:h-[46vh] lg:w-4">
        {/* empty track */}
        <div className="ticks absolute inset-0 opacity-40" />
        <div className="absolute inset-y-0 right-0 w-px bg-current opacity-40" />

        {/* fill */}
        <motion.div style={{ clipPath }} className="absolute inset-0">
          <div className="ticks absolute inset-0" />
          <div className="absolute inset-y-0 right-0 w-[3px] bg-linear-to-b from-plasma to-volt shadow-[0_0_14px_var(--color-volt)]" />
        </motion.div>

        {/* pointer */}
        <motion.div
          style={{ top }}
          className="hud absolute right-full mr-2 hidden -translate-y-1/2 items-center gap-1.5 lg:flex"
        >
          <span ref={readout} className="tabular-nums">
            00
          </span>
          <svg viewBox="0 0 6 8" className="h-2 w-1.5" fill="currentColor">
            <path d="M0 0l6 4-6 4z" />
          </svg>
        </motion.div>
      </div>

      <span className="hidden h-1.5 w-4 bg-current opacity-60 lg:block" />
    </div>
  );
}
