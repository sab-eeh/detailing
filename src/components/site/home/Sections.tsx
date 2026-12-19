import { Link } from "@tanstack/react-router";
import { AnimatePresence, motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import {
  ArrowRight,
  ArrowUpRight,
  BadgeCheck,
  CalendarClock,
  Car,
  ClipboardCheck,
  Lightbulb,
  Receipt,
  ShieldCheck,
} from "lucide-react";
import { useEffect, useRef, useState } from "react";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { BRAND } from "@/lib/brand";
import { useServiceCatalog } from "@/lib/catalog";
import { money } from "@/lib/format";
import { FAQ } from "@/lib/knowledge";
import { cn } from "@/lib/utils";
import { ease, FadeUp, Img, ScrollWords, TextReveal } from "../anim";

/** Catalog slugs are owner-defined in the database, so match on keywords; first hit wins. */
const SERVICE_IMAGES: [RegExp, string][] = [
  [/ceramic|coating/, "photo-splash"],
  [/correction|polish/, "gallery-rs5"],
  [/film|ppf|protection/, "photo-ppf"],
  [/interior|odor|odour|upholstery/, "gallery-supra"],
  [/express|maintenance|wash/, "photo-foam-wash"],
  [/fleet/, "gallery-modely"],
  [/executive|full|premium/, "gallery-911"],
];
const serviceImage = (slug: string) =>
  SERVICE_IMAGES.find(([re]) => re.test(slug))?.[1] ?? "gallery-c63";

function SectionHead({
  eyebrow,
  title,
  intro,
  id,
}: {
  eyebrow: string;
  title: string;
  intro?: string;
  id: string;
}) {
  return (
    <div className="grid gap-6 lg:grid-cols-[1.3fr_1fr] lg:items-end">
      <div>
        <FadeUp>
          <p className="s-eyebrow">{eyebrow}</p>
        </FadeUp>
        <div id={id}>
          <TextReveal
            text={title}
            className="mt-4 text-[clamp(2.1rem,4.6vw,3.75rem)] font-extrabold leading-[1.02]"
          />
        </div>
      </div>
      {intro && (
        <FadeUp delay={0.15}>
          <p className="max-w-md text-lg text-s-muted lg:justify-self-end">{intro}</p>
        </FadeUp>
      )}
    </div>
  );
}

export function Statement() {
  return (
    <section aria-label="Our approach" className="px-5 py-16 sm:px-8 sm:py-24 lg:py-36">
      <div className="mx-auto max-w-5xl">
        <ScrollWords
          className="text-[clamp(1.6rem,3.2vw,2.6rem)] font-medium leading-[1.25] tracking-[-0.02em]"
          text={`${BRAND.tagline} Quick, affordable, quality results. Every ride gets the care it deserves, finished until you can see your reflection in it.`}
        />
      </div>
    </section>
  );
}

/** Service selector: pick from the numbered list, the preview card swaps in place. Fits one screen. */
export function Services() {
  const catalog = useServiceCatalog().slice(0, 6);
  const [active, setActive] = useState(0);
  const s = catalog[Math.min(active, catalog.length - 1)];
  if (!s) return null;
  return (
    <section id="services" aria-labelledby="services-title" className="px-5 pb-24 sm:px-8 sm:pb-32">
      <div className="mx-auto max-w-6xl">
        <SectionHead
          id="services-title"
          eyebrow="Services"
          title="Services priced for your vehicle."
          intro="Starting prices shown for a sedan. Your total adjusts to vehicle size when you book."
        />
        <div className="mt-14 grid gap-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)] lg:gap-10">
          {/* Preview card: image crossfades, details slide in. */}
          <FadeUp className="lg:order-2">
            <div
              id="service-preview"
              aria-live="polite"
              className="relative aspect-[4/5] overflow-hidden min-[480px]:aspect-[4/3] sm:aspect-[16/10] rounded-[28px] bg-black text-white shadow-[0_40px_90px_-40px_rgb(0_0_0/0.55)] lg:aspect-[4/5]"
            >
              <AnimatePresence initial={false}>
                <motion.div
                  key={s.slug}
                  className="absolute inset-0"
                  initial={{ opacity: 0, scale: 1.08 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.8, ease }}
                >
                  <Img
                    name={serviceImage(s.slug)}
                    alt=""
                    sizes="(min-width: 1024px) 50vw, 100vw"
                    className="h-full w-full object-cover"
                  />
                </motion.div>
              </AnimatePresence>
              <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/20 to-transparent" />
              <span className="glass absolute left-5 top-5 rounded-full px-3.5 py-1.5 text-sm font-bold text-s-ink">
                ~{s.durationHours}h in the studio
              </span>
              <AnimatePresence mode="wait" initial={false}>
                <motion.div
                  key={s.slug}
                  className="absolute inset-x-5 bottom-5 sm:inset-x-7 sm:bottom-7"
                  initial={{ opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.45, ease }}
                >
                  <h3 className="text-[clamp(1.6rem,3vw,2.4rem)] font-extrabold leading-tight">
                    {s.name}
                  </h3>
                  <p className="mt-2 max-w-md text-white/80 max-sm:line-clamp-2">{s.short}</p>
                  <div className="mt-5 flex flex-wrap items-center gap-3">
                    <Link
                      to="/book"
                      search={{ service: s.slug }}
                      className="s-btn bg-white px-6 text-[#111] hover:bg-white/90"
                    >
                      <span className="sm:hidden">Book now</span>
                      <span className="max-sm:hidden">Book {s.name}</span>
                      <ArrowRight aria-hidden />
                    </Link>
                    <p className="text-sm text-white/75">
                      From{" "}
                      <span className="text-xl font-extrabold text-white">
                        {money(s.priceFrom)}
                      </span>
                    </p>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </FadeUp>

          {/* Numbered list: hover, focus or tap selects. */}
          <ul className="flex flex-col lg:order-1 lg:justify-center">
            {catalog.map((c, i) => {
              const on = c.slug === s.slug;
              return (
                <FadeUp as="li" key={c.slug} delay={i * 0.06}>
                  <button
                    type="button"
                    aria-pressed={on}
                    aria-controls="service-preview"
                    onClick={() => {
                      setActive(i);
                      // Phones/tablets: preview sits above the list, so bring it back into view.
                      if (!window.matchMedia("(min-width: 1024px)").matches)
                        document
                          .getElementById("service-preview")
                          ?.scrollIntoView({ behavior: "smooth", block: "nearest" });
                    }}
                    onMouseEnter={() => setActive(i)}
                    onFocus={() => setActive(i)}
                    className={cn(
                      "group relative flex w-full items-center gap-4 border-b border-s-line px-4 py-4 text-left transition-colors sm:gap-6 sm:py-5",
                      on ? "text-s-ink" : "text-s-muted hover:text-s-ink",
                    )}
                  >
                    {on && (
                      <motion.span
                        layoutId="service-active"
                        className="absolute inset-0 -z-10 rounded-2xl bg-s-card shadow-lg"
                        transition={{ type: "spring", stiffness: 380, damping: 34 }}
                        aria-hidden
                      />
                    )}
                    <span
                      className={cn(
                        "w-7 text-sm font-bold tabular-nums transition-colors",
                        on ? "text-s-brand" : "",
                      )}
                    >
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <span className="min-w-0 flex-1 text-[clamp(1.05rem,2vw,1.5rem)] font-extrabold leading-snug tracking-[-0.02em]">
                      {c.name}
                    </span>
                    <span className="text-sm font-semibold tabular-nums">{money(c.priceFrom)}</span>
                    <ArrowUpRight
                      className={cn(
                        "size-5 transition-transform duration-300",
                        on ? "rotate-45 text-s-brand" : "opacity-40",
                      )}
                      aria-hidden
                    />
                  </button>
                </FadeUp>
              );
            })}
            <FadeUp delay={0.4}>
              <Link
                to="/services"
                className="mt-6 inline-flex items-center gap-2 px-4 text-sm font-bold text-s-brand hover:underline"
              >
                View all services <ArrowRight className="size-4" aria-hidden />
              </Link>
            </FadeUp>
          </ul>
        </div>
      </div>
    </section>
  );
}

const STEPS = [
  {
    Icon: Car,
    title: "Choose your vehicle",
    text: "Coupe, sedan, SUV or truck — pricing is tailored to the size of your vehicle.",
  },
  {
    Icon: ClipboardCheck,
    title: "Pick your services",
    text: "Combine packages with add-ons. Your total and time update as you choose.",
  },
  {
    Icon: CalendarClock,
    title: "Choose a date & time",
    text: "Only genuinely open slots are shown, so there is no back-and-forth.",
  },
  {
    Icon: BadgeCheck,
    title: "Confirm — we handle the rest",
    text: `Your request goes straight to ${BRAND.productName}, who confirms the appointment with you.`,
  },
];

export function Process() {
  const ref = useRef<HTMLOListElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 0.7", "end 0.6"] });
  return (
    <section
      id="process"
      aria-labelledby="process-title"
      className="bg-s-card-2 px-5 py-24 sm:px-8 sm:py-32"
    >
      <div className="mx-auto grid max-w-6xl gap-14 lg:grid-cols-2">
        <div className="lg:sticky lg:top-36 lg:self-start">
          <FadeUp>
            <p className="s-eyebrow">How it works</p>
          </FadeUp>
          <div id="process-title">
            <TextReveal
              text="From booking to beading water."
              className="mt-4 text-[clamp(2.1rem,4.6vw,3.75rem)] font-extrabold leading-[1.02]"
            />
          </div>
          <FadeUp delay={0.15}>
            <p className="mt-6 max-w-md text-lg text-s-muted">
              Four steps, about two minutes. No account or payment needed to request your time.
            </p>
            <Link to="/book" className="s-btn s-btn-solid mt-8">
              Start booking <ArrowRight aria-hidden />
            </Link>
          </FadeUp>
        </div>
        <ol ref={ref} className="relative space-y-5 pl-8 sm:pl-12">
          <span className="absolute bottom-6 left-3 top-6 w-px bg-s-line sm:left-5" aria-hidden />
          <motion.span
            style={{ scaleY: scrollYProgress }}
            className="absolute bottom-6 left-3 top-6 w-px origin-top bg-s-brand sm:left-5"
            aria-hidden
          />
          {STEPS.map(({ Icon, title, text }, i) => (
            <FadeUp
              as="li"
              key={title}
              delay={0.05}
              className="relative rounded-[20px] border border-s-line bg-s-card p-7 sm:p-8"
            >
              <span
                className="absolute -left-[2.15rem] top-9 size-3 rounded-full border-2 border-s-brand bg-s-bg sm:-left-[2.65rem]"
                aria-hidden
              />
              <div className="flex items-center justify-between">
                <span className="text-sm font-extrabold text-s-brand">0{i + 1}</span>
                <Icon className="size-6 text-s-muted" aria-hidden />
              </div>
              <h3 className="mt-6 text-2xl font-extrabold">{title}</h3>
              <p className="mt-2 text-s-muted">{text}</p>
            </FadeUp>
          ))}
        </ol>
      </div>
    </section>
  );
}

const RESULTS = [
  { img: "photo-foam-wash", label: "Hand wash" },
  { img: "hero", label: "Ceramic coating" },
  { img: "gallery-rangerover", label: "Paint protection film" },
  { img: "gallery-supra", label: "Interior detailing" },
  { img: "gallery-911", label: "Exterior enhancement" },
  { img: "gallery-c63", label: "Gloss enhancement" },
  { img: "gallery-modely", label: "Full detail" },
];

/** Large screens: vertical scroll drives the gallery sideways. Touch and reduced motion: native swipe. */
export function Results() {
  const ref = useRef<HTMLElement>(null);
  const track = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const [pinned, setPinned] = useState(false);
  const [distance, setDistance] = useState(0);
  useEffect(() => {
    const mql = window.matchMedia("(min-width: 1024px) and (pointer: fine)");
    const measure = () => {
      const on = mql.matches && !reduce;
      setPinned(on);
      setDistance(on ? Math.max(0, (track.current?.scrollWidth ?? 0) - window.innerWidth) : 0);
    };
    measure();
    mql.addEventListener("change", measure);
    window.addEventListener("resize", measure);
    return () => {
      mql.removeEventListener("change", measure);
      window.removeEventListener("resize", measure);
    };
  }, [reduce]);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });
  const x = useTransform(scrollYProgress, [0, 1], [0, -distance]);

  return (
    <section
      ref={ref}
      id="results"
      aria-labelledby="results-title"
      style={pinned ? { height: `calc(100svh + ${distance}px)` } : undefined}
      className={cn("relative", !pinned && "py-24 sm:py-32")}
    >
      <div
        className={cn(
          pinned && "sticky top-0 flex h-[100svh] flex-col justify-center overflow-hidden py-24",
        )}
      >
        <div className="mx-auto w-full max-w-6xl px-5 sm:px-8">
          <SectionHead
            id="results-title"
            eyebrow="Results"
            title="Recent finishes from the studio."
          />
        </div>
        <motion.div
          ref={track}
          style={pinned ? { x } : undefined}
          className={cn(
            "mt-10 flex gap-4 px-5 sm:gap-6 sm:px-8 lg:px-[max(2rem,calc((100vw-72rem)/2))]",
            pinned
              ? "w-max"
              : "snap-x snap-mandatory scroll-px-5 overflow-x-auto overscroll-x-contain pb-2 [scrollbar-width:none] sm:scroll-px-8 [&::-webkit-scrollbar]:hidden",
          )}
        >
          {RESULTS.map((r) => (
            <figure
              key={r.img}
              className="group relative aspect-[4/5] w-[76vw] shrink-0 snap-start overflow-hidden rounded-[22px] sm:w-[44vw] lg:h-[min(56svh,540px)] lg:w-auto"
            >
              <Img
                name={r.img}
                alt={`${r.label} example`}
                sizes="(min-width: 1024px) 34vw, (min-width: 640px) 44vw, 76vw"
                className="h-full w-full object-cover"
              />
              <figcaption className="glass absolute bottom-4 left-4 rounded-full px-4 py-2 text-sm font-bold">
                {r.label}
              </figcaption>
            </figure>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

const BENEFITS = [
  {
    Icon: ShieldCheck,
    title: "Paint-safe process",
    text: "pH-balanced products, two-bucket washes and measured paint before any polishing.",
  },
  {
    Icon: Lightbulb,
    title: "Inspected under light",
    text: "Every panel is checked before your vehicle is handed back.",
  },
  {
    Icon: Receipt,
    title: "Clear pricing",
    text: "See your total before you book. Final price is confirmed after inspection.",
  },
  {
    Icon: CalendarClock,
    title: "Book in minutes",
    text: "Pick an open time online in about two minutes.",
  },
];

export function Benefits() {
  return (
    <section id="about" aria-labelledby="benefits-title" className="px-5 py-24 sm:px-8 sm:py-32">
      <div className="mx-auto grid max-w-6xl gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)] lg:items-center lg:gap-16">
        <FadeUp className="overflow-hidden rounded-[20px]">
          <Img
            name="gallery-911"
            alt="Silver coupe with freshly corrected paint under studio lights"
            className="aspect-[4/5] w-full object-cover object-[50%_60%] max-lg:aspect-[16/10]"
          />
        </FadeUp>
        <div>
          <FadeUp>
            <p className="s-eyebrow">Why owners choose us</p>
            <h2
              id="benefits-title"
              className="mt-4 max-w-xl text-[clamp(2rem,4vw,3.25rem)] text-s-ink"
            >
              Care you can see in the reflection.
            </h2>
          </FadeUp>
          <ul className="mt-10 grid gap-x-8 gap-y-8 sm:grid-cols-2">
            {BENEFITS.map(({ Icon, title, text }, i) => (
              <FadeUp as="li" key={title} delay={i * 0.06} className="border-t border-s-line pt-5">
                <Icon className="size-5 text-s-brand" aria-hidden />
                <h3 className="mt-4 text-lg text-s-ink">{title}</h3>
                <p className="mt-1.5 text-[15px] leading-relaxed text-s-muted">{text}</p>
              </FadeUp>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

export function Faq() {
  return (
    <section id="faq" aria-labelledby="faq-title" className="px-5 pb-24 sm:px-8 sm:pb-32">
      <div className="mx-auto grid max-w-6xl gap-12 lg:grid-cols-[1fr_1.3fr]">
        <div>
          <FadeUp>
            <p className="s-eyebrow">FAQ</p>
          </FadeUp>
          <div id="faq-title">
            <TextReveal
              text="Common questions"
              className="mt-4 text-[clamp(2.1rem,4.6vw,3.75rem)] font-extrabold leading-[1.02]"
            />
          </div>
          <FadeUp delay={0.15}>
            <p className="mt-6 max-w-sm text-lg text-s-muted">
              Anything else? Add a note when you book.
            </p>
          </FadeUp>
        </div>
        <FadeUp delay={0.1}>
          <Accordion
            type="single"
            collapsible
            className="rounded-[20px] border border-s-line bg-s-card px-5 sm:px-8"
          >
            {FAQ.map((f, i) => (
              <AccordionItem key={f.q} value={`q${i}`} className="border-s-line last:border-b-0">
                <AccordionTrigger className="gap-3 py-5 text-left text-base font-bold hover:no-underline sm:py-6 sm:text-lg">
                  {f.q}
                </AccordionTrigger>
                <AccordionContent className="pb-6 text-base text-s-muted">{f.a}</AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </FadeUp>
      </div>
    </section>
  );
}

export function FinalCta() {
  return (
    <section aria-labelledby="cta-title" className="px-3 pb-20 sm:px-5">
      <div className="relative mx-auto max-w-7xl overflow-hidden rounded-[20px] px-6 py-24 text-center sm:rounded-[28px] sm:py-32">
        <Img name="gallery-c63" alt="" className="absolute inset-0 h-full w-full object-cover" />
        <div className="absolute inset-0 bg-black/60" />
        <div className="relative">
          <div id="cta-title">
            <TextReveal
              text="Ready when your car is."
              className="mx-auto max-w-3xl text-[clamp(2.4rem,6vw,5rem)] font-extrabold leading-[1] text-white"
            />
          </div>
          <FadeUp delay={0.2}>
            <p className="mx-auto mt-6 max-w-md text-lg text-white/80">
              {BRAND.tagline} Book online in about two minutes.
            </p>
            <div className="mt-9 flex flex-wrap justify-center gap-3">
              <Link to="/book" className="s-btn s-btn-brand">
                Book online <ArrowRight aria-hidden />
              </Link>
            </div>
          </FadeUp>
        </div>
      </div>
    </section>
  );
}
