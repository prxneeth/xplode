"use client";

import {
  motion,
  useMotionValue,
  useScroll,
  useTransform,
  type MotionValue,
} from "framer-motion";
import { useEffect, useRef, useState } from "react";
import { SEQUENCE, hero, heroBeats } from "@/lib/site";
import { Preloader } from "./Preloader";

const BG = "#040603";
const BG_CLEAR = "rgba(4, 6, 3, 0)";
const { frameCount: COUNT } = SEQUENCE;

const frameSrc = (index: number) => `${SEQUENCE.path}/${index + 1}.${SEQUENCE.ext}`;

/** Keep in sync with the `wide:` variant in globals.css. */
const isWide = (w: number, h: number) => w >= 1024 && w / h >= 1.15;

/**
 * Coarse-to-fine load order (every 16th frame, then 8th, 4th …) so the whole
 * timeline is scrubbable almost immediately and sharpens as the rest arrive.
 * `step` 2 skips the odd frames entirely (phones, data saver).
 */
function loadOrder(step: number) {
  const seen = new Set<number>();
  const order: number[] = [];
  for (const stride of [16, 8, 4, 2, 1]) {
    if (stride < step) break;
    for (let i = 0; i < COUNT; i += stride) {
      if (!seen.has(i)) {
        seen.add(i);
        order.push(i);
      }
    }
  }
  return order;
}

type Size = { w: number; h: number; dpr: number };

function paint(ctx: CanvasRenderingContext2D, img: HTMLImageElement, { w, h, dpr }: Size) {
  const iw = img.naturalWidth;
  const ih = img.naturalHeight;

  let scale: number;
  let dx: number;
  let dy: number;

  if (isWide(w, h)) {
    // Desktop: fill the screen and push the subject right, leaving the left
    // for copy (the composition of the brand artwork).
    scale = Math.max(w / iw, h / ih);
    dx = (w - iw * scale) / 2 + w * 0.17;
    dy = (h - ih * scale) / 2;
  } else {
    // Phones / portrait: keep the X whole and centred, sitting above the copy.
    scale = Math.max(w / 700, (h * 0.5) / ih);
    const dh = ih * scale;
    dx = (w - iw * scale) / 2;
    dy = dh >= h ? (h - dh) / 2 : h * 0.33 - dh / 2;
  }

  const dw = iw * scale;
  const dh = ih * scale;

  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  ctx.fillStyle = BG;
  ctx.fillRect(0, 0, w, h);
  ctx.imageSmoothingQuality = "high";
  ctx.drawImage(img, dx, dy, dw, dh);

  // Feather any image edge that lands inside the viewport into the page colour.
  const feather = (x0: number, y0: number, x1: number, y1: number) => {
    const g = ctx.createLinearGradient(x0, y0, x1, y1);
    g.addColorStop(0, BG);
    g.addColorStop(0.45, "rgba(4, 6, 3, 0.62)");
    g.addColorStop(1, BG_CLEAR);
    ctx.fillStyle = g;
    ctx.fillRect(
      Math.min(x0, x1) - 1,
      Math.min(y0, y1) - 1,
      (Math.abs(x1 - x0) || w) + 2,
      (Math.abs(y1 - y0) || h) + 2,
    );
  };
  const fx = dw * 0.24;
  const fy = dh * 0.3;
  if (dx > 0) feather(dx, 0, dx + fx, 0);
  if (dx + dw < w) feather(dx + dw, 0, dx + dw - fx, 0);
  if (dy > 0) feather(0, dy, 0, dy + fy);
  if (dy + dh < h) feather(0, dy + dh, 0, dy + dh - fy);
}

