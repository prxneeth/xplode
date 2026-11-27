"use client";

import { AnimatePresence, motion, useMotionValueEvent, useScroll } from "framer-motion";
import { useEffect, useState } from "react";
import { nav, site } from "@/lib/site";
import { useSmoothScroll } from "./SmoothScroll";
import { Logo } from "./ui/Logo";

const EASE = [0.76, 0, 0.24, 1] as const;

export function Navbar() {
  const { scrollY } = useScroll();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const { lock, unlock, scrollTo } = useSmoothScroll();

  useMotionValueEvent(scrollY, "change", (y) => setScrolled(y > 24));

  useEffect(() => {
    if (!open) return;
    lock();
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => {
      unlock();
      window.removeEventListener("keydown", onKey);
    };
  }, [open, lock, unlock]);

  // Menu links close the overlay first, then glide to the section.
  const go = (e: React.MouseEvent, href: string) => {
    e.preventDefault();
    setOpen(false);
    setTimeout(() => scrollTo(href), 60);
  };

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 border-b transition-[background-color,border-color,backdrop-filter] duration-500 ${
          scrolled && !open
            ? "border-bone/10 bg-void/65 backdrop-blur-xl"
            : "border-transparent bg-transparent"
        }`}
      >
        <div
          className={`mx-auto flex w-full max-w-[1600px] items-center justify-between px-6 transition-[height] duration-500 md:px-10 lg:px-[4vw] ${
            scrolled ? "h-16" : "h-20"
          }`}
        >
          <a href="#top" aria-label={`${site.name} home`} className="relative z-10">
            <Logo />
          </a>

          <nav aria-label="Primary" className="hidden items-center gap-8 lg:flex">
            {nav.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="hud group relative py-2 text-bone/75 transition-colors hover:text-volt"
              >
                {item.label}
                <span className="absolute inset-x-0 bottom-0 h-px origin-left scale-x-0 bg-volt transition-transform duration-300 group-hover:scale-x-100" />
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-3">
            <a href="#contact" className="btn btn-volt hidden min-h-11! px-5! sm:inline-flex">
              Let&apos;s Talk
            </a>
            <button
              type="button"
              aria-expanded={open}
              aria-controls="mobile-menu"
              aria-label={open ? "Close menu" : "Open menu"}
              onClick={() => setOpen((v) => !v)}
              className="relative z-10 grid h-11 w-11 place-items-center lg:hidden"
            >
              <span className="relative block h-3.5 w-6">
                <span
                  className={`absolute left-0 h-px w-full bg-bone transition-transform duration-300 ${open ? "top-1/2 rotate-45" : "top-0"}`}
                />
                <span
                  className={`absolute left-0 h-px w-full bg-bone transition-transform duration-300 ${open ? "top-1/2 -rotate-45" : "bottom-0"}`}
                />
              </span>
            </button>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-menu"
            role="dialog"
            aria-modal="true"
            aria-label="Menu"
            initial={{ clipPath: "inset(0 0 100% 0)" }}
            animate={{ clipPath: "inset(0 0 0% 0)" }}
            exit={{ clipPath: "inset(0 0 100% 0)" }}
            transition={{ duration: 0.6, ease: EASE }}
            className="fixed inset-0 z-45 flex flex-col bg-void px-6 pt-28 pb-8 lg:hidden"
          >
            <nav aria-label="Mobile" className="flex flex-1 flex-col justify-center">
              {nav.map((item, i) => (
                <motion.a
                  key={item.href}
                  href={item.href}
                  onClick={(e) => go(e, item.href)}
                  initial={{ opacity: 0, y: 28 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.18 + i * 0.05, duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                  className="display flex items-baseline gap-4 border-b border-line py-4 text-4xl text-bone active:text-volt"
                >
                  <span className="hud text-volt">{String(i + 1).padStart(2, "0")}</span>
                  {item.label}
                </motion.a>
              ))}
            </nav>
            <div className="mt-8 flex flex-col gap-4">
              <a href={`mailto:${site.email}`} className="text-sm text-ash">
                {site.email}
              </a>
              <a href="#contact" onClick={(e) => go(e, "#contact")} className="btn btn-volt w-full">
                Let&apos;s Talk
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
