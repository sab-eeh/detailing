import { animate, motion, useInView, useReducedMotion } from "motion/react";
import { ArrowUpRight, PenLine, Star } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { BRAND } from "@/lib/brand";
import { cn } from "@/lib/utils";
import { ease, FadeUp, TextReveal, trackSpot } from "../anim";

// Sample reviews for the demo business. Replace with real Google reviews (or a reviews API feed).
export const REVIEWS = [
  {
    name: "Marcus T.",
    when: "2 weeks ago",
    car: "BMW M4",
    text: "Two-step correction on my black M4 and the swirls are just gone. Paint looks deeper than when I bought it.",
  },
  {
    name: "Jasmine R.",
    when: "1 month ago",
    car: "Tesla Model Y",
    text: "Booked online in two minutes, they showed up on time and the interior smells brand new. Kids' juice stains, gone.",
  },
  {
    name: "Derek P.",
    when: "3 weeks ago",
    car: "Ford F-150",
    text: "Ceramic coating after a full decon. Rain just slides off now and washing takes ten minutes.",
  },
  {
    name: "Aisha K.",
    when: "5 days ago",
    car: "Range Rover Sport",
    text: "They walked me around the car under the light before handing it back. Every panel spotless. Worth every dollar.",
  },
  {
    name: "Chris L.",
    when: "2 months ago",
    car: "Porsche 911",
    text: "Careful, patient, paint-safe. Measured the clear coat first and explained every step. My go-to now.",
  },
  {
    name: "Elena M.",
    when: "1 week ago",
    car: "Audi RS5",
    text: "The gloss is unreal. Neighbours asked if I got a new car. Fair price and clear quote up front.",
  },
  {
    name: "Tyler B.",
    when: "3 months ago",
    car: "Jeep Wrangler",
    text: "Mud everywhere after a trail weekend. Came back cleaner than the dealership ever got it.",
  },
  {
    name: "Priya S.",
    when: "4 weeks ago",
    car: "Honda Accord",
    text: "Leather cleaned and conditioned, glass streak-free, carpets shampooed. Super friendly crew too.",
  },
] as const;

const BREAKDOWN = [
  { stars: 5, share: 0.97 },
  { stars: 4, share: 0.03 },
  { stars: 3, share: 0 },
  { stars: 2, share: 0 },
  { stars: 1, share: 0 },
];

export function GoogleG({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 48 48" className={className} aria-hidden>
      <path
        fill="#FFC107"
        d="M43.6 20.1H42V20H24v8h11.3C33.7 32.7 29.2 36 24 36c-6.6 0-12-5.4-12-12s5.4-12 12-12c3.1 0 5.8 1.2 7.9 3.1l5.7-5.7C34 6.1 29.3 4 24 4 13 4 4 13 4 24s9 20 20 20 20-9 20-20c0-1.3-.1-2.6-.4-3.9z"
      />
      <path
        fill="#FF3D00"
        d="m6.3 14.7 6.6 4.8C14.7 15.1 19 12 24 12c3.1 0 5.8 1.2 7.9 3.1l5.7-5.7C34 6.1 29.3 4 24 4 16.3 4 9.7 8.3 6.3 14.7z"
      />
      <path
        fill="#4CAF50"
        d="M24 44c5.2 0 9.9-2 13.4-5.2l-6.2-5.2A11.9 11.9 0 0 1 24 36c-5.2 0-9.6-3.3-11.3-8l-6.5 5C9.5 39.6 16.2 44 24 44z"
      />
      <path
        fill="#1976D2"
        d="M43.6 20.1H42V20H24v8h11.3a12 12 0 0 1-4.1 5.6l6.2 5.2C37 39.2 44 34 44 24c0-1.3-.1-2.6-.4-3.9z"
      />
    </svg>
  );
}

export function Stars({ className }: { className?: string }) {
  return (
    <span className={cn("inline-flex gap-0.5 text-[#fbbc04]", className)} aria-hidden>
      {Array.from({ length: 5 }, (_, i) => (
        <Star key={i} className="size-[1em] fill-current" />
      ))}
    </span>
  );
}

/** Counts up from 0 once on screen. */
export function CountUp({
  to,
  decimals = 0,
  suffix = "",
  className,
}: {
  to: number;
  decimals?: number;
  suffix?: string;
  className?: string;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "0px 0px -10% 0px" });
  const reduce = useReducedMotion();
  const [v, setV] = useState(reduce ? to : 0);
  useEffect(() => {
    if (!inView || reduce) return;
    const c = animate(0, to, { duration: 1.8, ease: [0.16, 1, 0.3, 1], onUpdate: setV });
    return () => c.stop();
  }, [inView, reduce, to]);
  return (
    <span ref={ref} className={cn("tabular-nums", className)}>
      {v.toLocaleString("en-US", {
        minimumFractionDigits: decimals,
        maximumFractionDigits: decimals,
      })}
      {suffix}
    </span>
  );
}

const TINTS = ["#8cb4ff", "#6fe3ff", "#c3a6ff", "#7ee2b8", "#ffb86b"];