export function HeroSequence() {
  const wrapRef = useRef<HTMLElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const counterRef = useRef<HTMLSpanElement>(null);
  const [ready, setReady] = useState(false);
  const loadProgress = useMotionValue(0);

  const { scrollYProgress } = useScroll({
    target: wrapRef,
    offset: ["start start", "end end"],
  });

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d", { alpha: false });
    if (!canvas || !ctx) return;

    const frames = new Array<HTMLImageElement | undefined>(COUNT);
    const size: Size = { w: 0, h: 0, dpr: 1 };
    let cancelled = false;
    let raf = 0;
    let drawn = -1;
    let dirty = true;

    // Closest frame to `target` that has finished loading.
    const nearest = (target: number) => {
      for (let d = 0; d < COUNT; d++) {
        if (frames[target - d]) return target - d;
        if (frames[target + d]) return target + d;
      }
      return -1;
    };

    const render = () => {
      raf = 0;
      const progress = Math.min(1, Math.max(0, scrollYProgress.get()));
      const target = Math.round(progress * (COUNT - 1));
      if (counterRef.current) counterRef.current.textContent = String(target + 1).padStart(3, "0");

      const index = nearest(target);
      if (index < 0 || !size.w || (index === drawn && !dirty)) return;
      paint(ctx, frames[index]!, size);
      drawn = index;
      dirty = false;
    };
    const schedule = () => {
      if (!raf) raf = requestAnimationFrame(render);
    };

    const resize = () => {
      size.w = canvas.clientWidth;
      size.h = canvas.clientHeight;
      size.dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(size.w * size.dpr);
      canvas.height = Math.round(size.h * size.dpr);
      dirty = true;
      schedule();
    };
    const observer = new ResizeObserver(resize);
    observer.observe(canvas);

    const unsubscribe = scrollYProgress.on("change", schedule);

    // ---- load the sequence -------------------------------------------------
    const saveData =
      (navigator as Navigator & { connection?: { saveData?: boolean } }).connection?.saveData ===
      true;
    const lite = saveData || window.matchMedia("(max-width: 767px)").matches;
    const queue = loadOrder(lite ? 2 : 1);
    const firstPass = Math.ceil(COUNT / 8); // every 8th frame: enough to scrub
    const startedAt = performance.now();
    let cursor = 0;
    let done = 0;
    let revealTimer: ReturnType<typeof setTimeout> | undefined;

    const reveal = () => {
      if (revealTimer || cancelled) return;
      // Hold the curtain briefly so it never just flashes on fast connections.
      revealTimer = setTimeout(
        () => !cancelled && setReady(true),
        Math.max(0, 900 - (performance.now() - startedAt)),
      );
    };

    const worker = async () => {
      while (!cancelled && cursor < queue.length) {
        const index = queue[cursor++];
        const img = new Image();
        img.decoding = "async";
        img.src = frameSrc(index);
        try {
          await img.decode();
          frames[index] = img;
        } catch {
          // A missing frame is skipped; `nearest` falls back to its neighbour.
        }
        if (cancelled) return;
        done += 1;
        loadProgress.set(Math.min(1, done / firstPass));
        if (done >= firstPass) reveal();
        schedule();
      }
    };
    for (let i = 0; i < 6; i++) void worker();

    // Never trap someone behind the loader on a bad connection.
    const failSafe = setTimeout(() => !cancelled && setReady(true), 7000);

    return () => {
      cancelled = true;
      cancelAnimationFrame(raf);
      clearTimeout(revealTimer);
      clearTimeout(failSafe);
      observer.disconnect();
      unsubscribe();
    };
  }, [scrollYProgress, loadProgress]);

  const veil = useTransform(scrollYProgress, [0.92, 1], [0, 0.8]);
  const hintOpacity = useTransform(scrollYProgress, [0, 0.06], [1, 0]);

  return (
    <section ref={wrapRef} id="top" aria-label="Introduction" className="relative h-[500svh]">
      <Preloader progress={loadProgress} done={ready} />

      <div className="sticky top-0 h-svh overflow-hidden bg-void">
        <canvas ref={canvasRef} aria-hidden className="absolute inset-0 h-full w-full" />

        {/* legibility scrims */}
        <div
          aria-hidden
          className="pointer-events-none absolute inset-x-0 top-0 h-36 bg-linear-to-b from-void/85 to-transparent"
        />
        <div
          aria-hidden
          className="pointer-events-none absolute inset-x-0 bottom-0 h-[62%] bg-linear-to-t from-void from-25% via-void/75 to-transparent wide:hidden"
        />
        <div
          aria-hidden
          className="pointer-events-none absolute inset-y-0 left-0 hidden w-[58%] bg-linear-to-r from-void from-20% via-void/70 to-transparent wide:block"
        />
        <div
          aria-hidden
          className="pointer-events-none absolute inset-x-0 bottom-0 hidden h-40 bg-linear-to-t from-void to-transparent wide:block"
        />

        {/* vertical brand strip, as in the artwork */}
        <div
          aria-hidden
          className="hud absolute top-1/2 left-[1.6vw] hidden origin-center -translate-x-1/2 -translate-y-1/2 -rotate-90 items-center gap-4 whitespace-nowrap text-bone/45 wide:flex"
        >
          <span>Xplode Creative Labs</span>
          <span className="h-px w-10 bg-bone/30" />
          <span className="text-volt">
            Seq <span ref={counterRef}>001</span> / {COUNT}
          </span>
        </div>

        {/* copy that rides along with the sequence */}
        <div className="absolute inset-x-0 bottom-0 grid items-end px-6 pb-22 md:px-12 md:pb-28 wide:inset-y-0 wide:right-auto wide:left-[6vw] wide:w-[min(42vw,640px)] wide:items-center wide:px-0 wide:pb-0">
          <Beat progress={scrollYProgress} at={[0.11, 0.17]}>
            <motion.div
              initial="hidden"
              animate={ready ? "show" : "hidden"}
              variants={{ show: { transition: { staggerChildren: 0.09, delayChildren: 0.35 } } }}
            >
              <Rise>
                <p className="hud text-volt">{hero.eyebrow}</p>
              </Rise>
              <Rise>
                <h1 className="display mt-5 text-[clamp(2.25rem,5.4vw,5rem)] text-bone">
                  We build brands people <span className="text-volt">remember.</span>
                </h1>
              </Rise>
              <Rise>
                <p className="mt-5 hidden max-w-[34rem] text-lg text-bone/75 md:block short:hidden">
                  {hero.subline}
                </p>
              </Rise>
              <Rise>
                <div className="mt-7 flex gap-3">
                  <a href="#contact" className="btn btn-volt max-sm:flex-1 max-sm:px-2!">
                    Start a Project
                  </a>
                  <a href="#work" className="btn btn-ghost max-sm:flex-1 max-sm:px-2!">
                    See Our Work
                  </a>
                </div>
              </Rise>
              <Rise>
                <p className="mt-6 text-sm text-ash">{hero.trust}</p>
              </Rise>
            </motion.div>
          </Beat>

          {heroBeats.map((beat) => (
            <Beat key={beat.label} progress={scrollYProgress} at={beat.at}>
              <p className="hud text-volt">{beat.label}</p>
              <h2 className="display mt-5 text-[clamp(2rem,4.6vw,4.25rem)] text-bone">
                {beat.lines.map((line, i) => (
                  <span key={line} className={`block ${i === beat.accent ? "text-volt" : ""}`}>
                    {line}
                  </span>
                ))}
              </h2>
              <p className="mt-5 max-w-[30rem] text-base text-bone/75 md:text-lg">{beat.body}</p>
            </Beat>
          ))}
        </div>

        {/* scroll cue */}
        <motion.div
          aria-hidden
          style={{ opacity: hintOpacity }}
          className="hud absolute bottom-8 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-3 text-bone/60 wide:flex"
        >
          Scroll
          <span className="block h-12 w-px animate-scroll-hint bg-volt" />
        </motion.div>

        {/* hand-off into the page */}
        <motion.div
          aria-hidden
          style={{ opacity: veil }}
          className="pointer-events-none absolute inset-0 bg-void"
        />
      </div>
    </section>
  );
}

