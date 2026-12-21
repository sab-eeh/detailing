import { Link } from "@tanstack/react-router";
import {
  animate,
  AnimatePresence,
  motion,
  useInView,
  useReducedMotion,
  useScroll,
  useTransform,
  type MotionValue,
} from "motion/react";
import { ArrowRight, ChevronLeft, ChevronRight, MoveHorizontal, Phone } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { BRAND } from "@/lib/brand";
import { cn } from "@/lib/utils";
import { ease, FadeUp, Img, TextReveal, trackSpot } from "../anim";
import { CountUp } from "./Reviews";

/* ---------------- Ticker + stats ---------------- */

const TICKER = [
  "Ceramic coating",
  "Paint correction",
  "Interior detailing",
  "Paint protection film",
  "Hand wash",
  "Engine bay",
];

const STATS = [
  { to: 2400, suffix: "+", label: "Vehicles detailed" },
  { to: BRAND.google.rating, decimals: 1, suffix: "★", label: "Average Google rating" },
  { to: BRAND.google.reviewCount, label: "Five-star reviews" },
  { to: 7, suffix: "+", label: "Years of paint-safe detailing" },
];

export function Proof() {
  const words = [...TICKER, ...TICKER];
  return (
    <section aria-label="At a glance" className="relative py-16 sm:py-24">
      {/* Giant service ticker: solid and outlined words alternate. */}
      <div className="flex overflow-hidden" aria-hidden>
        <div className="flex w-max animate-marquee items-center motion-reduce:animate-none">
          {words.map((w, i) => (
            <span key={i} className="flex items-center">
              <span
                className={cn(
                  "whitespace-nowrap px-5 leading-none sm:px-8",
                  // Wide grotesk alternates with an italic serif for an editorial rhythm.
                  i % 2
                    ? "font-[Instrument_Serif,serif] text-[clamp(1.9rem,4.4vw,3.6rem)] italic tracking-[-0.01em] text-s-muted"
                    : "display text-[clamp(1.6rem,3.8vw,3.1rem)] text-s-ink",
                )}
              >
                {w}
              </span>
              <span className="text-xl text-s-brand sm:text-3xl">✦</span>
            </span>
          ))}
        </div>
      </div>

      <ul className="mx-5 mt-14 grid max-w-6xl grid-cols-2 gap-px overflow-hidden rounded-3xl border border-s-line bg-s-line sm:mx-8 sm:mt-20 lg:grid-cols-4 xl:mx-auto">
        {STATS.map((s, i) => (
          <FadeUp as="li" key={s.label} delay={i * 0.08} className="spot bg-s-bg p-6 sm:p-9">
            <p className="font-[Archivo] text-[clamp(1.75rem,2.8vw,2.5rem)] font-medium leading-none tracking-[-0.03em] tabular-nums [font-stretch:110%]">
              <CountUp to={s.to} decimals={s.decimals ?? 0} suffix={s.suffix} />
            </p>
            <p className="mt-4 text-[11px] font-medium uppercase tracking-[0.18em] text-s-muted sm:text-xs">
              {s.label}
            </p>
          </FadeUp>
        ))}
      </ul>
    </section>
  );
}

/* ---------------- Before / after ---------------- */

// shortcut: "before" is the same photo graded dull with simulated swirl marks.
// Swap `before` for a real photo pair once the studio has them.
const PAIRS = [
  {
    id: "correction",
    label: "Paint correction",
    img: "gallery-rs5",
    note: "Swirls and haze removed in a two-step machine polish.",
  },
  {
    id: "ceramic",
    label: "Ceramic coating",
    img: "gallery-911",
    note: "Deep, glassy gloss locked in with a multi-year coating.",
  },
  {
    id: "interior",
    label: "Interior reset",
    img: "gallery-supra",
    note: "Steamed, shampooed and conditioned, seat to headliner.",
  },
] as const;

const SWIRLS =
  "repeating-radial-gradient(circle at 62% 38%, transparent 0 9px, rgb(255 255 255 / 0.10) 10px, transparent 11px 19px)";

