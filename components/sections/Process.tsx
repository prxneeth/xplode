"use client";

import { motion, useScroll, useTransform, type MotionValue } from "framer-motion";
import { useRef } from "react";
import { process } from "@/lib/site";
import { Reveal, SectionLabel } from "../ui/Reveal";

export function Process() {
  const ref = useRef<HTMLOListElement>(null);
  // Same idea as the side meter: the line fills as you move through the steps.
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 70%", "end 55%"] });

  return (
    <section id="process" className="border-t border-line bg-carbon">
      <div className="mx-auto grid w-full grid-cols-1 max-w-[1600px] gap-14 px-6 py-24 md:px-12 md:py-36 lg:grid-cols-12 lg:px-[6vw]">
        <div className="lg:col-span-5">
          <div className="lg:sticky lg:top-32">
            <SectionLabel>Our process</SectionLabel>
            <Reveal tilt>
              <h2 className="display mt-6 text-[clamp(2rem,4.6vw,4.25rem)] text-bone">
                How we <span className="text-volt">work</span>
              </h2>
            </Reveal>
            <Reveal delay={0.1}>
              <p className="mt-6 max-w-sm text-bone/70">
                Five steps, clear timelines and one team from the first call to the monthly report.
              </p>
            </Reveal>
          </div>
        </div>

        <ol ref={ref} className="relative lg:col-span-7">
          <span aria-hidden className="absolute top-0 bottom-0 left-[15px] w-px bg-line" />
          <motion.span
            aria-hidden
            style={{ scaleY: scrollYProgress }}
            className="absolute top-0 bottom-0 left-[14px] w-[3px] origin-top bg-linear-to-b from-plasma to-volt shadow-[0_0_14px_var(--color-volt)]"
          />
          {process.map((step, i) => (
            <Step key={step.title} index={i} progress={scrollYProgress} {...step} />
          ))}
        </ol>
      </div>
    </section>
  );
}

function Step({
  index,
  title,
  text,
  progress,
}: {
  index: number;
  title: string;
  text: string;
  progress: MotionValue<number>;
}) {
  const at = index / process.length;
  const lit = useTransform(progress, [at, at + 0.06], [0, 1]);
  const dim = useTransform(lit, [0, 1], [0.35, 1]);
  const background = useTransform(lit, [0, 1], ["#11170d", "#cdf80a"]);
  const color = useTransform(lit, [0, 1], ["#98a191", "#040603"]);

  return (
    <li className="relative flex gap-7 pb-14 last:pb-0 md:gap-10 md:pb-20">
      <motion.span
        style={{ background, color }}
        className="hud relative z-10 grid h-8 w-8 shrink-0 place-items-center border border-moss pl-[0.28em]"
      >
        {String(index + 1).padStart(2, "0")}
      </motion.span>
      <motion.div style={{ opacity: dim }} className="-mt-2">
        <h3 className="display text-4xl text-bone md:text-6xl">{title}</h3>
        <p className="mt-3 text-lg text-bone/75">{text}</p>
      </motion.div>
    </li>
  );
}
