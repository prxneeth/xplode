import { reasons } from "@/lib/site";
import { Reveal, SectionLabel } from "../ui/Reveal";

export function Why() {
  return (
    <section
      id="why"
      className="mx-auto w-full max-w-[1600px] px-6 py-24 md:px-12 md:py-36 lg:px-[6vw]"
    >
      <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <div className="lg:sticky lg:top-32">
            <SectionLabel>Why Xplode</SectionLabel>
            <Reveal tilt>
              <h2 className="display mt-6 text-[clamp(2rem,4.6vw,4.25rem)] text-bone">
                Why brands choose <span className="text-volt">Xplode</span>
              </h2>
            </Reveal>
          </div>
        </div>

        <ol className="lg:col-span-7">
          {reasons.map((reason, i) => (
            <li key={reason.title}>
              <Reveal
                delay={0.04 * i}
                className="grid grid-cols-[auto_1fr] gap-x-6 border-t border-line py-9 md:gap-x-10 md:py-11"
              >
                <span className="display text-5xl text-transparent [-webkit-text-stroke:1px_var(--color-moss)] md:text-7xl">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <div>
                  <h3 className="font-display text-2xl font-semibold text-bone md:text-3xl">
                    {reason.title}
                  </h3>
                  <p className="mt-3 max-w-xl text-lg text-bone/70">{reason.text}</p>
                </div>
              </Reveal>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
