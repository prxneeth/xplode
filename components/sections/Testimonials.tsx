"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useState } from "react";
import { googleRating, testimonials } from "@/lib/site";
import { Reveal, SectionLabel } from "../ui/Reveal";

const num = (i: number) => String(i + 1).padStart(2, "0");

export function Testimonials() {
  const [[index, direction], setState] = useState<[number, number]>([0, 1]);
  const count = testimonials.length;
  if (!count) return null;

  const go = (next: number) =>
    setState(([current]) => [(next + count) % count, next > current ? 1 : -1]);
  const item = testimonials[index];

  return (
    <section id="testimonials" className="border-t border-line bg-carbon">
      <div className="mx-auto w-full max-w-[1600px] px-6 py-24 md:px-12 md:py-36 lg:px-[6vw]">
        <div className="flex flex-wrap items-end justify-between gap-8">
          <div>
            <SectionLabel>Testimonials</SectionLabel>
            <Reveal tilt>
              <h2 className="display mt-6 text-[clamp(2rem,4.6vw,4.25rem)] text-bone">
                What our <span className="text-volt">clients say</span>
              </h2>
            </Reveal>
          </div>
          <p className="border border-line px-4 py-3 text-sm text-bone/80">
            <span className="text-volt">{googleRating.score} ★</span> on Google ·{" "}
            {googleRating.reviews} reviews
          </p>
        </div>

        <div className="mt-14 grid grid-cols-1 items-center gap-8 lg:grid-cols-[auto_1fr_auto]">
          <ArrowButton label="Previous testimonial" onClick={() => go(index - 1)} flip />

          <div className="min-h-[19rem] perspective-[1200px] md:min-h-[17rem]" aria-live="polite">
            {/* mode="wait": the current quote swings out before the next swings in */}
            <AnimatePresence mode="wait" custom={direction} initial={false}>
              <motion.figure
                key={index}
                custom={direction}
                variants={{
                  enter: (d: number) => ({ opacity: 0, x: 60 * d, rotateY: 22 * d }),
                  center: { opacity: 1, x: 0, rotateY: 0 },
                  exit: (d: number) => ({ opacity: 0, x: -60 * d, rotateY: -22 * d }),
                }}
                initial="enter"
                animate="center"
                exit="exit"
                transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
                className="mx-auto max-w-4xl"
              >
                <blockquote className="font-display text-[clamp(1.4rem,2.6vw,2.4rem)] leading-snug font-medium text-bone">
                  <span aria-hidden className="mr-2 text-volt">
                    “
                  </span>
                  {item.quote}
                </blockquote>
                <figcaption className="mt-8 flex items-center gap-4">
                  <span className="h-px w-10 bg-volt" />
                  <span>
                    <span className="block font-semibold text-bone">{item.name}</span>
                    <span className="block text-sm text-ash">{item.role}</span>
                  </span>
                </figcaption>
              </motion.figure>
            </AnimatePresence>
          </div>

          <ArrowButton label="Next testimonial" onClick={() => go(index + 1)} />
        </div>

        {/* pill menu: jump straight to a testimonial */}
        <div className="mt-10 flex justify-center">
          <div className="flex gap-1 rounded-full border border-line bg-void p-1.5">
            {testimonials.map((_, i) => (
              <button
                key={i}
                type="button"
                aria-label={`Show testimonial ${i + 1}`}
                aria-current={i === index}
                onClick={() => go(i)}
                className="hud relative grid h-11 min-w-14 place-items-center rounded-full pl-[0.28em]"
              >
                {i === index && (
                  <motion.span
                    layoutId="testimonial-pill"
                    className="absolute inset-0 rounded-full bg-volt"
                    transition={{ type: "spring", stiffness: 400, damping: 34 }}
                  />
                )}
                <span className={`relative ${i === index ? "text-void" : "text-ash"}`}>{num(i)}</span>
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function ArrowButton({
  label,
  onClick,
  flip = false,
}: {
  label: string;
  onClick: () => void;
  flip?: boolean;
}) {
  return (
    <button
      type="button"
      aria-label={label}
      onClick={onClick}
      className={`hidden h-14 w-14 place-items-center rounded-full border border-bone/25 font-display text-xl text-bone transition-colors hover:border-volt hover:bg-volt hover:text-void lg:grid ${flip ? "rotate-180" : ""}`}
    >
      →
    </button>
  );
}
