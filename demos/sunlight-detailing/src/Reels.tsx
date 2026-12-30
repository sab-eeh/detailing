import { ArrowUpRight, Pause, Play } from "lucide-react";
import { useInView, useReducedMotion } from "motion/react";
import { useEffect, useRef, useState } from "react";
import { BUSINESS } from "./data";
import { cn, H2, Mark } from "./ui";

const REELS = [
  ["Dg0pYcqgkT3", "reel-aston", "Aston Martin", "766,731"],
  ["DhB_bm-uHu5", "reel-gwagon", "Mercedes G-Wagon", "18,217"],
  ["Dg9A0Qytka7", "reel-boat", "Center console boat", "2,607"],
  ["DgyY_z6AnYE", "reel-porsche", "Porsche 911 Cabriolet", "2,500"],
  ["Df53aRzgzjy", "reel-sl", "Classic Mercedes SL", "1,809"],
  ["DhRSd22gRop", "reel-lexus", "Lexus LC Convertible", "1,734"],
] as const;

/** A swipe rail on phones, a strip that opens the playing reel on desktop. Only that one loads. */
export function Reels() {
  const reduce = useReducedMotion();
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(!!reduce);
  const rail = useRef<HTMLUListElement>(null);
  const video = useRef<HTMLVideoElement>(null);
  const bar = useRef<HTMLSpanElement>(null);
  const settle = useRef<ReturnType<typeof setTimeout>>(undefined);
  const inView = useInView(rail, { margin: "-15% 0px -15% 0px" });
  const playing = inView && !paused;

  useEffect(() => {
    if (playing) video.current?.play().catch(() => {});
    else video.current?.pause();
  }, [playing, active]);
  useEffect(() => () => clearTimeout(settle.current), []);

  const go = (i: number) => {
    const next = i % REELS.length;
    setActive(next);
    const el = rail.current;
    const card = el?.children[next] as HTMLElement | undefined;
    if (el && card && el.scrollWidth > el.clientWidth + 1)
      el.scrollTo({
        left: card.offsetLeft - (el.clientWidth - card.offsetWidth) / 2,
        behavior: reduce ? "auto" : "smooth",
      });
  };
  // Swiping selects whichever card comes to rest in the middle.
  const onScroll = () => {
    clearTimeout(settle.current);
    settle.current = setTimeout(() => {
      const el = rail.current;
      if (!el || el.scrollWidth <= el.clientWidth + 1) return;
      const mid = el.scrollLeft + el.clientWidth / 2;
      const gaps = [...el.children].map((c) => {
        const card = c as HTMLElement;
        return Math.abs(card.offsetLeft + card.offsetWidth / 2 - mid);
      });
      setActive(gaps.indexOf(Math.min(...gaps)));
    }, 120);
  };

  return (
    <section id="work" className="py-20 sm:py-28">
      <div className="mx-auto max-w-[1280px] lg:px-8">
        <div className="flex flex-col gap-6 px-5 sm:px-8 md:flex-row md:items-end md:justify-between lg:px-0">
          <h2 className={H2}>
            One Aston Martin.
            <br /> 766,731 views.
          </h2>
          <div className="flex items-center gap-3">
            <span className="grid size-12 shrink-0 place-items-center rounded-full bg-black ring-2 ring-sun">
              <Mark className="w-9 text-sky" />
            </span>
            <span className="min-w-0 truncate font-semibold">@sunlightdetailing</span>
            <a
              href={BUSINESS.instagram}
              target="_blank"
              rel="noreferrer"
              className="s-btn s-btn-solid ml-auto min-h-11 px-5 md:ml-2"
            >
              Follow
            </a>
          </div>
        </div>
        <ul
          ref={rail}
          onScroll={onScroll}
          aria-label="Instagram reels"
          className="on-dark relative mt-10 flex snap-x snap-mandatory gap-3 overflow-x-auto px-[13vw] [scrollbar-width:none] sm:px-8 lg:snap-none lg:overflow-visible lg:px-0"
        >
          {REELS.map(([code, name, title, views], i) => {
            const on = i === active;
            return (
              <li
                key={code}
                className={cn(
                  "group relative isolate aspect-[9/16] w-[74vw] max-w-[320px] shrink-0 snap-center overflow-hidden rounded-3xl bg-black text-white",
                  "lg:aspect-auto lg:h-[clamp(460px,66vh,660px)] lg:w-auto lg:min-w-0 lg:max-w-none lg:shrink lg:basis-0 lg:transition-[flex-grow] lg:duration-700 lg:ease-out-expo",
                  on ? "lg:grow-[3.2]" : "lg:grow",
                )}
              >
                <img
                  src={`/images/${name}.webp`}
                  alt=""
                  loading="lazy"
                  className={cn(
                    "absolute inset-0 -z-10 size-full object-cover transition-[filter] duration-500",
                    !on && "lg:brightness-[.6] lg:group-hover:brightness-90",
                  )}
                />
                {on && (
                  <video
                    ref={video}
                    src={inView ? `/videos/${name}.mp4` : undefined}
                    poster={`/images/${name}.webp`}
                    aria-label={`${title} being detailed`}
                    className="absolute inset-0 -z-10 size-full object-cover"
                    muted
                    playsInline
                    autoPlay={playing}
                    preload="none"
                    onEnded={() => go(active + 1)}
                    onTimeUpdate={(e) => {
                      const v = e.currentTarget;
                      if (bar.current)
                        bar.current.style.transform = `scaleX(${v.currentTime / (v.duration || 1)})`;
                    }}
                  />
                )}
                <span
                  aria-hidden
                  className="absolute inset-x-0 bottom-0 -z-10 h-1/2 bg-gradient-to-t from-black/90 to-transparent"
                />
                {on ? (
                  <>
                    <button
                      type="button"
                      onClick={() => setPaused((p) => !p)}
                      aria-label={paused ? "Play reel" : "Pause reel"}
                      className="absolute right-3 top-3 grid size-11 place-items-center rounded-full bg-black/55 backdrop-blur-md hover:bg-black/75"
                    >
                      {paused ? (
                        <Play className="size-4 fill-current" aria-hidden />
                      ) : (
                        <Pause className="size-4 fill-current" aria-hidden />
                      )}
                    </button>
                    <div className="absolute inset-x-0 bottom-0 p-5 lg:min-w-[300px]">
                      <h3 className="text-xl font-semibold leading-tight">{title}</h3>
                      <p className="mt-1 text-white/85">{views} views on Instagram</p>
                      <a
                        href={`https://www.instagram.com/reel/${code}/`}
                        target="_blank"
                        rel="noreferrer"
                        className="mt-2 inline-flex min-h-11 items-center gap-1.5 text-[15px] font-semibold underline decoration-white/50 underline-offset-4 hover:decoration-white"
                      >
                        Watch with sound
                        <ArrowUpRight className="size-4" aria-hidden />
                      </a>
                      <span
                        aria-hidden
                        className="mt-2 block h-0.5 overflow-hidden rounded-full bg-white/25"
                      >
                        <span ref={bar} className="block h-full origin-left scale-x-0 bg-sun" />
                      </span>
                    </div>
                  </>
                ) : (
                  <button
                    type="button"
                    onClick={() => {
                      setPaused(false);
                      go(i);
                    }}
                    aria-label={`Play ${title}`}
                    className="absolute inset-0 grid place-items-center rounded-[inherit] focus-visible:-outline-offset-4"
                  >
                    <span className="grid size-12 place-items-center rounded-full bg-black/55 backdrop-blur-md transition-transform duration-300 group-hover:scale-110">
                      <Play className="size-4 translate-x-px fill-current" aria-hidden />
                    </span>
                  </button>
                )}
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
