import { useInView, useReducedMotion } from "motion/react";
import { ArrowUpRight, Instagram, Pause, Play } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { BRAND } from "@/lib/brand";
import { cn } from "@/lib/utils";
import { FadeUp, TextReveal } from "../anim";
import { REELS, type Reel } from "./reel-data";

/**
 * One reel. Phones: a 9:16 card in a swipe rail. Desktop: a slice of the strip that opens to a
 * full 9:16 frame when it is the active one. Only the active reel ever loads video.
 */
function ReelPanel({
  reel,
  active,
  playing,
  onSelect,
  onToggle,
  onEnded,
}: {
  reel: Reel;
  active: boolean;
  playing: boolean;
  onSelect: () => void;
  onToggle: () => void;
  onEnded: () => void;
}) {
  const video = useRef<HTMLVideoElement>(null);
  const bar = useRef<HTMLSpanElement>(null);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const v = video.current;
    if (!v) return;
    if (active && playing) v.play().catch(() => {});
    else v.pause();
  }, [active, playing]);
  useEffect(() => {
    if (!active) setReady(false);
  }, [active]);

  return (
    <li
      data-active={active}
      className={cn(
        "group relative isolate aspect-[9/16] w-[74vw] max-w-[320px] shrink-0 snap-center overflow-hidden rounded-3xl bg-black text-white",
        "lg:aspect-auto lg:h-[clamp(440px,62vh,640px)] lg:w-auto lg:max-w-none lg:min-w-0 lg:shrink lg:basis-0 lg:transition-[flex-grow] lg:duration-700 lg:ease-out-expo motion-reduce:transition-none",
        active ? "lg:grow-[3.1]" : "lg:grow",
      )}
    >
      <img
        src={`/images/reel-${reel.id}.webp`}
        alt=""
        loading="lazy"
        decoding="async"
        className={cn(
          "absolute inset-0 -z-10 h-full w-full object-cover transition-[filter] duration-500",
          !active && "lg:brightness-[.6] lg:group-hover:brightness-90",
        )}
      />
      {active && (
        <video
          ref={video}
          src={`/videos/reel-${reel.id}.mp4`}
          muted
          playsInline
          autoPlay={playing}
          preload="auto"
          onPlaying={() => setReady(true)}
          onEnded={onEnded}
          onTimeUpdate={(e) => {
            const v = e.currentTarget;
            if (bar.current)
              bar.current.style.transform = `scaleX(${v.currentTime / (v.duration || 1)})`;
          }}
          aria-label={`${reel.title}. ${reel.note}`}
          className={cn(
            "absolute inset-0 -z-10 h-full w-full object-cover transition-opacity duration-300",
            ready ? "opacity-100" : "opacity-0",
          )}
        />
      )}
      <div
        aria-hidden
        className="absolute inset-x-0 bottom-0 -z-10 h-1/2 bg-gradient-to-t from-black/85 to-transparent"
      />

      {active ? (
        <>
          <button
            type="button"
            onClick={onToggle}
            aria-label={playing ? "Pause reel" : "Play reel"}
            className="absolute right-3 top-3 z-10 grid size-11 place-items-center rounded-full bg-black/45 backdrop-blur-md transition-colors hover:bg-black/70"
          >
            {playing ? (
              <Pause className="size-4 fill-current" aria-hidden />
            ) : (
              <Play className="size-4 fill-current" aria-hidden />
            )}
          </button>
          <div className="absolute inset-x-0 bottom-0 p-5 lg:min-w-[300px]">
            <h3 className="text-xl leading-tight">{reel.title}</h3>
            <p className="mt-1.5 text-[15px] leading-snug text-white/80">{reel.note}</p>
            <a
              href={reel.post}
              target="_blank"
              rel="noreferrer"
              className="mt-3 inline-flex min-h-11 items-center gap-1.5 text-sm font-semibold underline decoration-white/40 underline-offset-4 hover:decoration-white"
            >
              Watch with sound on Instagram <ArrowUpRight className="size-4" aria-hidden />
            </a>
            <span aria-hidden className="mt-2 block h-0.5 overflow-hidden rounded-full bg-white/25">
              <span ref={bar} className="block h-full origin-left scale-x-0 bg-white" />
            </span>
          </div>
        </>
      ) : (
        <button
          type="button"
          onClick={onSelect}
          aria-label={`Play ${reel.title}`}
          className="absolute inset-0 grid place-items-center rounded-[inherit] focus-visible:-outline-offset-4"
        >
          <span className="grid size-12 place-items-center rounded-full bg-black/45 backdrop-blur-md transition-transform duration-300 group-hover:scale-110">
            <Play className="size-4 translate-x-px fill-current" aria-hidden />
          </span>
        </button>
      )}
    </li>
  );
}

