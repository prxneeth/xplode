"use client";

import { MotionConfig, cancelFrame, frame } from "framer-motion";
import Lenis from "lenis";
import { createContext, useContext, useEffect, useMemo, useRef } from "react";

type ScrollApi = {
  /** Freeze scrolling (loader, open menu). */
  lock: () => void;
  unlock: () => void;
  /** Glide to an in-page anchor such as "#work". */
  scrollTo: (hash: string) => void;
};

const NAV_OFFSET = -72;

const ScrollContext = createContext<ScrollApi>({
  lock: () => {},
  unlock: () => {},
  scrollTo: () => {},
});

export const useSmoothScroll = () => useContext(ScrollContext);

/**
 * Custom smooth scroll. Lenis eases the real document scroll position, so
 * `position: sticky` and Framer Motion's `useScroll` keep working untouched.
 * It is driven from Framer Motion's frame loop so the scroll position and
 * every scroll-linked animation update in the same tick.
 */
export function SmoothScroll({ children }: { children: React.ReactNode }) {
  const lenisRef = useRef<Lenis | null>(null);
  const locks = useRef(0);

  useEffect(() => {
    // People who ask for reduced motion keep native scrolling.
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const lenis = new Lenis({
      lerp: 0.085,
      wheelMultiplier: 0.9,
      anchors: { offset: NAV_OFFSET },
    });
    lenisRef.current = lenis;
    if (locks.current > 0) lenis.stop();

    const tick = ({ timestamp }: { timestamp: number }) => lenis.raf(timestamp);
    frame.update(tick, true);

    return () => {
      cancelFrame(tick);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, []);

  const api = useMemo<ScrollApi>(
    () => ({
      lock() {
        locks.current += 1;
        lenisRef.current?.stop();
        document.documentElement.style.overflow = "hidden";
      },
      unlock() {
        locks.current = Math.max(0, locks.current - 1);
        if (locks.current > 0) return;
        lenisRef.current?.start();
        document.documentElement.style.overflow = "";
      },
      scrollTo(hash) {
        const target = document.querySelector<HTMLElement>(hash);
        if (!target) return;
        if (lenisRef.current) lenisRef.current.scrollTo(target, { offset: NAV_OFFSET, force: true });
        else target.scrollIntoView();
      },
    }),
    [],
  );

  return (
    <ScrollContext.Provider value={api}>
      <MotionConfig reducedMotion="user">{children}</MotionConfig>
    </ScrollContext.Provider>
  );
}
