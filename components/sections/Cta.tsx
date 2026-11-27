import { site } from "@/lib/site";
import { Reveal } from "../ui/Reveal";

export function Cta() {
  return (
    <section id="contact" className="bg-volt text-void">
      <div className="mx-auto w-full max-w-[1600px] px-6 py-24 md:px-12 md:py-32 lg:px-[6vw]">
        <Reveal tilt>
          <h2 className="display text-[clamp(2.5rem,8vw,8rem)]">
            Got a brand to build?
            <br />
            Let&apos;s make some noise.
          </h2>
        </Reveal>

        <Reveal delay={0.1} className="mt-12 flex flex-wrap items-center gap-4">
          <a
            href={`mailto:${site.email}?subject=${encodeURIComponent("Free consultation")}`}
            className="btn btn-ink"
          >
            Book a Free Consultation
          </a>
          {site.whatsapp && (
            <a
              href={`https://wa.me/${site.whatsapp}`}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-ink-ghost"
            >
              WhatsApp Us
            </a>
          )}
        </Reveal>

        <dl className="mt-16 grid grid-cols-1 gap-8 border-t border-void/25 pt-8 text-sm sm:grid-cols-3">
          <div>
            <dt className="hud opacity-60">Email</dt>
            <dd className="mt-2 text-base font-semibold">
              <a href={`mailto:${site.email}`} className="underline-offset-4 hover:underline">
                {site.email}
              </a>
            </dd>
          </div>
          <div>
            <dt className="hud opacity-60">Studio</dt>
            <dd className="mt-2 text-base font-semibold">{site.address}</dd>
          </div>
          <div>
            <dt className="hud opacity-60">Hours</dt>
            <dd className="mt-2 text-base font-semibold">{site.hours}</dd>
          </div>
        </dl>
      </div>
    </section>
  );
}
