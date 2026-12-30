import { Link } from "@tanstack/react-router";
import { ArrowRight, Droplets, Star } from "lucide-react";
import { useCallback, useEffect, useRef, useState } from "react";
import { BRAND, MESSAGE } from "@/lib/brand";
import { cn } from "@/lib/utils";
import { TextReveal } from "../anim";

type Pt = { x: number; y: number };
/** First pass over the hood and door, in fractions of the car, so visitors see what to do. */
const DEMO: Pt[] = [
  { x: 0.12, y: 0.52 },
  { x: 0.3, y: 0.4 },
  { x: 0.5, y: 0.44 },
  { x: 0.4, y: 0.62 },
  { x: 0.24, y: 0.6 },
];
/** Share of the foam that has to go before the rest rinses off by itself. */
const DONE_AT = 0.62;

/**
 * The business's own car, covered in foam, over the business's own lettering. The pointer (or a
 * finger) carries their glove and cloth and wipes the foam off a canvas to show the clean car.
 */
export function FoamHero() {
  const foam = BRAND.foam!;
  const stage = useRef<HTMLDivElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  const hand = useRef<HTMLImageElement>(null);
  const img = useRef<HTMLImageElement | null>(null);
  const last = useRef<Pt | null>(null);
  const total = useRef(0);
  const strokes = useRef(0);
  const touched = useRef(false);
  const [state, setState] = useState<"loading" | "foam" | "clean">("loading");

  const lather = useCallback(() => {
    const c = canvas.current;
    const i = img.current;
    if (!c || !i || !c.clientWidth) return;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    c.width = Math.min(Math.round(c.clientWidth * dpr), i.naturalWidth);
    c.height = Math.round((c.width * i.naturalHeight) / i.naturalWidth);
    c.getContext("2d")?.drawImage(i, 0, 0, c.width, c.height);
    last.current = null;
    total.current = 0;
    setState("foam");
  }, []);

  /** Rough share of foam left, read from a thumbnail so it stays cheap. */
  const left = useCallback(() => {
    const c = canvas.current;
    if (!c) return 1;
    const t = document.createElement("canvas");
    t.width = 64;
    t.height = 36;
    const x = t.getContext("2d", { willReadFrequently: true });
    if (!x) return 1;
    x.drawImage(c, 0, 0, 64, 36);
    const d = x.getImageData(0, 0, 64, 36).data;
    let sum = 0;
    for (let i = 3; i < d.length; i += 4) sum += d[i]!;
    if (!total.current) total.current = sum;
    return sum / total.current;
  }, []);

  const wipe = useCallback(
    (p: Pt) => {
      const c = canvas.current;
      const x = c?.getContext("2d");
      if (!c || !x) return;
      if (!total.current) left();
      const to = { x: p.x * c.width, y: p.y * c.height };
      const from = last.current ?? to;
      last.current = to;
      const r = c.width * 0.062;
      const steps = Math.max(1, Math.ceil(Math.hypot(to.x - from.x, to.y - from.y) / (r * 0.3)));
      x.globalCompositeOperation = "destination-out";
      for (let i = 1; i <= steps; i++) {
        const cx = from.x + ((to.x - from.x) * i) / steps;
        const cy = from.y + ((to.y - from.y) * i) / steps;
        const g = x.createRadialGradient(cx, cy, r * 0.45, cx, cy, r);
        g.addColorStop(0, "rgb(0 0 0 / 0.9)");
        g.addColorStop(1, "transparent");
        x.fillStyle = g;
        x.fillRect(cx - r, cy - r, r * 2, r * 2);
      }
      x.globalCompositeOperation = "source-over";
      if (hand.current) {
        hand.current.style.opacity = "1";
        hand.current.style.left = `${p.x * 100}%`;
        hand.current.style.top = `${p.y * 100}%`;
      }
      if (++strokes.current % 12 === 0 && left() < 1 - DONE_AT) setState("clean");
    },
    [left],
  );

  const lift = () => {
    last.current = null;
    if (hand.current) hand.current.style.opacity = "0";
  };

  useEffect(() => {
    let frame = 0;
    let timer: ReturnType<typeof setTimeout>;
    const i = new Image();
    i.src = matchMedia("(max-width: 767px)").matches
      ? `${foam.foamed}-1200.webp`
      : `${foam.foamed}.webp`;
    i.onload = () => {
      img.current = i;
      lather();
      if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
      timer = setTimeout(() => {
        const t0 = performance.now();
        const run = (now: number) => {
          if (touched.current) return;
          const t = Math.min((now - t0) / 1900, 1);
          const e = (t < 0.5 ? 2 * t * t : 1 - (2 - 2 * t) ** 2 / 2) * (DEMO.length - 1);
          const k = Math.min(Math.floor(e), DEMO.length - 2);
          const a = DEMO[k]!;
          const b = DEMO[k + 1]!;
          wipe({ x: a.x + (b.x - a.x) * (e - k), y: a.y + (b.y - a.y) * (e - k) });
          // The hand stays on the hood afterwards, as the invitation to take over.
          if (t < 1) frame = requestAnimationFrame(run);
          else last.current = null;
        };
        frame = requestAnimationFrame(run);
      }, 900);
    };
    return () => {
      i.onload = null;
      clearTimeout(timer);
      cancelAnimationFrame(frame);
    };
  }, [foam.foamed, lather, wipe]);

  const onMove = (e: React.PointerEvent) => {
    // A mouse wipes by moving; a finger has to be down, and vertical swipes still scroll the page.
    if (state !== "foam" || (e.pointerType !== "mouse" && !e.buttons)) return;
    if (!touched.current) {
      touched.current = true;
      last.current = null;
    }
    const r = stage.current!.getBoundingClientRect();
    wipe({ x: (e.clientX - r.left) / r.width, y: (e.clientY - r.top) / r.height });
  };

  const clean = state === "clean";
  return (
    <section
      id="top"
      aria-labelledby="hero-title"
      className="foam-hero relative isolate flex min-h-[100svh] flex-col overflow-hidden text-s-ink"
    >
      <div className="relative min-h-[300px] flex-1">
        <div className="foam-stage absolute inset-0">
          <svg viewBox={foam.word.viewBox} aria-hidden className="foam-word">
            <use href={`${BRAND.logo.sprite}#${foam.word.id}`} />
          </svg>
          <div
            ref={stage}
            onPointerDown={onMove}
            onPointerMove={onMove}
            onPointerUp={(e) => e.pointerType !== "mouse" && lift()}
            onPointerCancel={lift}
            onPointerLeave={() => touched.current && lift()}
            className={cn("foam-car", state === "foam" && "cursor-none")}
          >
            <img
              src={`${foam.clean}.webp`}
              srcSet={`${foam.clean}-1200.webp 1200w, ${foam.clean}.webp 2400w`}
              sizes="(max-width: 767px) 118vw, 72vw"
              alt={foam.alt}
              draggable={false}
              fetchPriority="high"
              className="absolute inset-0 size-full"
            />
            {/* Until the script runs, the foamed photo stands in for the canvas. */}
            {state === "loading" && (
              <img
                src={`${foam.foamed}-1200.webp`}
                alt=""
                fetchPriority="high"
                className="absolute inset-0 size-full"
              />
            )}
            <canvas
              ref={canvas}
              aria-hidden
              className={cn(
                "absolute inset-0 size-full transition-[opacity,transform] duration-1000 ease-out-expo",
                clean && "translate-y-3 opacity-0",
                state === "loading" && "opacity-0",
              )}
            />
            <img
              ref={hand}
              src={foam.hand}
              alt=""
              draggable={false}
              className={cn(
                "pointer-events-none absolute w-[24%] max-w-none -translate-x-[62%] -translate-y-[46%] opacity-0 transition-opacity duration-300",
                clean && "!opacity-0",
              )}
            />
          </div>
        </div>
      </div>

      <div className="mx-auto grid w-full max-w-[76rem] gap-x-12 gap-y-6 px-5 pb-28 sm:px-8 xl:px-0 lg:grid-cols-[minmax(0,1.2fr)_minmax(0,1fr)] lg:items-end lg:pb-12">
        <div>
          <div id="hero-title">
            <TextReveal
              as="h1"
              onMount
              delay={0.15}
              text={BRAND.tagline}
              className="display text-[clamp(2.3rem,4.6vw,4.4rem)]"
            />
          </div>
          <p className="mt-3 max-w-lg text-[17px] leading-relaxed text-s-muted sm:text-lg">
            {BRAND.hero.lead}
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-3 lg:justify-end">
          <button
            type="button"
            onClick={() => {
              touched.current = true;
              lift();
              if (clean) lather();
              else setState("clean");
            }}
            className="inline-flex min-h-11 basis-full items-center gap-2 text-left text-[15px] font-semibold text-s-brand lg:justify-end"
          >
            <Droplets className="size-4" aria-hidden />
            <span aria-live="polite">
              {clean ? "Spotless. Foam it again" : "Wipe the foam off, or tap to rinse it"}
            </span>
          </button>
          <Link to="/" hash="booking" className="s-btn s-btn-solid px-7">
            Book a detail <ArrowRight aria-hidden />
          </Link>
          <a {...MESSAGE.link} className="s-btn s-btn-ghost px-6">
            {MESSAGE.short}
          </a>
          {BRAND.reviews && (
            <a
              href={BRAND.reviews.url}
              target="_blank"
              rel="noreferrer"
              className="inline-flex min-h-11 basis-full items-center gap-2 text-[15px] text-s-muted hover:text-s-ink lg:justify-end"
            >
              <Star className="size-4 fill-current" aria-hidden /> {BRAND.reviews.summary}
            </a>
          )}
        </div>
      </div>
    </section>
  );
}
