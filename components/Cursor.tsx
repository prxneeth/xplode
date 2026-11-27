"use client";

import { motion, useMotionValue, useSpring } from "framer-motion";
import { useEffect, useState } from "react";

/** Desktop-only follower ring; the native cursor stays visible. */
export function Cursor() {
  const x = useMotionValue(-100);
  const y = useMotionValue(-100);
  const sx = useSpring(x, { stiffness: 420, damping: 34, mass: 0.4 });
  const sy = useSpring(y, { stiffness: 420, damping: 34, mass: 0.4 });
  const [hot, setHot] = useState(false);

  useEffect(() => {
    if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;
    const move = (e: PointerEvent) => {
      x.set(e.clientX);
      y.set(e.clientY);
      setHot(!!(e.target as Element | null)?.closest?.("a, button"));
    };
    window.addEventListener("pointermove", move, { passive: true });
    return () => window.removeEventListener("pointermove", move);
  }, [x, y]);

  return (
    <motion.div
      aria-hidden
      style={{ x: sx, y: sy }}
      className="pointer-events-none fixed top-0 left-0 z-90 hidden [@media(hover:hover)_and_(pointer:fine)]:block"
    >
      <span
        className={`block -translate-x-1/2 -translate-y-1/2 rounded-full border border-volt transition-[width,height,background-color] duration-300 ${
          hot ? "h-12 w-12 bg-volt/15" : "h-6 w-6"
        }`}
      />
    </motion.div>
  );
}
