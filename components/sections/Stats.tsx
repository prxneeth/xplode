"use client";

import { animate, useInView } from "framer-motion";
import { useEffect, useRef } from "react";
import { stats } from "@/lib/site";

export function Stats() {
  if (!stats.length) return null;
  return (
    <section aria-label="Xplode in numbers" className="border-y border-line bg-void">
      <dl className="mx-auto grid w-full max-w-[1600px] grid-cols-2 px-6 md:px-12 lg:grid-cols-4 lg:px-[6vw]">
        {stats.map((stat, i) => (
          <div
            key={stat.label}
            className={`flex flex-col-reverse gap-3 border-line py-12 md:py-20 ${
              i % 2 ? "pl-6 md:pl-10" : "border-r pr-6"
            } ${i < 2 ? "border-b lg:border-b-0" : ""} lg:border-r lg:px-10 lg:first:pl-0 lg:last:border-r-0`}
          >
            <dt className="max-w-[12rem] text-sm text-ash md:text-base">{stat.label}</dt>
            <dd className="display text-[clamp(3rem,7.5vw,7rem)] text-volt">
              <CountUp to={stat.value} />
              {stat.suffix}
            </dd>
          </div>
        ))}
      </dl>
    </section>
  );
}

function CountUp({ to }: { to: number }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "0px 0px -15% 0px" });

  useEffect(() => {
    if (!inView) return;
    const controls = animate(0, to, {
      duration: 1.6,
      ease: [0.16, 1, 0.3, 1],
      onUpdate: (v) => {
        if (ref.current) ref.current.textContent = String(Math.round(v));
      },
    });
    return () => controls.stop();
  }, [inView, to]);

  // Server-renders the final figure so it is correct without JavaScript.
  return (
    <span ref={ref} className="tabular-nums">
      {to}
    </span>
  );
}
