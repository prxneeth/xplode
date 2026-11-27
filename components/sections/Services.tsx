"use client";

import {
  AnimatePresence,
  motion,
  useMotionValue,
  useSpring,
  useTransform,
  useVelocity,
} from "framer-motion";
import { useState } from "react";
import { services } from "@/lib/site";
import { Reveal, SectionLabel } from "../ui/Reveal";

const num = (i: number) => String(i + 1).padStart(2, "0");

export function Services() {
  const [active, setActive] = useState<number | null>(null);

  // Floating "what's included" card: trails the cursor on a spring and
  // leans into the direction of travel, like a card being dragged in 3D.
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const x = useSpring(mx, { stiffness: 260, damping: 28, mass: 0.6 });
  const y = useSpring(my, { stiffness: 260, damping: 28, mass: 0.6 });
  const vx = useVelocity(x);
  const vy = useVelocity(y);
  const rotateY = useSpring(useTransform(vx, [-1800, 1800], [-26, 26], { clamp: true }), {
    stiffness: 160,
    damping: 18,
  });
  const rotateX = useSpring(useTransform(vy, [-1800, 1800], [20, -20], { clamp: true }), {
    stiffness: 160,
    damping: 18,
  });

  const track = (e: React.PointerEvent) => {
    if (e.pointerType !== "mouse") return;
    mx.set(e.clientX);
    my.set(e.clientY);
  };

  return (
    <section
      id="services"
      className="mx-auto w-full max-w-[1600px] px-6 py-24 md:px-12 md:py-36 lg:px-[6vw]"
    >
      <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <div className="lg:sticky lg:top-32">
            <SectionLabel>What we do</SectionLabel>
            <Reveal tilt>
              <h2 className="display mt-6 text-[clamp(2rem,3.6vw,3.5rem)] text-bone">
                Everything your brand needs, <span className="text-volt">under one roof.</span>
              </h2>
            </Reveal>
            <Reveal delay={0.1}>
              <p className="mt-6 max-w-sm text-bone/70">
                From the first sketch of your logo to the ad that brings in your next customer, we
                handle every part of how your brand looks, speaks and sells.
              </p>
              <a href="#contact" className="btn btn-ghost mt-8">
                Start a project
              </a>
            </Reveal>
          </div>
        </div>

        {/* Desktop: numbered list with hover reveal */}
        <ol
          className="hidden lg:col-span-8 lg:block"
          onPointerMove={track}
          onPointerLeave={() => setActive(null)}
        >
          {services.map((service, i) => (
            <li key={service.slug}>
              <a
                href="#contact"
                onPointerEnter={(e) => {
                  if (e.pointerType !== "mouse") return;
                  mx.jump(e.clientX);
                  my.jump(e.clientY);
                  setActive(i);
                }}
                onFocus={() => setActive(null)}
                className={`group grid grid-cols-[3.5rem_1fr_auto] items-baseline gap-4 border-t border-line py-7 transition-opacity duration-300 last:border-b ${
                  active !== null && active !== i ? "opacity-35" : ""
                }`}
              >
                <span className="hud text-volt">{num(i)}</span>
                <span>
                  <span className="display block text-[clamp(1.5rem,2.5vw,2.5rem)] text-bone transition-[color,translate] duration-300 group-hover:translate-x-3 group-hover:text-volt group-focus-visible:text-volt">
                    {service.title}
                  </span>
                  <span className="mt-2 block text-bone/60">{service.line}</span>
                </span>
                <span className="font-display text-2xl text-bone/40 transition-[color,translate] duration-300 group-hover:translate-x-1 group-hover:text-volt">
                  →
                </span>
              </a>
            </li>
          ))}
        </ol>

        {/* Mobile: swipeable cards (nothing is hover-only) */}
        <ol
          data-lenis-prevent-touch
          className="-mx-6 flex snap-x snap-mandatory gap-4 overflow-x-auto px-6 pb-4 [scrollbar-width:none] md:-mx-12 md:px-12 lg:hidden"
        >
          {services.map((service, i) => (
            <li
              key={service.slug}
              className="flex w-[82%] max-w-sm shrink-0 snap-center flex-col border border-line bg-panel p-6"
            >
              <span className="hud text-volt">{num(i)}</span>
              <h3 className="display mt-4 text-2xl text-bone">{service.title}</h3>
              <p className="mt-3 text-bone/70">{service.line}</p>
              <ul className="mt-6 space-y-2 border-t border-line pt-5 text-sm text-bone/70">
                {service.items.slice(0, 5).map((item) => (
                  <li key={item} className="flex gap-3">
                    <span className="mt-[0.6em] h-px w-3 shrink-0 bg-volt" />
                    {item}
                  </li>
                ))}
              </ul>
              {service.items.length > 5 && (
                <p className="hud mt-4 text-ash">+ {service.items.length - 5} more</p>
              )}
            </li>
          ))}
        </ol>
      </div>

      {/* cursor-following 3D card */}
      <motion.div
        aria-hidden
        style={{ x, y }}
        className="pointer-events-none fixed top-0 left-0 z-30 hidden perspective-[900px] lg:block"
      >
        <AnimatePresence>
          {active !== null && (
            <motion.div
              key="card"
              style={{ rotateX, rotateY }}
              initial={{ opacity: 0, scale: 0.7 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.7 }}
              transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
              className="absolute top-6 left-6 w-80 border border-volt/40 bg-panel/95 p-6 shadow-[0_30px_80px_-20px_rgba(0,0,0,0.9),0_0_60px_-24px_var(--color-volt)]"
            >
              <span className="absolute -top-px -left-px h-3 w-3 border-t-2 border-l-2 border-volt" />
              <span className="absolute -right-px -bottom-px h-3 w-3 border-r-2 border-b-2 border-volt" />
              <AnimatePresence mode="wait" initial={false}>
                <motion.div
                  key={active}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.16 }}
                >
                  <div className="hud flex justify-between text-ash">
                    <span>What&apos;s included</span>
                    <span className="text-volt">{num(active)} / 09</span>
                  </div>
                  <ul className="mt-5 space-y-2.5 text-sm text-bone/85">
                    {services[active].items.slice(0, 6).map((item) => (
                      <li key={item} className="flex gap-3">
                        <span className="mt-[0.6em] h-px w-3 shrink-0 bg-volt" />
                        {item}
                      </li>
                    ))}
                  </ul>
                  {services[active].items.length > 6 && (
                    <p className="hud mt-5 text-ash">+ {services[active].items.length - 6} more</p>
                  )}
                </motion.div>
              </AnimatePresence>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>
    </section>
  );
}
