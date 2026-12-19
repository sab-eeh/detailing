import { useReducedMotion } from "motion/react";
import { useEffect, useRef } from "react";
import { BookFlow } from "../booking/BookFlow";
import { FadeUp, TextReveal } from "../anim";

/** Full booking flow inline, so visitors can book without leaving the home page. */
export function BookSection() {
  return (
    <section
      id="booking"
      aria-labelledby="booking-title"
      className="scroll-mt-24 px-3 py-24 sm:px-6 sm:py-32"
    >
      <header className="mx-auto max-w-3xl px-2 text-center">
        <FadeUp>
          <p className="s-eyebrow">Online booking</p>
        </FadeUp>
        <div id="booking-title">
          <TextReveal
            text="Book your detail in under 2 minutes."
            className="mt-4 text-[clamp(2.1rem,4.6vw,3.75rem)] font-extrabold leading-[1.02]"
          />
        </div>
        <FadeUp delay={0.15}>
          <p className="mt-4 text-lg text-s-muted">
            Pick your vehicle, services and a time. No payment needed to book.
          </p>
        </FadeUp>
      </header>
      <FadeUp delay={0.2} className="mx-auto mt-10 max-w-7xl sm:mt-12">
        <BookFlow embedded />
      </FadeUp>
    </section>
  );
}

const REELS = [
  { src: "/videos/reel-spray.mp4", label: "Detail spray", note: "Streak-free gloss" },
  { src: "/videos/reel-red.mp4", label: "Hand finish", note: "Panel by panel" },
  { src: "/videos/reel-tire.mp4", label: "Wheels & tires", note: "Deep clean + dressing" },
  { src: "/videos/reel-process.mp4", label: "Full detail", note: "Inside and out" },
];

/** Plays only while on screen: four HD videos looping at once would waste battery and data. */
function Reel({ src, label, note }: (typeof REELS)[number]) {
  const ref = useRef<HTMLVideoElement>(null);
  const reduce = useReducedMotion();
  useEffect(() => {
    const v = ref.current;
    if (!v || reduce) return;
    const io = new IntersectionObserver(
      ([e]) => (e?.isIntersecting ? v.play().catch(() => {}) : v.pause()),
      { threshold: 0.35 },
    );
    io.observe(v);
    return () => io.disconnect();
  }, [reduce]);
  return (
    <figure className="group relative aspect-[9/16] w-[68vw] shrink-0 snap-center overflow-hidden rounded-[28px] bg-black shadow-[0_30px_80px_-30px_rgb(0_0_0/0.6)] ring-1 ring-white/10 sm:w-[42vw] lg:w-auto">
      <video
        ref={ref}
        src={src}
        muted
        loop
        playsInline
        preload="metadata"
        aria-label={`${label} video`}
        className="h-full w-full object-cover transition-transform duration-700 ease-[cubic-bezier(.16,1,.3,1)] group-hover:scale-[1.04]"
      />
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-black/20" />
      <figcaption className="absolute inset-x-5 bottom-5 text-white">
        <p className="text-lg font-extrabold leading-tight">{label}</p>
        <p className="mt-1 text-sm text-white/70">{note}</p>
      </figcaption>
    </figure>
  );
}

export function Reels() {
  return (
    <section
      id="reels"
      aria-labelledby="reels-title"
      className="relative overflow-hidden bg-[#0b0b0c] py-24 text-white sm:py-32"
    >
      {/* Soft brand glow behind the cards. */}
      <div
        aria-hidden
        className="pointer-events-none absolute left-1/2 top-1/2 h-[60%] w-[80%] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#1f4ed6]/25 blur-[120px]"
      />
      <div className="relative mx-auto max-w-6xl px-5 sm:px-8">
        <FadeUp>
          <p className="s-eyebrow text-[#7fa6ff]">In the bay</p>
        </FadeUp>
        <div id="reels-title">
          <TextReveal
            text="Watch the work happen."
            className="mt-4 text-[clamp(2.1rem,4.6vw,3.75rem)] font-extrabold leading-[1.02] text-white"
          />
        </div>
        <FadeUp delay={0.15}>
          <p className="mt-4 max-w-xl text-lg text-white/70">
            Real steps from a real detail: prep, polish, wheels and the final wipe-down.
          </p>
        </FadeUp>
      </div>
      <div className="relative mt-12 flex snap-x snap-mandatory gap-4 overflow-x-auto px-5 pb-4 [scrollbar-width:none] sm:gap-5 sm:px-8 lg:mx-auto lg:grid lg:max-w-6xl lg:grid-cols-4 lg:overflow-visible">
        {REELS.map((r, i) => (
          // Alternate cards sit lower on desktop for a staggered, feed-like rhythm.
          <FadeUp key={r.src} delay={i * 0.08} className={i % 2 ? "shrink-0 lg:mt-10" : "shrink-0"}>
            <Reel {...r} />
          </FadeUp>
        ))}
      </div>
    </section>
  );
}
