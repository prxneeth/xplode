"use client";

import { motion } from "framer-motion";

const EASE = [0.16, 1, 0.3, 1] as const;

/**
 * Fade-up on scroll, once. With `tilt` the element also swings up out of the
 * page in 3D, which is the signature entrance for headings and tiles.
 * The tilt leans *away* from the viewer: leaning toward them makes the box
 * project wider than its column and causes sideways scroll on phones.
 */
export function Reveal({
  children,
  className,
  delay = 0,
  tilt = false,
}: {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  tilt?: boolean;
}) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: 40, rotateX: tilt ? 32 : 0 }}
      whileInView={{ opacity: 1, y: 0, rotateX: 0 }}
      viewport={{ once: true, margin: "0px 0px -10% 0px" }}
      transition={{ duration: tilt ? 0.8 : 0.5, delay, ease: EASE }}
      style={tilt ? { transformPerspective: 1100, transformOrigin: "50% 100%" } : undefined}
    >
      {children}
    </motion.div>
  );
}

export function SectionLabel({ children }: { children: React.ReactNode }) {
  return (
    <p className="hud flex items-center gap-3 text-volt">
      <span className="h-px w-8 bg-volt" aria-hidden />
      {children}
    </p>
  );
}