export function BeforeAfter() {
  const [pair, setPair] = useState(0);
  const [pos, setPos] = useState(50);
  const box = useRef<HTMLDivElement>(null);
  const seen = useInView(box, { once: true, margin: "0px 0px -25% 0px" });
  const reduce = useReducedMotion();
  const p = PAIRS[pair]!;

  // One sweep on first view hints that the divider can be dragged.
  useEffect(() => {
    if (!seen || reduce) return;
    const c = animate(50, [50, 82, 22, 50], { duration: 2.4, ease: "easeInOut", onUpdate: setPos });
    return () => c.stop();
  }, [seen, reduce]);

  return (
    <section id="work" aria-labelledby="ba-title" className="px-5 py-24 sm:px-8 sm:py-32">
      <div className="mx-auto max-w-6xl">
        <div className="grid gap-6 lg:grid-cols-[minmax(0,1.3fr)_minmax(0,1fr)] lg:items-end">
          <div>
            <FadeUp>
              <p className="s-eyebrow">Before / after</p>
            </FadeUp>
            <div id="ba-title">
              <TextReveal
                text="Drag to see the difference."
                className="display mt-5 text-[clamp(1.6rem,3vw,2.6rem)]"
              />
            </div>
          </div>
          <FadeUp delay={0.1}>
            <div
              role="tablist"
              aria-label="Before and after examples"
              className="flex flex-wrap gap-2 lg:justify-end"
            >
              {PAIRS.map((x, i) => (
                <button
                  key={x.id}
                  role="tab"
                  type="button"
                  aria-selected={i === pair}
                  onClick={() => setPair(i)}
                  className={cn(
                    "relative min-h-11 rounded-full border px-5 text-sm font-semibold transition-colors",
                    i === pair
                      ? "border-transparent text-s-on-solid"
                      : "border-s-line text-s-muted hover:text-s-ink",
                  )}
                >
                  {i === pair && (
                    <motion.span
                      layoutId="ba-pill"
                      className="absolute inset-0 rounded-full bg-s-solid"
                      transition={{ type: "spring", stiffness: 400, damping: 34 }}
                    />
                  )}
                  <span className="relative">{x.label}</span>
                </button>
              ))}
            </div>
          </FadeUp>
        </div>

        <FadeUp delay={0.1}>
          <div
            ref={box}
            className="relative mt-10 aspect-[4/5] select-none overflow-hidden rounded-[28px] bg-black min-[480px]:aspect-[4/3] md:aspect-[16/9]"
          >
            <AnimatePresence initial={false}>
              <motion.div
                key={p.id}
                className="absolute inset-0"
                initial={{ opacity: 0, scale: 1.05 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.7, ease }}
              >
                {/* After (full) */}
                <Img
                  name={p.img}
                  alt={`${p.label}, after`}
                  sizes="(min-width: 1152px) 1152px, 100vw"
                  className="absolute inset-0 h-full w-full object-cover"
                />
                {/* Before (clipped to the left of the divider) */}
                <div
                  className="absolute inset-0"
                  style={{ clipPath: `inset(0 ${100 - pos}% 0 0)` }}
                >
                  <Img
                    name={p.img}
                    alt={`${p.label}, before`}
                    sizes="(min-width: 1152px) 1152px, 100vw"
                    className="absolute inset-0 h-full w-full object-cover [filter:grayscale(.45)_brightness(.62)_contrast(.8)_sepia(.18)_blur(.4px)]"
                  />
                  <div
                    aria-hidden
                    className="absolute inset-0 mix-blend-screen"
                    style={{ backgroundImage: SWIRLS }}
                  />
                </div>
              </motion.div>
            </AnimatePresence>

            <span className="absolute left-4 top-4 rounded-full bg-black/55 px-3 py-1 text-xs font-semibold uppercase tracking-[0.2em] text-white/90 backdrop-blur-md">
              Before
            </span>
            <span className="absolute right-4 top-4 rounded-full bg-white px-3 py-1 text-xs font-semibold uppercase tracking-[0.2em] text-[#0a0a0a]">
              After
            </span>

            {/* Divider + handle */}
            <div
              aria-hidden
              className="pointer-events-none absolute inset-y-0 w-px bg-white shadow-[0_0_24px_rgb(140_180_255/0.9)]"
              style={{ left: `${pos}%` }}
            >
              <span className="absolute left-1/2 top-1/2 grid size-12 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full border border-white/50 bg-white/15 text-white backdrop-blur-md">
                <MoveHorizontal className="size-5" />
              </span>
            </div>

            {/* Native range: mouse, touch and keyboard for free. */}
            <input
              type="range"
              min={0}
              max={100}
              value={pos}
              onChange={(e) => setPos(Number(e.target.value))}
              aria-label={`${p.label}: drag to compare before and after`}
              className="absolute inset-0 h-full w-full cursor-ew-resize opacity-0 [touch-action:pan-y]"
            />

            <AnimatePresence mode="wait" initial={false}>
              <motion.p
                key={p.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.4, ease }}
                className="pointer-events-none absolute inset-x-4 bottom-4 max-w-md rounded-2xl bg-black/50 p-4 text-sm text-white/85 backdrop-blur-md sm:inset-x-6 sm:bottom-6"
              >
                {p.note}
              </motion.p>
            </AnimatePresence>
          </div>
        </FadeUp>
      </div>
    </section>
  );
}