function ReviewCard({ r, i }: { r: (typeof REVIEWS)[number]; i: number }) {
  return (
    <figure className="flex w-[min(84vw,380px)] shrink-0 flex-col rounded-3xl border border-s-line bg-s-card p-6 sm:p-7">
      <div className="flex items-center justify-between">
        <Stars className="text-base" />
        <GoogleG className="size-5" />
      </div>
      <blockquote className="mt-4 flex-1 text-[15px] leading-relaxed text-s-ink/90">
        “{r.text}”
      </blockquote>
      <figcaption className="mt-6 flex items-center gap-3">
        <span
          className="grid size-10 place-items-center rounded-full text-sm font-semibold text-[#07080a]"
          style={{ background: TINTS[i % TINTS.length] }}
          aria-hidden
        >
          {r.name[0]}
        </span>
        <span className="min-w-0">
          <span className="block font-semibold">{r.name}</span>
          <span className="block truncate text-sm text-s-muted">
            {r.car} · {r.when}
          </span>
        </span>
      </figcaption>
    </figure>
  );
}

function Row({
  items,
  reverse,
}: {
  items: readonly (typeof REVIEWS)[number][];
  reverse?: boolean;
}) {
  // Content is doubled so the -50% marquee loop is seamless; the copy is hidden from AT.
  return (
    <div className="marquee-pause flex overflow-hidden [mask-image:linear-gradient(90deg,transparent,#000_8%,#000_92%,transparent)]">
      <div
        className={cn(
          "flex w-max gap-4 pr-4 motion-reduce:animate-none",
          reverse ? "animate-marquee-rev" : "animate-marquee",
        )}
      >
        {items.map((r, i) => (
          <ReviewCard key={r.name} r={r} i={i + (reverse ? 3 : 0)} />
        ))}
        <div aria-hidden className="flex gap-4">
          {items.map((r, i) => (
            <ReviewCard key={r.name} r={r} i={i + (reverse ? 3 : 0)} />
          ))}
        </div>
      </div>
    </div>
  );
}

export function Reviews() {
  const bars = useRef<HTMLUListElement>(null);
  const shown = useInView(bars, { once: true, margin: "0px 0px -10% 0px" });
  const { rating, reviewCount, reviewsUrl, writeReviewUrl } = BRAND.google;
  return (
    <section
      id="reviews"
      aria-labelledby="reviews-title"
      className="relative overflow-hidden py-24 sm:py-32"
    >
      <div
        aria-hidden
        className="pointer-events-none absolute -top-40 left-1/2 h-[520px] w-[900px] -translate-x-1/2 rounded-full bg-[#8cb4ff]/10 blur-[140px]"
      />
      <div className="relative mx-auto grid max-w-6xl gap-10 px-5 sm:px-8 lg:grid-cols-[minmax(0,1.2fr)_minmax(0,1fr)] lg:items-end">
        <div>
          <FadeUp>
            <p className="s-eyebrow">Google reviews</p>
          </FadeUp>
          <div id="reviews-title">
            <TextReveal
              text="Owners say it better than we can."
              className="display mt-5 text-[clamp(1.6rem,3vw,2.6rem)]"
            />
          </div>
        </div>

        {/* Rating summary card */}
        <FadeUp delay={0.1}>
          <div
            onPointerMove={trackSpot}
            className="spot rounded-3xl border border-s-line bg-s-card p-6 sm:p-8"
          >
            <div className="flex items-center gap-5">
              <div>
                <p className="display text-6xl sm:text-7xl">
                  <CountUp to={rating} decimals={1} />
                </p>
              </div>
              <div>
                <Stars className="text-xl" />
                <p className="mt-1.5 flex items-center gap-2 text-sm text-s-muted">
                  <GoogleG className="size-4" /> Based on {reviewCount} Google reviews
                </p>
              </div>
            </div>
            <ul ref={bars} className="mt-6 space-y-2" aria-label="Rating breakdown">
              {BREAKDOWN.map((b, i) => (
                <li key={b.stars} className="flex items-center gap-3 text-sm">
                  <span className="w-3 tabular-nums text-s-muted">{b.stars}</span>
                  <span className="h-1.5 flex-1 overflow-hidden rounded-full bg-s-ink/10">
                    <motion.span
                      className="block h-full origin-left rounded-full bg-[#fbbc04]"
                      initial={{ scaleX: 0 }}
                      animate={{ scaleX: shown ? b.share : 0 }}
                      transition={{ duration: 1.1, ease, delay: 0.15 + i * 0.08 }}
                    />
                  </span>
                  <span className="w-10 text-right tabular-nums text-s-muted">
                    {Math.round(b.share * 100)}%
                  </span>
                </li>
              ))}
            </ul>
            <div className="mt-7 flex flex-wrap gap-3">
              <a
                href={reviewsUrl}
                target="_blank"
                rel="noreferrer"
                className="s-btn s-btn-solid min-h-11 text-sm"
              >
                Read on Google <ArrowUpRight aria-hidden />
              </a>
              <a
                href={writeReviewUrl}
                target="_blank"
                rel="noreferrer"
                className="s-btn s-btn-ghost min-h-11 text-sm"
              >
                <PenLine aria-hidden /> Leave a review
              </a>
            </div>
          </div>
        </FadeUp>
      </div>

      <div className="relative mt-14 space-y-4 sm:mt-16">
        <Row items={REVIEWS.slice(0, 4)} />
        <Row items={REVIEWS.slice(4)} reverse />
      </div>
    </section>
  );
}