/**
 * One block of copy, faded and tipped in/out in 3D by scroll progress.
 * `at` is [in-start, in-end, out-start, out-end]; with only two stops the
 * block starts visible and just exits (the opening headline).
 */
function Beat({
  progress,
  at,
  children,
}: {
  progress: MotionValue<number>;
  at: readonly number[];
  children: React.ReactNode;
}) {
  const stops = <T,>(enter: T, rest: T, exit: T) =>
    at.length === 2 ? [rest, exit] : [enter, rest, rest, exit];
  const range = [...at];
  const opacity = useTransform(progress, range, stops(0, 1, 0));
  const y = useTransform(progress, range, stops(56, 0, -56));
  const rotateX = useTransform(progress, range, stops(-22, 0, 18));
  const visibility = useTransform(opacity, (v) => (v < 0.01 ? "hidden" : "visible"));
  const pointerEvents = useTransform(opacity, (v) => (v > 0.6 ? "auto" : "none"));

  return (
    <motion.div
      style={{ opacity, y, rotateX, visibility, pointerEvents, transformPerspective: 1000 }}
      className="col-start-1 row-start-1 origin-left"
    >
      {children}
    </motion.div>
  );
}

function Rise({ children }: { children: React.ReactNode }) {
  return (
    <motion.div
      variants={{
        hidden: { opacity: 0, y: 28 },
        show: { opacity: 1, y: 0, transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] } },
      }}
    >
      {children}
    </motion.div>
  );
}
