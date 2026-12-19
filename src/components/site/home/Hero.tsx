import { Link } from "@tanstack/react-router";
import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import { ArrowRight, Check } from "lucide-react";
import { useEffect, useRef } from "react";
import { ease, TextReveal } from "../anim";

const POINTS = ["Paint-safe products", "Every panel inspected under light", "No payment to book"];

// Static film grain; adds texture without animating anything.
const GRAIN =
  "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='160' height='160'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='.9' numOctaves='2' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E\")";

// Hero entrance is the page's one orchestrated moment, so it runs longer than UI-chrome motion.
const reveal = (delay: number) => ({
  initial: { opacity: 0, y: 16 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.9, ease, delay },
});

export function Hero() {
  const ref = useRef<HTMLElement>(null);
  const video = useRef<HTMLVideoElement>(null);
  const reduce = useReducedMotion();
  useEffect(() => {
    if (reduce) video.current?.pause();
  }, [reduce]);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  // Scroll depth: the car eases closer while the copy lifts away.
  const zoom = useTransform(scrollYProgress, [0, 1], [1, reduce ? 1 : 1.12]);
  const lift = useTransform(scrollYProgress, [0, 1], [0, reduce ? 0 : -90]);
  const fade = useTransform(scrollYProgress, [0, 0.7], [1, 0]);

  return (
    <section ref={ref} id="top" aria-labelledby="hero-title" className="relative">
      {/* clip-path (not overflow) clips the fixed photo to the hero; works on iOS,
          unlike background-attachment: fixed. */}
      <div className="relative isolate flex min-h-[100svh] items-center justify-center overflow-hidden bg-black text-white [clip-path:inset(0)] max-sm:min-h-[680px]">
        <motion.div aria-hidden className="fixed inset-0 -z-10" style={{ scale: zoom }}>
          {/* "Lights on": the studio starts dark and close, then settles. */}
          <motion.div
            className="h-full w-full"
            initial={{ scale: 1.14, filter: "brightness(0.25) saturate(0.6)" }}
            animate={{ scale: 1.02, filter: "brightness(1) saturate(1.08)" }}
            transition={{ duration: 2.2, ease }}
          >
            {/* Poster is the old still, so first paint and reduced-motion users see a photo. */}
            <video
              ref={video}
              className="h-full w-full object-cover object-center"
              src="/videos/hero.mp4"
              poster="/images/hero-bg.webp"
              autoPlay
              muted
              loop
              playsInline
              preload="auto"
            />
          </motion.div>
        </motion.div>

        {/* One light pass across the paint, like a studio lamp sweeping a fresh coat. */}
        <motion.div
          aria-hidden
          className="pointer-events-none absolute inset-y-0 -z-10 w-[45%] bg-gradient-to-r from-transparent via-white/25 to-transparent mix-blend-overlay"
          style={{ skewX: -18 }}
          initial={{ left: "-50%" }}
          animate={{ left: "115%" }}
          transition={{ duration: 1.8, ease: [0.45, 0, 0.2, 1], delay: 1.1 }}
        />

        {/* Cinematic grade: top shade for the header, vignette, bottom fade. */}
        <div className="absolute inset-0 -z-10 bg-gradient-to-b from-black/80 via-black/50 to-black/25" />
        <div className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_80%_70%_at_50%_45%,transparent_35%,rgb(0_0_0/0.55)_100%)]" />
        <div className="absolute inset-x-0 bottom-0 -z-10 h-48 bg-gradient-to-t from-black/80 to-transparent" />
        <div
          aria-hidden
          className="absolute inset-0 -z-10 opacity-[0.09] mix-blend-overlay"
          style={{ backgroundImage: GRAIN }}
        />

        <motion.div
          style={{ y: lift, opacity: fade }}
          className="mx-auto flex max-w-5xl flex-col items-center px-6 pt-28 pb-44 text-center sm:pt-32"
        >
          <motion.p
            {...reveal(0.6)}
            className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-1.5 text-sm font-medium text-white/90 backdrop-blur-md"
          >
            <span className="size-1.5 rounded-full bg-[#7fa6ff]" aria-hidden />
            Professional car detailing
          </motion.p>

          <div id="hero-title" className="mt-7 [text-shadow:0_2px_30px_rgb(0_0_0/0.35)]">
            <TextReveal
              as="h1"
              onMount
              delay={0.75}
              text="Bring back the showroom finish."
              className="text-[clamp(2.25rem,5.2vw,4.5rem)] leading-[1.04] tracking-[-0.035em] text-white"
            />
          </div>

          <motion.p
            {...reveal(1.2)}
            className="mt-7 max-w-[34rem] text-[clamp(1rem,1.3vw,1.125rem)] leading-relaxed text-white/85"
          >
            Hand wash, paint correction, ceramic coating and interior detailing by trained
            detailers. See your price up front and book an open time in about two minutes.
          </motion.p>

          <motion.div {...reveal(1.35)} className="mt-10 flex flex-wrap justify-center gap-3">
            <Link
              to="/"
              hash="booking"
              className="s-btn bg-white px-7 text-[#111] shadow-[0_10px_40px_rgb(255_255_255/0.18)] hover:bg-white/90"
            >
              Book a detail <ArrowRight aria-hidden />
            </Link>
            <Link
              to="/"
              hash="services"
              className="s-btn border border-white/25 bg-white/5 px-7 text-white backdrop-blur-md hover:bg-white/15"
            >
              See services and prices
            </Link>
          </motion.div>
        </motion.div>

        <motion.ul
          {...reveal(1.55)}
          className="absolute inset-x-4 bottom-8 mx-auto flex max-w-max flex-wrap items-center justify-center gap-x-5 gap-y-2 rounded-2xl border border-white/15 bg-black/30 px-5 py-3 text-sm text-white/85 backdrop-blur-xl sm:rounded-full sm:bottom-10"
        >
          {POINTS.map((p, i) => (
            <li key={p} className="flex items-center gap-2">
              {i > 0 && <span className="mr-3 hidden h-4 w-px bg-white/20 sm:block" aria-hidden />}
              <Check className="size-4 text-[#7fa6ff]" aria-hidden /> {p}
            </li>
          ))}
        </motion.ul>
      </div>
    </section>
  );
}