export function Reels() {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const rail = useRef<HTMLUListElement>(null);
  const inView = useInView(rail, { margin: "-15% 0px -15% 0px" });
  const reduce = useReducedMotion();
  const settle = useRef<ReturnType<typeof setTimeout>>(undefined);

  useEffect(() => {
    if (reduce) setPaused(true);
  }, [reduce]);
  useEffect(() => () => clearTimeout(settle.current), []);

  const go = (i: number) => {
    const next = (i + REELS.length) % REELS.length;
    setActive(next);
    const el = rail.current;
    const card = el?.children[next] as HTMLElement | undefined;
    // Phones: bring the card to the middle of the rail without moving the page.
    if (el && card && el.scrollWidth > el.clientWidth)
      el.scrollTo({
        left: card.offsetLeft - (el.clientWidth - card.offsetWidth) / 2,
        behavior: reduce ? "auto" : "smooth",
      });
  };

  // Swiping the rail selects whichever card comes to rest in the middle.
  const onScroll = () => {
    clearTimeout(settle.current);
    settle.current = setTimeout(() => {
      const el = rail.current;
      if (!el || el.scrollWidth <= el.clientWidth) return;
      const mid = el.scrollLeft + el.clientWidth / 2;
      let best = 0;
      let gap = Infinity;
      [...el.children].forEach((c, i) => {
        const card = c as HTMLElement;
        const d = Math.abs(card.offsetLeft + card.offsetWidth / 2 - mid);
        if (d < gap) [best, gap] = [i, d];
      });
      setActive(best);
    }, 120);
  };

  return (
    <section id="reels" aria-labelledby="reels-title" className="py-20 sm:py-28">
      <div className="mx-auto max-w-7xl lg:px-8">
        <div className="flex flex-col gap-6 px-5 sm:flex-row sm:items-end sm:justify-between sm:px-8 lg:px-0">
          <div id="reels-title" className="min-w-0">
            <TextReveal
              text="Straight from our Instagram."
              className="display max-w-2xl text-[clamp(1.6rem,3vw,2.6rem)]"
            />
          </div>
          <FadeUp className="flex items-center gap-3 sm:shrink-0">
            <img
              src={BRAND.instagram.avatar}
              alt=""
              width={48}
              height={48}
              loading="lazy"
              className="size-12 rounded-full bg-white object-cover ring-2 ring-s-brand ring-offset-2 ring-offset-s-bg"
            />
            <span className="min-w-0 flex-1 truncate font-semibold sm:flex-none">
              @{BRAND.instagram.handle}
            </span>
            <a
              href={BRAND.instagram.url}
              target="_blank"
              rel="noreferrer"
              className="s-btn s-btn-solid ml-2 min-h-11 px-5 text-sm"
            >
              <Instagram aria-hidden /> Follow
            </a>
          </FadeUp>
        </div>

        <ul
          ref={rail}
          onScroll={onScroll}
          aria-label="Instagram reels"
          className="relative mt-9 flex snap-x snap-mandatory gap-3 overflow-x-auto px-[13vw] [scrollbar-width:none] sm:px-8 lg:snap-none lg:overflow-visible lg:px-0 [&::-webkit-scrollbar]:hidden"
        >
          {REELS.map((r, i) => (
            <ReelPanel
              key={r.id}
              reel={r}
              active={i === active}
              playing={inView && !paused}
              onSelect={() => {
                setPaused(false);
                go(i);
              }}
              onToggle={() => setPaused((p) => !p)}
              onEnded={() => go(active + 1)}
            />
          ))}
        </ul>
      </div>
    </section>
  );
}
