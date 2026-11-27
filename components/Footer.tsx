import { nav, services, site } from "@/lib/site";
import { Logo } from "./ui/Logo";

export function Footer() {
  return (
    <footer className="bg-void pb-24 md:pb-0">
      <div className="mx-auto w-full max-w-[1600px] px-6 pt-20 md:px-12 lg:px-[6vw]">
        <div className="grid grid-cols-1 gap-12 md:grid-cols-2 lg:grid-cols-[1.4fr_1.2fr_0.8fr_1fr]">
          <div>
            <Logo />
            <p className="mt-6 max-w-xs text-bone/65">
              A branding, design and digital marketing agency in Hyderabad, building brands people
              remember.
            </p>
          </div>

          <nav aria-label="Services">
            <h2 className="hud text-ash">Services</h2>
            <ul className="mt-5 space-y-1">
              {services.map((service) => (
                <li key={service.slug}>
                  <a
                    href="#services"
                    className="inline-flex min-h-9 items-center text-bone/75 transition-colors hover:text-volt"
                  >
                    {service.title}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <nav aria-label="Company">
            <h2 className="hud text-ash">Company</h2>
            <ul className="mt-5 space-y-1">
              {[...nav.filter((item) => item.href !== "#services"), { label: "Industries", href: "#industries" }].map(
                (item) => (
                  <li key={item.href}>
                    <a
                      href={item.href}
                      className="inline-flex min-h-9 items-center text-bone/75 transition-colors hover:text-volt"
                    >
                      {item.label}
                    </a>
                  </li>
                ),
              )}
            </ul>
          </nav>

          <div>
            <h2 className="hud text-ash">Get in touch</h2>
            <address className="mt-5 space-y-3 text-bone/75 not-italic">
              <p>{site.address}</p>
              {site.phone && (
                <p>
                  <a href={`tel:${site.phone.replace(/\s/g, "")}`} className="hover:text-volt">
                    {site.phone}
                  </a>
                </p>
              )}
              <p>
                <a href={`mailto:${site.email}`} className="hover:text-volt">
                  {site.email}
                </a>
              </p>
              <p>{site.hours}</p>
            </address>
          </div>
        </div>

        <p className="mt-14 text-sm text-ash">Working with brands across {site.areas.join(" · ")}</p>

        <a
          href="#contact"
          className="display group mt-14 block border-t border-line pt-10 text-[clamp(2.75rem,11.5vw,12rem)] leading-[0.9] text-bone transition-colors duration-500 hover:text-volt"
        >
          Let&apos;s make some noise<span className="text-volt group-hover:text-bone">.</span>
        </a>

        <div className="mt-10 flex flex-wrap justify-between gap-4 border-t border-line py-7 text-sm text-ash">
          <p>
            © {site.year} {site.name}. All rights reserved.
          </p>
          <p>Privacy Policy · Terms of Use · Cookie Policy</p>
        </div>
      </div>
    </footer>
  );
}
