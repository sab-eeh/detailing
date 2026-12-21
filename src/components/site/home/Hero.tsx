import { Link } from "@tanstack/react-router";
import {
  AnimatePresence,
  motion,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
  type MotionValue,
} from "motion/react";
import { ArrowRight, Play } from "lucide-react";
import { useEffect, useRef, useState, type ReactNode } from "react";
import { BRAND } from "@/lib/brand";
import { ease } from "../anim";
import { GoogleG, REVIEWS, Stars } from "./Reviews";

const SERVICES = ["Ceramic coating", "Paint correction", "Interior reset", "Hand wash"];

// Static film grain; adds texture without animating anything.
const GRAIN =
  "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='160' height='160'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='.9' numOctaves='2' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E\")";

// Entrance runs in CSS (animate-rise) so copy shows on first paint, not after hydration.
const at = (delay: number) => ({ animationDelay: `${delay}s` });

/** Cycles through items every `ms`; holds still under reduced motion. */
function useCycle(n: number, ms: number) {
  const [i, setI] = useState(0);
  const reduce = useReducedMotion();
  useEffect(() => {
    if (reduce) return;
    const t = setInterval(() => setI((x) => (x + 1) % n), ms);
    return () => clearInterval(t);
  }, [n, ms, reduce]);
  return i;
}

/** Letters rise and sharpen one by one; CSS so it plays on first paint. */
function Letters({ text, delay }: { text: string; delay: number }) {
  return (
    <span aria-hidden className="block [perspective:900px]">
      {[...text].map((c, i) => (
        <span
          key={i}
          className="inline-block animate-letter-in"
          style={{ animationDelay: `${delay + i * 0.045}s` }}
        >
          {c}
        </span>
      ))}
    </span>
  );
}

/** Pulls gently toward the cursor, springs back on leave. */
function Magnetic({ children }: { children: ReactNode }) {
  const x = useSpring(0, { stiffness: 220, damping: 18 });
  const y = useSpring(0, { stiffness: 220, damping: 18 });
  return (
    <motion.div
      style={{ x, y }}
      onPointerMove={(e) => {
        if (e.pointerType !== "mouse") return;
        const r = e.currentTarget.getBoundingClientRect();
        x.set((e.clientX - r.left - r.width / 2) * 0.25);
        y.set((e.clientY - r.top - r.height / 2) * 0.35);
      }}
      onPointerLeave={() => {
        x.set(0);
        y.set(0);
      }}
    >
      {children}
    </motion.div>
  );
}

/** Cursor position as springy -1..1 values; stays at 0 on touch and reduced motion. */
function usePointer(enabled: boolean): [MotionValue<number>, MotionValue<number>] {
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const sx = useSpring(mx, { stiffness: 60, damping: 20 });
  const sy = useSpring(my, { stiffness: 60, damping: 20 });
  useEffect(() => {
    if (!enabled || !window.matchMedia("(pointer: fine)").matches) return;
    const on = (e: PointerEvent) => {
      mx.set((e.clientX / window.innerWidth) * 2 - 1);
      my.set((e.clientY / window.innerHeight) * 2 - 1);
    };
    window.addEventListener("pointermove", on);
    return () => window.removeEventListener("pointermove", on);
  }, [enabled, mx, my]);
  return [sx, sy];
}