/* ---------------- Reel coverflow ---------------- */

const REELS = [
  {
    src: "/videos/reel-foam.mp4",
    label: "Foam & brush",
    note: "Lifting grime before a single wipe",
  },
  {
    src: "/videos/reel-pressure.mp4",
    label: "Pressure rinse",
    note: "Touch-free pre-wash in the bay",
  },
  { src: "/videos/reel-sportswash.mp4", label: "Contact wash", note: "Two-bucket, panel by panel" },
  {
    src: "/videos/reel-headlight.mp4",
    label: "Lights & trim",
    note: "Every lens and edge cleaned",
  },
  { src: "/videos/reel-wheel.mp4", label: "Wheels & tyres", note: "Barrels, faces and dressing" },
  { src: "/videos/reel-carpet.mp4", label: "Carpet shampoo", note: "Extracted, not just vacuumed" },
  { src: "/videos/reel-window.mp4", label: "Glass finish", note: "Streak-free, inside and out" },
];

function ReelCard({
  reel,
  d,
  live,
  onPick,
  onEnd,
  onTime,
}: {
  reel: (typeof REELS)[number];
  d: number;
  live: boolean;
  onPick: () => void;
  onEnd: () => void;
  onTime: (t: number) => void;
}) {
  const ref = useRef<HTMLVideoElement>(null);
  const front = d === 0;
  useEffect(() => {
    const v = ref.current;
    if (!v) return;
    if (front && live) v.play().catch(() => {});
    else v.pause();
  }, [front, live]);
  const a = Math.abs(d);
  return (
    <motion.button
      type="button"
      tabIndex={front ? -1 : 0}
      onClick={onPick}
      aria-label={front ? undefined : `Play ${reel.label}`}
      aria-hidden={front ? undefined : a > 1 ? true : undefined}
      className="absolute inset-0 overflow-hidden rounded-[28px] bg-black text-left ring-1 ring-white/10 [transform-style:preserve-3d]"
      initial={false}
      animate={{
        x: `${d * 58}%`,
        scale: 1 - a * 0.14,
        rotateY: d * -22,
        opacity: a > 1 ? 0 : 1 - a * 0.3,
        zIndex: 10 - a,
        filter: front ? "brightness(1)" : "brightness(0.55)",
      }}
      transition={{ duration: 0.7, ease }}
      style={{ pointerEvents: a > 1 ? "none" : "auto" }}
    >
      <video
        ref={ref}
        src={`${reel.src}#t=0.1`}
        muted
        playsInline
        preload="metadata"
        onEnded={onEnd}
        onTimeUpdate={(e) =>
          front && onTime(e.currentTarget.currentTime / (e.currentTarget.duration || 1))
        }
        className="h-full w-full object-cover"
        aria-label={`${reel.label} video`}
      />
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-black/10" />
      <div className="absolute inset-x-5 bottom-5 text-white">
        <p className="display text-xl">{reel.label}</p>
        <p className="mt-1 text-sm text-white/70">{reel.note}</p>
      </div>
    </motion.button>
  );
}

