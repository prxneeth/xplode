"use client";

import { motion, useScroll, useTransform, type MotionValue } from "framer-motion";
import { useRef } from "react";
import { intro } from "@/lib/site";
import { Reveal, SectionLabel } from "../ui/Reveal";

const words = intro.heading.split(" ");

export function Intro() {
  const ref = useRef<HTMLHeadingElement>(null);
  // The statement lights up word by word as it travels up the screen.
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 88%", "end 45%"] });

  return (
    <section id="about" className="mx-auto w-full max-w-[1600px] px-6 pt-28 pb-10 md:px-12 md:pt-40 md:pb-16 lg:px-[6vw]">
      <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
        <div className="lg:col-span-3">
          <SectionLabel>{intro.label}</SectionLabel>
        </div>
        <div className="lg:col-span-9">
          <h2
            ref={ref}
            className="font-display text-[clamp(1.9rem,4.5vw,4.25rem)] leading-[1.08] font-semibold tracking-tight text-bone"
          >
            {words.map((word, i) => (
              <Word
                key={i}
                progress={scrollYProgress}
                range={[i / words.length, (i + 1) / words.length]}
              >
                {word}
              </Word>
            ))}
          </h2>

          <Reveal className="mt-14 max-w-xl lg:ml-auto">
            <p className="text-lg text-bone/75">{intro.copy}</p>
            <a
              href="#why"
              className="hud group mt-8 inline-flex min-h-11 items-center gap-3 text-volt"
            >
              Why brands choose us
              <span className="transition-transform duration-300 group-hover:translate-x-1.5">→</span>
            </a>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

function Word({
  progress,
  range,
  children,
}: {
  progress: MotionValue<number>;
  range: [number, number];
  children: string;
}) {
  const opacity = useTransform(progress, range, [0.14, 1]);
  return (
    <motion.span style={{ opacity }} className="mr-[0.26em] inline-block">
      {children}
    </motion.span>
  );
}
