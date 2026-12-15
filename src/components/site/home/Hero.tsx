import { Link } from "@tanstack/react-router";
import { AnimatePresence, motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import { ArrowRight, CalendarCheck, Truck, Instagram, ShieldCheck, Sparkles } from "lucide-react";
import { useEffect, useRef, useState, type ReactNode } from "react";
import { BRAND } from "@/lib/brand";
import { ease, FadeUp, Img } from "../anim";

const chips = [
  { Icon: Truck, label: "Mobile — we come to you" },
  { Icon: Sparkles, label: "Express & Executive details" },
  { Icon: ShieldCheck, label: "Ceramic coating" },
];

// Softer than the site-wide ease: long, even deceleration for the headline.
const smooth = [0.22, 1, 0.36, 1] as const;

const EYEBROW = `${BRAND.location} · ${BRAND.positioning.join(" • ")}`;
const ROTATING = ["finish.", "gloss.", "shine.", "depth."];

/** One headline word: glides up out of a mask. */
function Rise({ children, delay }: { children: ReactNode; delay: number }) {
  return (
    <span className="inline-block overflow-hidden pb-[0.12em] align-top">
      <motion.span
        className="inline-block origin-bottom-left"
        initial={{ y: "105%" }}
        animate={{ y: "0%" }}
        transition={{ duration: 1.4, ease: smooth, delay }}
      >
        {children}
      </motion.span>
    </span>
  );
}

/** Serif word that cycles through finishes, with a brush underline that draws in. */
function RotatingWord({ delay }: { delay: number }) {
  const reduced = useReducedMotion();
  const [i, setI] = useState(0);
  useEffect(() => {
    if (reduced) return;
    const id = setInterval(() => setI((n) => (n + 1) % ROTATING.length), 2800);
    return () => clearInterval(id);
  }, [reduced]);

  return (
    <span className="relative inline-grid align-top">
      {/* Invisible copies reserve the widest word so the line never jumps. */}
      {ROTATING.map((w) => (
        <span
          key={w}
          className="invisible col-start-1 row-start-1 pr-[0.06em] font-display font-normal italic tracking-normal"
        >
          {w}
        </span>
      ))}
      <span className="col-start-1 row-start-1 overflow-hidden pb-[0.12em]">
        <motion.span
          className="block"
          initial={{ y: "105%" }}
          animate={{ y: "0%" }}
          transition={{ duration: 1.4, ease: smooth, delay }}
        >
          <AnimatePresence mode="popLayout" initial={false}>
            <motion.span
              key={ROTATING[i]}
              className="block pr-[0.06em] text-left font-display font-normal italic tracking-normal"
              initial={{ y: "100%", opacity: 0 }}
              animate={{ y: "0%", opacity: 1 }}
              exit={{ y: "-100%", opacity: 0 }}
              transition={{ duration: 1, ease: smooth }}
            >
              {ROTATING[i]}
            </motion.span>
          </AnimatePresence>
        </motion.span>
      </span>
      <svg
        viewBox="0 0 200 14"
        preserveAspectRatio="none"
        className="pointer-events-none absolute -bottom-[0.02em] left-0 h-[0.16em] w-[92%]"
        aria-hidden
      >
        <motion.path
          d="M3 10 C 45 3, 120 2, 197 8"
          fill="none"
          stroke="var(--s-brand)"
          strokeWidth="4"
          strokeLinecap="round"
          initial={{ pathLength: 0, opacity: 0 }}
          animate={{ pathLength: 1, opacity: 1 }}
          transition={{ duration: 1.2, ease, delay: delay + 0.5 }}
        />
      </svg>
    </span>
  );
}

export function Hero() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const scale = useTransform(scrollYProgress, [0, 1], [1, 1.14]);
  const y = useTransform(scrollYProgress, [0, 1], ["0%", "10%"]);
  // Copy drifts up and fades as the photo takes over.
  const textY = useTransform(scrollYProgress, [0, 0.4], [0, -80]);
  const textOpacity = useTransform(scrollYProgress, [0, 0.32], [1, 0]);

  return (
    <section
      ref={ref}
      id="top"
      aria-labelledby="hero-title"
      className="px-3 pt-28 sm:px-5 sm:pt-36"
    >
      <motion.div
        style={{ y: textY, opacity: textOpacity }}
        className="mx-auto max-w-5xl text-center"
      >
        <p
          className="inline-flex items-center gap-3 text-[12px] font-bold uppercase tracking-[0.22em] text-s-brand"
          aria-label={EYEBROW}
        >
          <motion.span
            className="h-px w-7 origin-left bg-current"
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ duration: 0.8, ease }}
            aria-hidden
          />
          <span aria-hidden>
            {EYEBROW.split("").map((ch, i) => (
              <motion.span
                key={i}
                className="inline-block whitespace-pre"
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, ease, delay: 0.25 + i * 0.022 }}
              >
                {ch}
              </motion.span>
            ))}
          </span>
        </p>

        <h1
          id="hero-title"
          aria-label="Showroom finish. Right in your driveway."
          className="mx-auto mt-5 max-w-4xl text-[clamp(2.7rem,7.2vw,6rem)] font-extrabold leading-[0.98]"
        >
          <span aria-hidden>
            <Rise delay={0.35}>Showroom</Rise> <RotatingWord delay={0.45} />
            <br />
            <Rise delay={0.6}>Right</Rise> <Rise delay={0.68}>in your</Rise>{" "}
            <Rise delay={0.76}>driveway.</Rise>
          </span>
        </h1>

        <motion.p
          className="mx-auto mt-6 max-w-xl text-lg text-s-muted sm:text-xl"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.2, ease: smooth, delay: 1 }}
        >
          {BRAND.productName} brings the full detail to your home or work across {BRAND.location}.{" "}
          {BRAND.tagline} {BRAND.bookingMethod} on Instagram or pick your vehicle, service and time
          online.
        </motion.p>
        <motion.div
          className="mt-9 flex flex-wrap justify-center gap-3"
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease, delay: 1.1 }}
        >
          <a
            href={BRAND.instagram.url}
            target="_blank"
            rel="noopener noreferrer"
            className="s-btn s-btn-brand s-btn-shine"
          >
            <Instagram aria-hidden /> {BRAND.bookingMethod}
          </a>
          <Link to="/book" className="s-btn s-btn-ghost">
            Book online <ArrowRight aria-hidden />
          </Link>
        </motion.div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 48 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1.2, ease, delay: 0.7 }}
        className="relative mx-auto mt-14 max-w-7xl overflow-hidden rounded-[28px] sm:mt-16 sm:rounded-[40px]"
      >
        <motion.div style={{ scale, y }} className="aspect-[4/5] origin-bottom sm:aspect-[16/8]">
          <Img
            name="hero"
            priority
            alt="Freshly detailed gloss black coupe"
            className="h-full w-full object-cover object-[60%_50%]"
          />
        </motion.div>
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/45 via-transparent to-transparent" />

        <div className="absolute inset-x-3 bottom-3 flex flex-col gap-3 sm:inset-x-6 sm:bottom-6 sm:flex-row sm:items-end sm:justify-between">
          <ul className="flex flex-wrap gap-2">
            {chips.map(({ Icon, label }, i) => (
              <motion.li
                key={label}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, ease, delay: 1.3 + i * 0.1 }}
              >
                {/* Gentle idle float, offset per chip so they never move in step. */}
                <motion.span
                  className="glass inline-flex items-center gap-2 rounded-full px-4 py-2.5 text-sm font-bold"
                  animate={{ y: [0, -5, 0] }}
                  transition={{
                    duration: 4 + i * 0.7,
                    repeat: Infinity,
                    ease: "easeInOut",
                    delay: 2 + i * 0.4,
                  }}
                >
                  <Icon className="size-4 text-s-brand" aria-hidden /> {label}
                </motion.span>
              </motion.li>
            ))}
          </ul>
          <FadeUp delay={1.5} className="glass hidden max-w-xs rounded-3xl p-5 sm:block">
            <p className="flex items-center gap-2 text-sm font-bold">
              <CalendarCheck className="size-4 text-s-brand" aria-hidden /> Online booking
            </p>
            <p className="mt-2 text-sm text-s-muted">
              Pick your vehicle, service and an open time and we'll pull up to you. Or DM{" "}
              {BRAND.instagram.handle}. No payment needed to book.
            </p>
          </FadeUp>
        </div>
      </motion.div>
    </section>
  );
}