export function ReelStack() {
  const [active, setActive] = useState(0);
  const [progress, setProgress] = useState(0);
  const stage = useRef<HTMLDivElement>(null);
  const inView = useInView(stage, { margin: "-20% 0px -20% 0px" });
  const reduce = useReducedMotion();
  const n = REELS.length;
  const go = (i: number) => {
    setActive((i + n) % n);
    setProgress(0);
  };
  // Shortest signed distance on the ring, so the stack wraps both ways.
  const dist = (i: number) => {
    let d = i - active;
    if (d > n / 2) d -= n;
    if (d < -n / 2) d += n;
    return d;
  };

  return (
    <section
      id="reels"
      aria-labelledby="reels-title"
      className="relative overflow-hidden py-24 sm:py-32"
    >
      <div
        aria-hidden
        className="pointer-events-none absolute left-1/2 top-1/2 h-[70%] w-[90%] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(closest-side,rgb(111_227_255/0.12),transparent)]"
      />
      <div className="relative mx-auto grid max-w-6xl gap-12 px-5 sm:px-8 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:items-center">
        <div>
          <FadeUp>
            <p className="s-eyebrow">In the bay</p>
          </FadeUp>
          <div id="reels-title">
            <TextReveal
              text="Watch the work happen."
              className="display mt-5 text-[clamp(1.6rem,3vw,2.6rem)]"
            />
          </div>
          <FadeUp delay={0.1}>
            <p className="mt-5 max-w-md text-lg text-s-muted">
              Real clips from real details. Pick a step, or let them roll.
            </p>
          </FadeUp>
          <ol className="mt-8 hidden space-y-1 lg:block">
            {REELS.map((r, i) => (
              <li key={r.src}>
                <button
                  type="button"
                  onClick={() => go(i)}
                  aria-current={i === active}
                  className={cn(
                    "group flex w-full items-center gap-4 rounded-2xl px-4 py-3 text-left transition-colors",
                    i === active ? "bg-s-card text-s-ink" : "text-s-muted hover:text-s-ink",
                  )}
                >
                  <span className="w-6 text-sm tabular-nums text-s-brand">0{i + 1}</span>
                  <span className="flex-1">
                    <span className="block font-semibold">{r.label}</span>
                    <span className="mt-2 block h-0.5 overflow-hidden rounded-full bg-s-line">
                      <span
                        className="block h-full origin-left bg-s-brand"
                        style={{ transform: `scaleX(${i === active ? progress : 0})` }}
                      />
                    </span>
                  </span>
                </button>
              </li>
            ))}
          </ol>
        </div>

        <div>
          <motion.div
            ref={stage}
            className="relative mx-auto aspect-[9/16] w-[min(64vw,330px)] cursor-grab [perspective:1400px] active:cursor-grabbing"
            drag="x"
            dragConstraints={{ left: 0, right: 0 }}
            dragElastic={0.15}
            onDragEnd={(_, info) => {
              if (info.offset.x < -50) go(active + 1);
              else if (info.offset.x > 50) go(active - 1);
            }}
          >
            {REELS.map((r, i) => (
              <ReelCard
                key={r.src}
                reel={r}
                d={dist(i)}
                live={inView && !reduce}
                onPick={() => go(i)}
                onEnd={() => go(active + 1)}
                onTime={setProgress}
              />
            ))}
          </motion.div>
          <div className="mt-8 flex items-center justify-center gap-4">
            <button
              type="button"
              onClick={() => go(active - 1)}
              className="grid size-12 place-items-center rounded-full border border-s-line transition-colors hover:bg-s-card"
            >
              <ChevronLeft className="size-5" aria-hidden />
              <span className="sr-only">Previous clip</span>
            </button>
            <div className="flex gap-2" aria-hidden>
              {REELS.map((r, i) => (
                <span
                  key={r.src}
                  className={cn(
                    "h-1.5 rounded-full transition-all duration-500",
                    i === active ? "w-8 bg-s-brand" : "w-1.5 bg-s-line",
                  )}
                />
              ))}
            </div>
            <button
              type="button"
              onClick={() => go(active + 1)}
              className="grid size-12 place-items-center rounded-full border border-s-line transition-colors hover:bg-s-card"
            >
              <ChevronRight className="size-5" aria-hidden />
              <span className="sr-only">Next clip</span>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ---------------- Parallax gallery ---------------- */

const COLS = [
  [
    { img: "gallery-911", label: "Porsche 911 · Ceramic" },
    { img: "photo-foam-wash", label: "Snow foam pre-wash" },
    { img: "gallery-modely", label: "Model Y · Full detail" },
  ],
  [
    { img: "gallery-c63", label: "C63 · Gloss enhancement" },
    { img: "photo-ppf", label: "PPF install" },
    { img: "gallery-corvette", label: "Corvette · Correction" },
  ],
  [
    { img: "gallery-rangerover", label: "Range Rover · PPF" },
    { img: "photo-splash", label: "Hydrophobic beading" },
    { img: "gallery-supra", label: "Supra · Interior" },
  ],
];

function Column({
  items,
  y,
  className,
}: {
  items: (typeof COLS)[number];
  y: MotionValue<number>;
  className?: string;
}) {
  return (
    <motion.div style={{ y }} className={cn("flex flex-col gap-3 sm:gap-5", className)}>
      {items.map((it, i) => (
        <figure
          key={it.img}
          className={cn(
            "group relative overflow-hidden rounded-[20px] bg-s-card",
            i % 2 ? "aspect-[4/5]" : "aspect-[3/4]",
          )}
        >
          <Img
            name={it.img}
            alt={it.label}
            sizes="(min-width: 768px) 33vw, 50vw"
            className="h-full w-full object-cover transition-transform duration-[1.2s] ease-[cubic-bezier(.16,1,.3,1)] group-hover:scale-[1.07]"
          />
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/70 via-transparent opacity-80 transition-opacity duration-500 group-hover:opacity-100" />
          <figcaption className="absolute inset-x-3 bottom-3 translate-y-1 text-sm font-semibold text-white transition-transform duration-500 group-hover:translate-y-0 sm:inset-x-5 sm:bottom-5">
            {it.label}
          </figcaption>
        </figure>
      ))}
    </motion.div>
  );
}

export function Gallery() {
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const k = reduce ? 0 : 1;
  const y1 = useTransform(scrollYProgress, [0, 1], [60 * k, -60 * k]);
  const y2 = useTransform(scrollYProgress, [0, 1], [160 * k, -160 * k]);
  const y3 = useTransform(scrollYProgress, [0, 1], [20 * k, -100 * k]);
  return (
    <section
      ref={ref}
      id="gallery"
      aria-labelledby="gallery-title"
      className="overflow-hidden px-3 py-24 sm:px-8 sm:py-32"
    >
      <div className="mx-auto max-w-6xl">
        <div className="flex flex-wrap items-end justify-between gap-6 px-2">
          <div>
            <FadeUp>
              <p className="s-eyebrow">Recent finishes</p>
            </FadeUp>
            <div id="gallery-title">
              <TextReveal
                text="Fresh off the bay floor."
                className="display mt-5 text-[clamp(1.6rem,3vw,2.6rem)]"
              />
            </div>
          </div>
          <FadeUp delay={0.1}>
            <Link to="/" hash="booking" className="s-btn s-btn-ghost">
              Get this finish <ArrowRight aria-hidden />
            </Link>
          </FadeUp>
        </div>
        <div className="mt-14 grid grid-cols-2 gap-3 sm:gap-5 md:grid-cols-3">
          <Column items={COLS[0]!} y={y1} />
          <Column items={COLS[1]!} y={y2} className="md:-mt-24" />
          <Column items={COLS[2]!} y={y3} className="hidden md:flex" />
        </div>
      </div>
    </section>
  );
}

/* ---------------- Closing CTA ---------------- */

export function FinalCta() {
  const ref = useRef<HTMLVideoElement>(null);
  const reduce = useReducedMotion();
  useEffect(() => {
    if (reduce) ref.current?.pause();
  }, [reduce]);
  return (
    <section aria-labelledby="cta-title" className="px-3 pb-20 pt-8 sm:px-5">
      <div className="relative mx-auto max-w-7xl overflow-hidden rounded-[28px] px-6 py-24 text-center text-white sm:rounded-[36px] sm:py-36">
        <video
          ref={ref}
          src="/videos/reel-spray.mp4"
          autoPlay
          muted
          loop
          playsInline
          preload="none"
          poster="/images/photo-splash-800.webp"
          aria-hidden
          className="absolute inset-0 h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgb(7_8_10/0.55),rgb(7_8_10/0.9))]" />
        <div className="relative">
          <p className="s-eyebrow justify-center text-[#8cb4ff]">Ready when you are</p>
          <div id="cta-title">
            <TextReveal
              text="Your car. Our obsession."
              className="display mx-auto mt-6 max-w-4xl text-[clamp(1.9rem,4vw,3.4rem)]"
            />
          </div>
          <FadeUp delay={0.2}>
            <p className="mx-auto mt-6 max-w-md text-lg text-white/80">
              {BRAND.tagline} Pick a time online in about two minutes. No payment to book.
            </p>
            <div className="mt-10 flex flex-wrap justify-center gap-3">
              <Link
                to="/"
                hash="booking"
                className="s-btn s-btn-shine bg-white px-8 text-[#0a0a0a] hover:bg-white"
              >
                Book your detail <ArrowRight aria-hidden />
              </Link>
              <Link
                to="/contact"
                className="s-btn border border-white/25 bg-white/5 px-7 text-white backdrop-blur-md hover:bg-white/15"
              >
                <Phone aria-hidden /> Contact us
              </Link>
            </div>
          </FadeUp>
        </div>
      </div>
    </section>
  );
}
