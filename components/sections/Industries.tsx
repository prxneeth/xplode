import { industries } from "@/lib/site";
import { Reveal, SectionLabel } from "../ui/Reveal";

export function Industries() {
  return (
    <section
      id="industries"
      className="mx-auto w-full max-w-[1600px] px-6 py-24 md:px-12 md:py-36 lg:px-[6vw]"
    >
      <SectionLabel>Sectors</SectionLabel>
      <Reveal tilt>
        <h2 className="display mt-6 text-[clamp(2rem,4.6vw,4.25rem)] text-bone">
          Industries we <span className="text-volt">know well</span>
        </h2>
      </Reveal>
      <Reveal delay={0.1}>
        <ul className="mt-14 flex flex-wrap gap-x-5 gap-y-3 md:gap-x-7 md:gap-y-4">
          {industries.map((industry, i) => (
            <li key={industry} className="flex items-center gap-5 md:gap-7">
              <span className="font-display text-[clamp(1.35rem,2.9vw,2.75rem)] leading-tight font-semibold text-bone/45 transition-colors duration-300 hover:text-volt">
                {industry}
              </span>
              {i < industries.length - 1 && (
                <span aria-hidden className="font-display text-2xl text-moss md:text-4xl">
                  /
                </span>
              )}
            </li>
          ))}
        </ul>
      </Reveal>
    </section>
  );
}
