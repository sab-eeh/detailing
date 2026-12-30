import { ChevronsLeftRight, Expand } from "lucide-react";
import { useState } from "react";
import { cn } from "@/lib/utils";
import { GALLERY, PAIRS } from "./content";
import { Lightbox } from "./Lightbox";
import { Photo, SECTION, SectionHeading, WRAP } from "./ui";

export function Work({ onPlay }: { onPlay: (code: string) => void }) {
  const [shown, setShown] = useState<number | null>(null);
  return (
    <section id="work" className={cn("radiant-dark", SECTION)}>
      <div className={WRAP}>
        <Compare />
        <h3
          id="gallery"
          className="r-display scroll-mt-28 mt-24 text-[clamp(1.6rem,3vw,2.5rem)] lg:mt-32"
        >
          Recent vehicles
        </h3>
        <ul className="mt-8 grid grid-cols-[repeat(2,minmax(0,1fr))] gap-2.5 sm:gap-4 lg:grid-cols-[repeat(4,minmax(0,1fr))]">
          {GALLERY.map((g, i) => (
            <li
              key={g.id}
              className={cn(i === 0 && "col-span-2 row-span-2", g.id === "crown" && "col-span-2")}
            >
              <button
                type="button"
                onClick={() => setShown(i)}
                aria-label={`View photo: ${g.title}`}
                className={cn(
                  "group relative block w-full overflow-hidden rounded-lg text-left",
                  g.id === "crown" ? "aspect-[2/1]" : "aspect-square",
                  (i === 0 || g.id === "crown") && "lg:aspect-auto lg:h-full",
                )}
              >
                <Photo
                  name={`gallery-${g.id}`}
                  alt={g.alt}
                  width={g.size[0]}
                  height={g.size[1]}
                  sizes={
                    i === 0 || g.id === "crown"
                      ? "(min-width: 1024px) 50vw, 100vw"
                      : "(min-width: 1024px) 25vw, 50vw"
                  }
                  className={cn(
                    "absolute inset-0 transition-transform duration-700 ease-out group-hover:scale-[1.035]",
                    i === 0 && "object-[50%_80%]",
                    g.id === "van" && "object-[50%_40%]",
                    g.id === "camry" && "object-[50%_70%]",
                    g.id === "silverado" && "object-[50%_40%]",
                  )}
                />
                <span className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-2 bg-gradient-to-t from-black/85 to-transparent px-3 pt-12 pb-3 sm:px-4">
                  <span className="text-[0.95rem] font-semibold leading-tight sm:text-base">
                    {g.title}
                  </span>
                  <Expand
                    className="size-4 shrink-0 opacity-70 transition-opacity group-hover:opacity-100"
                    aria-hidden
                  />
                </span>
              </button>
            </li>
          ))}
        </ul>
      </div>
      <Lightbox index={shown} onIndex={setShown} onPlay={onPlay} />
    </section>
  );
}

function Compare() {
  const [pair, setPair] = useState<(typeof PAIRS)[number]>(PAIRS[0]);
  const [split, setSplit] = useState(50);
  const photo = {
    width: 960,
    height: 1200,
    sizes: "(min-width: 1024px) 40rem, 100vw",
    className: "absolute inset-0",
  };
  return (
    <div className="grid grid-cols-[minmax(0,1fr)] items-center gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] lg:gap-20">
      <div>
        <SectionHeading lead="These are frames from our own jobs around DFW. Drag the handle to wipe between before and after.">
          Same car. See what changed.
        </SectionHeading>
        <div
          role="group"
          aria-label="Choose a before and after"
          className="mt-8 grid max-w-[30rem] grid-cols-[repeat(3,minmax(0,1fr))] gap-3"
        >
          {PAIRS.map((p) => (
            <button
              key={p.id}
              type="button"
              aria-pressed={p === pair}
              onClick={() => {
                setPair(p);
                setSplit(50);
              }}
              className="group text-left"
            >
              <span className="block aspect-square overflow-hidden rounded-md opacity-60 outline-2 outline-offset-2 outline-transparent transition-opacity group-hover:opacity-100 group-aria-pressed:opacity-100 group-aria-pressed:outline-s-brand">
                <Photo name={`after-${p.id}`} alt="" width={960} height={1200} sizes="160px" />
              </span>
              <span className="mt-2.5 block font-medium text-s-muted group-aria-pressed:text-s-ink">
                {p.label}
              </span>
            </button>
          ))}
        </div>
      </div>
      <figure>
        <div
          className="relative aspect-[4/5] max-h-[44rem] w-full touch-pan-y select-none overflow-hidden rounded-lg bg-s-card has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-4 has-[:focus-visible]:outline-[var(--r-focus)]"
          style={{ "--split": `${split}%` } as React.CSSProperties}
        >
          <Photo {...photo} name={`after-${pair.id}`} alt={`${pair.label} after detailing`} />
          <div className="absolute inset-0 [clip-path:inset(0_calc(100%-var(--split))_0_0)]">
            <Photo {...photo} name={`before-${pair.id}`} alt={`${pair.label} before detailing`} />
          </div>
          <span className="absolute left-3 top-3 rounded-md bg-black/75 px-3 py-1.5 text-sm font-semibold">
            Before
          </span>
          <span className="absolute right-3 top-3 rounded-md bg-s-brand px-3 py-1.5 text-sm font-semibold text-s-on-brand">
            After
          </span>
          <span
            aria-hidden
            className="pointer-events-none absolute inset-y-0 left-[var(--split)] w-0.5 -translate-x-1/2 bg-white"
          >
            <span className="absolute top-1/2 left-1/2 grid size-12 -translate-1/2 place-items-center rounded-full bg-white text-black">
              <ChevronsLeftRight className="size-6" />
            </span>
          </span>
          <input
            type="range"
            min={0}
            max={100}
            value={split}
            onChange={(e) => setSplit(Number(e.target.value))}
            aria-label={`Before and after: ${pair.label}`}
            aria-valuetext={`${split}% before`}
            className="absolute inset-0 size-full cursor-ew-resize touch-pan-y opacity-0"
          />
        </div>
        <figcaption className="mt-3 text-base text-s-muted">{pair.car}</figcaption>
      </figure>
    </div>
  );
}
