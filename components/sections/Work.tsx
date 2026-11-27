import Image from "next/image";
import { SEQUENCE, work } from "@/lib/site";
import { Reveal, SectionLabel } from "../ui/Reveal";
import { TiltCard } from "../ui/TiltCard";

// Asymmetric grid: big / small, then small / big, with the right column dropped.
const layout = [
  { cell: "lg:col-span-7", ratio: "aspect-[4/3]" },
  { cell: "lg:col-span-5 lg:mt-40", ratio: "aspect-[4/5]" },
  { cell: "lg:col-span-5 lg:-mt-16", ratio: "aspect-[4/5]" },
  { cell: "lg:col-span-7 lg:mt-24", ratio: "aspect-[4/3]" },
];

export function Work() {
  return (
    <section id="work" className="border-t border-line bg-carbon">
      <div className="mx-auto w-full max-w-[1600px] px-6 py-24 md:px-12 md:py-36 lg:px-[6vw]">
        <div className="flex flex-wrap items-end justify-between gap-8">
          <div>
            <SectionLabel>Selected work</SectionLabel>
            <Reveal tilt>
              <h2 className="display mt-6 max-w-3xl text-[clamp(2rem,4.6vw,4.25rem)] text-bone">
                Work that speaks <span className="text-volt">for itself.</span>
              </h2>
            </Reveal>
          </div>
          <a href="#contact" className="btn btn-ghost">
            Start yours
          </a>
        </div>

        <div className="mt-16 grid grid-cols-1 gap-x-8 gap-y-14 lg:grid-cols-12">
          {work.map((project, i) => (
            <Reveal key={i} tilt className={layout[i % layout.length].cell}>
              <TiltCard className="group">
                <div
                  className={`relative overflow-hidden border border-line bg-panel ${layout[i % layout.length].ratio}`}
                >
                  {/* PLACEHOLDER visual: a frame from the hero sequence. */}
                  <Image
                    src={`${SEQUENCE.path}/${project.frame}.${SEQUENCE.ext}`}
                    alt=""
                    fill
                    sizes="(min-width: 1024px) 55vw, 100vw"
                    className="scale-[1.35] object-cover opacity-80 transition duration-700 ease-out-expo group-hover:scale-[1.5] group-hover:opacity-100"
                  />
                  <div className="absolute inset-0 bg-linear-to-t from-void via-void/20 to-transparent" />
                  <span className="hud absolute top-5 left-5 text-bone/70">
                    {String(i + 1).padStart(2, "0")} / Case study
                  </span>
                  <span className="hud absolute top-5 right-5 border border-bone/30 px-2 py-1 text-bone/60">
                    Placeholder
                  </span>
                </div>
                <div className="mt-6 flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between sm:gap-6">
                  <div>
                    <h3 className="display text-2xl text-bone md:text-3xl">{project.client}</h3>
                    <p className="hud mt-3 text-ash">{project.tags.join(" · ")}</p>
                  </div>
                  <p className="text-volt sm:max-w-[16rem] sm:text-right">{project.result}</p>
                </div>
              </TiltCard>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
