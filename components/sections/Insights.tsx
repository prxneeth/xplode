import { insights } from "@/lib/site";
import { Reveal, SectionLabel } from "../ui/Reveal";

export function Insights() {
  return (
    <section
      id="insights"
      className="mx-auto w-full max-w-[1600px] px-6 py-24 md:px-12 md:py-36 lg:px-[6vw]"
    >
      <SectionLabel>Insights</SectionLabel>
      <Reveal tilt>
        <h2 className="display mt-6 text-[clamp(2rem,4.6vw,4.25rem)] text-bone">
          Latest from <span className="text-volt">the blog</span>
        </h2>
      </Reveal>

      <ol className="mt-14 grid grid-cols-1 gap-6 md:grid-cols-3">
        {insights.map((post, i) => (
          <li key={post.title}>
            <Reveal
              delay={0.08 * i}
              className="group flex h-full min-h-64 flex-col justify-between border border-line bg-panel p-7 transition-colors duration-300 hover:border-volt/60"
            >
              <div className="hud flex justify-between text-ash">
                <span className="text-volt">{post.category}</span>
                <span>Coming soon</span>
              </div>
              <h3 className="mt-12 font-display text-2xl leading-tight font-semibold text-bone transition-colors group-hover:text-volt">
                {post.title}
              </h3>
            </Reveal>
          </li>
        ))}
      </ol>
    </section>
  );
}
