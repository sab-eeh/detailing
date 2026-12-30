import { useInView, useReducedMotion } from "motion/react";
import { ArrowUpRight, Pause, Play } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { BRAND } from "@/lib/brand";
import { cn } from "@/lib/utils";
import { REELS } from "./reel-data";

/** The reels as a list of cars: pick a name and that car's film plays. */
export function Garage() {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const frame = useRef<HTMLDivElement>(null);
  const video = useRef<HTMLVideoElement>(null);
  const bar = useRef<HTMLSpanElement>(null);
  const inView = useInView(frame, { margin: "-15% 0px -15% 0px" });
  const reduce = useReducedMotion();
  const reel = REELS[active]!;
  const playing = inView && !paused;

  useEffect(() => {
    if (reduce) setPaused(true);
  }, [reduce]);
  useEffect(() => {
    const v = video.current;
    if (!v) return;
    if (playing) v.play().catch(() => {});
    else v.pause();
  }, [playing, active]);

  return (
    <section
      id="reels"
      aria-labelledby="reels-title"
      className="mt-16 bg-black text-white sm:mt-24"
    >
      <div className="mx-auto grid max-w-[76rem] gap-8 px-5 py-14 sm:px-8 xl:px-0 sm:py-20 lg:grid-cols-[minmax(0,1fr)_auto] lg:items-center lg:gap-16">
        <div ref={frame} className="order-first lg:order-last">
          <div className="relative mx-auto aspect-[4/5] w-full max-w-[30rem] overflow-hidden rounded-[28px] bg-white/5 lg:aspect-[9/16] lg:h-[min(80vh,760px)] lg:w-auto">
            <video
              key={reel.id}
              ref={video}
              src={inView ? reel.video : undefined}
              poster={reel.poster}
              muted
              playsInline
              preload="none"
              onTimeUpdate={(e) => {
                const v = e.currentTarget;
                if (bar.current && v.duration)
                  bar.current.style.transform = `scaleX(${v.currentTime / v.duration})`;
              }}
              onEnded={() => setActive((active + 1) % REELS.length)}
              aria-label={`${reel.title}: ${reel.note}`}
              className="absolute inset-0 size-full object-cover"
            />
            <button
              type="button"
              onClick={() => setPaused((p) => !p)}
              aria-label={paused ? "Play" : "Pause"}
              className="absolute right-4 top-4 grid size-11 place-items-center rounded-full bg-black/50 backdrop-blur-md"
            >
              {paused ? (
                <Play className="size-4 fill-current" aria-hidden />
              ) : (
                <Pause className="size-4 fill-current" aria-hidden />
              )}
            </button>
            <span aria-hidden className="absolute inset-x-0 bottom-0 h-1 bg-white/20">
              <span
                key={reel.id}
                ref={bar}
                className="block h-full origin-left scale-x-0 bg-s-ice"
              />
            </span>
          </div>
        </div>

        <div className="min-w-0">
          <h2 id="reels-title" className="text-lg text-white/70">
            Recent work, filmed for Instagram
          </h2>
          <ul className="mt-4 lg:mt-8">
            {REELS.map((r, i) => {
              const on = i === active;
              return (
                <li key={r.id} className="border-b border-white/15">
                  <button
                    type="button"
                    aria-pressed={on}
                    onClick={() => {
                      setActive(i);
                      setPaused(false);
                      if (!matchMedia("(min-width: 1024px)").matches)
                        frame.current?.scrollIntoView({
                          behavior: reduce ? "auto" : "smooth",
                          block: "center",
                        });
                    }}
                    className={cn(
                      "display block min-h-12 w-full py-2.5 text-left text-[clamp(1.45rem,3.3vw,3rem)] transition-colors focus-visible:-outline-offset-2",
                      on ? "text-s-ice" : "text-white/55 hover:text-white",
                    )}
                  >
                    {r.title}
                  </button>
                  {on && (
                    <div className="flex flex-wrap items-center justify-between gap-x-6 pb-3 text-white/80">
                      <p>{r.note}</p>
                      <a
                        href={r.post}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex min-h-11 items-center gap-1.5 text-[15px] font-semibold underline decoration-white/40 underline-offset-4 hover:decoration-white"
                      >
                        Watch with sound <ArrowUpRight className="size-4" aria-hidden />
                      </a>
                    </div>
                  )}
                </li>
              );
            })}
          </ul>
          <a
            href={BRAND.instagram.url}
            target="_blank"
            rel="noreferrer"
            className="mt-6 inline-flex min-h-11 items-center gap-1.5 font-semibold text-white"
          >
            Follow @{BRAND.instagram.handle} <ArrowUpRight className="size-4" aria-hidden />
          </a>
        </div>
      </div>
    </section>
  );
}
