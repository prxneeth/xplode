"use client";

import {
  AnimatePresence,
  motion,
  useMotionValueEvent,
  useSpring,
  type MotionValue,
} from "framer-motion";
import { useEffect, useRef } from "react";
import { useSmoothScroll } from "./SmoothScroll";
import { LogoMark } from "./ui/Logo";

/** Intro curtain shown while the first pass of the frame sequence loads. */
export function Preloader({ progress, done }: { progress: MotionValue<number>; done: boolean }) {
  const { lock, unlock } = useSmoothScroll();
  const readout = useRef<HTMLSpanElement>(null);
  const eased = useSpring(progress, { stiffness: 70, damping: 22 });

  useMotionValueEvent(eased, "change", (v) => {
    if (readout.current)
      readout.current.textContent = String(Math.min(100, Math.round(v * 100))).padStart(3, "0");
  });

  useEffect(() => {
    if (done) return;
    lock();
    return unlock;
  }, [done, lock, unlock]);

  return (
    <AnimatePresence>
      {!done && (
        <motion.div
          id="preloader"
          exit={{ clipPath: "inset(0 0 100% 0)", opacity: 0.4 }}
          transition={{ duration: 0.9, ease: [0.76, 0, 0.24, 1] }}
          style={{ clipPath: "inset(0 0 0% 0)" }}
          className="fixed inset-0 z-100 flex flex-col items-center justify-center gap-8 bg-void"
        >
          <LogoMark className="h-14 w-auto text-volt" />
          <div className="w-52">
            <div className="hud flex justify-between text-ash">
              <span>Loading sequence</span>
              <span ref={readout} className="text-volt tabular-nums">
                000
              </span>
            </div>
            <div className="mt-3 h-px bg-bone/15">
              <motion.div
                style={{ scaleX: eased }}
                className="h-px origin-left bg-volt shadow-[0_0_12px_var(--color-volt)]"
              />
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