export function Hero() {
  const ref = useRef<HTMLElement>(null);
  const video = useRef<HTMLVideoElement>(null);
  const reduce = useReducedMotion();
  const word = useCycle(SERVICES.length, 2400);
  const quote = useCycle(REVIEWS.length, 5200);
  const r = REVIEWS[quote]!;

  useEffect(() => {
    // Reduced motion: hold the first frame instead of looping.
    if (reduce) video.current?.pause();
  }, [reduce]);

  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const zoom = useTransform(scrollYProgress, [0, 1], [1, reduce ? 1 : 1.15]);
  const lift = useTransform(scrollYProgress, [0, 1], [0, reduce ? 0 : -120]);
  const fade = useTransform(scrollYProgress, [0, 0.6], [1, 0]);
  const blur = useTransform(
    scrollYProgress,
    [0, 0.6],
    ["blur(0px)", reduce ? "blur(0px)" : "blur(8px)"],
  );
  // Depth: the video drifts against the cursor, the copy drifts with it.
  const [px, py] = usePointer(!reduce);
  const vx = useTransform(px, [-1, 1], [18, -18]);
  const vy = useTransform(py, [-1, 1], [12, -12]);
  const cx = useTransform(px, [-1, 1], [-8, 8]);
  const cy = useTransform(py, [-1, 1], [-5, 5]);

  return (
    <section ref={ref} id="top" aria-labelledby="hero-title" className="relative">
      {/* clip-path (not overflow) clips the fixed video to the hero; works on iOS. */}
      <div className="relative isolate flex min-h-[100svh] flex-col justify-end overflow-hidden bg-black text-white [clip-path:inset(0)] max-sm:min-h-[720px]">
        <motion.div aria-hidden className="fixed inset-0 -z-10" style={{ scale: zoom }}>
          <motion.div className="h-full w-full scale-[1.06]" style={{ x: vx, y: vy }}>
            <div className="h-full w-full animate-lights-on">
              <video
                ref={video}
                className="h-full w-full object-cover object-center [filter:brightness(1.25)_contrast(1.05)]"
                autoPlay
                muted
                loop
                playsInline
                preload="auto"
              >
                <source
                  src="/videos/hero-bentley-540.mp4"
                  type="video/mp4"
                  media="(max-width: 767px)"
                />
                <source src="/videos/hero-bentley-720.mp4" type="video/mp4" />
              </video>
            </div>
          </motion.div>
        </motion.div>

        {/* Grade: header shade, left-weighted vignette for copy, bottom fade into page. */}
        <div className="absolute inset-0 -z-10 bg-gradient-to-b from-black/45 via-transparent to-[#07080a]" />
        <div className="absolute inset-0 -z-10 bg-gradient-to-r from-black/55 via-black/5 to-transparent" />
        <div
          aria-hidden
          className="absolute inset-0 -z-10 opacity-[0.08] mix-blend-overlay"
          style={{ backgroundImage: GRAIN }}
        />
        {/* Slow-moving studio light: a soft ice-blue glow that drifts across the paint. */}
        <div aria-hidden className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
          <div className="absolute -left-1/4 top-0 h-[80%] w-[70%] animate-light-drift rounded-full bg-[radial-gradient(closest-side,rgb(140_180_255/0.22),transparent)] mix-blend-screen motion-reduce:animate-none" />
        </div>
        {/* Letterbox bars part on load, like a film opening. */}
        <div
          aria-hidden
          className="pointer-events-none absolute inset-x-0 top-0 z-20 h-[14vh] origin-top animate-bar-open bg-black"
        />
        <div
          aria-hidden
          className="pointer-events-none absolute inset-x-0 bottom-0 z-20 h-[14vh] origin-bottom animate-bar-open bg-black"
        />
        {/* Thin ice-blue horizon line, like a reflection on the bonnet. */}
        <div
          aria-hidden
          className="absolute inset-x-0 bottom-0 -z-10 h-px bg-gradient-to-r from-transparent via-[#8cb4ff]/60 to-transparent"
        />

        <motion.div
          style={{ y: lift, opacity: fade, filter: blur }}
          className="mx-auto grid w-full max-w-7xl gap-10 px-5 pb-16 pt-32 sm:px-8 sm:pb-20 lg:grid-cols-[minmax(0,1fr)_auto] lg:items-end"
        >
          <motion.div style={{ x: cx, y: cy }}>
            <p
              style={at(0.9)}
              className="animate-rise inline-flex items-center gap-2.5 rounded-full border border-white/15 bg-white/[0.06] py-1.5 pl-2 pr-4 text-sm text-white/90 backdrop-blur-md"
            >
              <span className="relative grid size-5 place-items-center">
                <span className="absolute inset-0 animate-ping rounded-full bg-[#6fe3ff]/40 motion-reduce:hidden" />
                <span className="size-2 rounded-full bg-[#6fe3ff]" />
              </span>
              Now booking this week · {BRAND.location}
            </p>

            <h1
              id="hero-title"
              aria-label="Showroom Shine."
              className="display mt-7 text-[clamp(2.2rem,8vw,4rem)] lg:text-[clamp(2.6rem,4.2vw,4.75rem)] [text-shadow:0_4px_40px_rgb(0_0_0/0.35)]"
            >
              <Letters text="Showroom" delay={0.55} />
              <span aria-hidden className="block pb-[0.06em]">
                <span className="inline-block animate-wipe-in" style={at(1.05)}>
                  <span className="chrome-text">Shine.</span>
                </span>
              </span>
            </h1>

            <div
              style={at(1.35)}
              className="animate-rise mt-6 flex flex-wrap items-baseline gap-x-3 text-[clamp(1rem,1.4vw,1.2rem)] text-white/80"
            >
              <span>Expert</span>
              {/* Rotating service word; fixed height stops the line from jumping. */}
              <span className="relative inline-flex h-[1.4em] min-w-[10ch] overflow-hidden font-semibold text-white">
                <AnimatePresence mode="popLayout" initial={false}>
                  <motion.span
                    key={word}
                    initial={{ y: "100%", opacity: 0, filter: "blur(6px)" }}
                    animate={{ y: "0%", opacity: 1, filter: "blur(0px)" }}
                    exit={{ y: "-100%", opacity: 0, filter: "blur(6px)" }}
                    transition={{ duration: 0.55, ease }}
                    className="block whitespace-nowrap"
                  >
                    {SERVICES[word]}
                  </motion.span>
                </AnimatePresence>
              </span>
              <span className="sr-only">{SERVICES.join(", ")}</span>
            </div>

            <div style={at(1.5)} className="animate-rise mt-9 flex flex-wrap gap-3">
              <Magnetic>
                <Link
                  to="/"
                  hash="booking"
                  className="s-btn s-btn-shine bg-white px-7 text-[#0a0a0a] shadow-[0_10px_50px_rgb(140_180_255/0.35)] hover:bg-white"
                >
                  Book a detail <ArrowRight aria-hidden />
                </Link>
              </Magnetic>
              <Magnetic>
                <Link
                  to="/"
                  hash="reels"
                  className="s-btn border border-white/20 bg-white/[0.06] px-6 text-white backdrop-blur-md hover:bg-white/15"
                >
                  <Play className="fill-current" aria-hidden /> Watch the work
                </Link>
              </Magnetic>
            </div>

            <a
              href={BRAND.google.reviewsUrl}
              target="_blank"
              rel="noreferrer"
              style={at(1.65)}
              className="animate-rise mt-9 inline-flex items-center gap-3 text-sm text-white/80 transition-colors hover:text-white"
            >
              <span className="grid size-9 place-items-center rounded-full bg-white">
                <GoogleG className="size-5" />
              </span>
              <span>
                <span className="flex items-center gap-2">
                  <span className="font-semibold text-white">{BRAND.google.rating.toFixed(1)}</span>
                  <Stars />
                </span>
                {BRAND.google.reviewCount} Google reviews
              </span>
            </a>
          </motion.div>

          {/* Rotating review card: social proof right next to the call to action. */}
          <div
            style={at(1.8)}
            className="animate-rise w-full max-w-sm rounded-3xl border border-white/15 bg-black/35 p-5 backdrop-blur-xl max-lg:hidden"
            aria-live="polite"
          >
            <div className="flex items-center justify-between">
              <Stars className="text-sm" />
              <span className="text-xs uppercase tracking-[0.2em] text-white/50">
                Google review
              </span>
            </div>
            <AnimatePresence mode="wait" initial={false}>
              <motion.figure
                key={quote}
                initial={{ opacity: 0, y: 10, filter: "blur(6px)" }}
                animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                exit={{ opacity: 0, y: -10, filter: "blur(6px)" }}
                transition={{ duration: 0.5, ease }}
              >
                <blockquote className="mt-3 min-h-[4.5lh] text-[15px] leading-relaxed text-white/90">
                  “{r.text}”
                </blockquote>
                <figcaption className="mt-3 text-sm text-white/60">
                  <span className="font-semibold text-white">{r.name}</span> · {r.car}
                </figcaption>
              </motion.figure>
            </AnimatePresence>
            {/* Progress ticks for the review rotation */}
            <div className="mt-4 flex gap-1.5" aria-hidden>
              {REVIEWS.map((_, i) => (
                <span key={i} className="h-0.5 flex-1 overflow-hidden rounded-full bg-white/20">
                  {/* Current tick fills over one rotation; past ticks stay lit. */}
                  {i <= quote && (
                    <span
                      key={i === quote ? quote : "done"}
                      className="block h-full origin-left bg-white"
                      style={i === quote ? { animation: "tick-fill 5.2s linear both" } : undefined}
                    />
                  )}
                </span>
              ))}
            </div>
          </div>
        </motion.div>

        {/* Scroll cue */}
        <div
          style={at(2.1)}
          className="animate-rise absolute bottom-6 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-2 text-[11px] uppercase tracking-[0.3em] text-white/50 md:flex"
        >
          <span className="relative h-10 w-px overflow-hidden bg-white/15">
            <span className="absolute inset-x-0 top-0 h-1/2 animate-scroll-cue bg-white" />
          </span>
          Scroll
        </div>
      </div>
    </section>
  );
}
