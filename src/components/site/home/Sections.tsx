import { Link } from "@tanstack/react-router";
import { motion, useScroll, useTransform } from "motion/react";
import {
  ArrowRight,
  ArrowUpRight,
  BadgeCheck,
  CalendarClock,
  Car,
  Instagram,
  ClipboardCheck,
  Lightbulb,
  Receipt,
  ShieldCheck,
  Sparkles,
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
import { FadeUp, Img, ScrollWords, TextReveal } from "../anim";

/** Catalog slugs come from the database; unknown slugs fall back to a generic photo. */
const SERVICE_IMAGES: Record<string, string> = {
  "express-detail": "photo-foam-wash",
  "executive-detail": "gallery-supra",
  "ceramic-coating": "gallery-corvette",
  "paint-correction": "gallery-rs5",
  "odor-removal": "gallery-modely",
};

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

const MARQUEE = [
  "Mobile detailing",
  "Express detail",
  "Executive detail",
  "Ceramic coating",
  "Paint correction",
  "Odor removal",
  "Headlight restoration",
];

export function Marquee() {
  const row = [...MARQUEE, ...MARQUEE];
  return (
    <div className="mt-20 overflow-hidden border-y border-s-line py-6 sm:mt-24" aria-hidden>
      <div className="flex w-max animate-marquee gap-10">
        {row.map((t, i) => (
          <span
            key={i}
            className="flex items-center gap-10 whitespace-nowrap text-3xl font-extrabold tracking-tight sm:text-5xl"
          >
            {t}
            <Sparkles className="size-6 text-s-brand sm:size-8" />
          </span>
        ))}
      </div>
    </div>
  );
}

export function Statement() {
  return (
    <section aria-label="Our approach" className="px-5 py-24 sm:px-8 sm:py-36">
      <div className="mx-auto max-w-5xl">
        <ScrollWords
          className="text-[clamp(1.7rem,3.6vw,3.1rem)] font-bold leading-[1.18] tracking-tight"
          text={`${BRAND.tagline} Every car, SUV and truck gets the same attention to detail — at your home or work anywhere in Orange County, finished until you can see your reflection in it.`}
        />
      </div>
    </section>
  );
}

export function Services() {
  const catalog = useServiceCatalog().slice(0, 6);
  return (
    <section id="services" aria-labelledby="services-title" className="px-5 pb-24 sm:px-8 sm:pb-32">
      <div className="mx-auto max-w-6xl">
        <SectionHead
          id="services-title"
          eyebrow="Services"
          title="Every detail, *on point.*"
          intro="Sedan prices shown. SUVs and trucks are priced by size when you book, and specialty work starts at the listed price."
        />
        <ul className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {catalog.map((s, i) => (
            <FadeUp
              as="li"
              key={s.slug}
              delay={(i % 3) * 0.08}
              className="group flex h-full flex-col overflow-hidden rounded-[28px] border border-s-line bg-s-card transition-shadow duration-500 hover:shadow-2xl"
            >
              <div className="aspect-[4/3] overflow-hidden">
                <Img
                  name={SERVICE_IMAGES[s.slug] ?? "photo-splash"}
                  alt=""
                  sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                  className="h-full w-full object-cover transition-transform duration-[1.2s] ease-out group-hover:scale-105"
                />
              </div>
              <div className="flex flex-1 flex-col p-6">
                <h3 className="text-xl font-extrabold">{s.name}</h3>
                <p className="mt-2 flex-1 text-s-muted">{s.short}</p>
                <div className="mt-6 flex items-center justify-between border-t border-s-line pt-5">
                  <p className="text-sm text-s-muted">
                    From{" "}
                    <span className="text-lg font-extrabold text-s-ink">{money(s.priceFrom)}</span>{" "}
                    · ~{s.durationHours}h
                  </p>
                  <Link
                    to="/book"
                    search={{ service: s.slug }}
                    className="grid size-11 place-items-center rounded-full bg-s-solid text-s-on-solid transition-transform duration-300 group-hover:rotate-45"
                    aria-label={`Book ${s.name}`}
                  >
                    <ArrowUpRight className="size-5" aria-hidden />
                  </Link>
                </div>
              </div>
            </FadeUp>
          ))}
        </ul>
      </div>
    </section>
  );
}

const STEPS = [
  {
    Icon: Car,
    title: "Choose your vehicle",
    text: "Sedan, SUV or truck — pricing follows the size of your vehicle, just like our menu.",
  },
  {
    Icon: ClipboardCheck,
    title: "Pick your services",
    text: "Express or Executive, plus add-ons like pet hair or headlight restoration. Your total updates as you go.",
  },
  {
    Icon: CalendarClock,
    title: "Choose a date & time",
    text: "Only genuinely open slots are shown, so there is no back-and-forth.",
  },
  {
    Icon: BadgeCheck,
    title: "Confirm — we handle the rest",
    text: `Your request goes straight to ${BRAND.productName}, who confirms and then comes to you.`,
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
              text="From booking to *your driveway.*"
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
              className="relative rounded-[28px] border border-s-line bg-s-card p-7 sm:p-8"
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
  { img: "gallery-corvette", label: "Ceramic coating" },
  { img: "gallery-rs5", label: "Paint correction" },
  { img: "gallery-supra", label: "Executive interior" },
  { img: "gallery-c63", label: "Executive detail" },
  { img: "gallery-911", label: "Exterior gloss" },
  { img: "gallery-rangerover", label: "SUV detail" },
  { img: "gallery-modely", label: "Express detail" },
];

/** Pinned section: vertical scroll drives the gallery sideways. */
export function Results() {
  const ref = useRef<HTMLElement>(null);
  const track = useRef<HTMLDivElement>(null);
  const [distance, setDistance] = useState(0);
  useEffect(() => {
    const measure = () =>
      setDistance(Math.max(0, (track.current?.scrollWidth ?? 0) - window.innerWidth));
    measure();
    window.addEventListener("resize", measure);
    return () => window.removeEventListener("resize", measure);
  }, []);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });
  const x = useTransform(scrollYProgress, [0, 1], [0, -distance]);

  return (
    <section
      ref={ref}
      id="results"
      aria-labelledby="results-title"
      style={{ height: `calc(100vh + ${distance}px)` }}
      className="relative"
    >
      <div className="sticky top-0 flex h-screen flex-col justify-center overflow-hidden py-24">
        <div className="mx-auto w-full max-w-6xl px-5 sm:px-8">
          <SectionHead
            id="results-title"
            eyebrow="Results"
            title="Finishes worth a *second* look."
          />
        </div>
        <motion.div
          ref={track}
          style={{ x }}
          className="mt-10 flex w-max gap-4 px-5 sm:gap-6 sm:px-8 lg:px-[max(2rem,calc((100vw-72rem)/2))]"
        >
          {RESULTS.map((r) => (
            <figure
              key={r.img}
              className="relative aspect-[4/5] w-[76vw] shrink-0 overflow-hidden rounded-[28px] sm:h-[min(56vh,540px)] sm:w-auto"
            >
              <Img
                name={r.img}
                alt={`${r.label} example`}
                sizes="(min-width: 640px) 34vw, 76vw"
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

export function InstagramPosts() {
  return (
    <section
      id="instagram"
      aria-labelledby="instagram-title"
      className="px-5 py-24 sm:px-8 sm:py-32"
    >
      <div className="mx-auto max-w-6xl">
        <SectionHead
          id="instagram-title"
          eyebrow={`Instagram · ${BRAND.instagram.handle}`}
          title="On point, *every* time."
          intro={`Latest work from ${BRAND.productName} in ${BRAND.location}. ${BRAND.bookingMethod}.`}
        />
        {BRAND.instagram.featuredPosts.length === 0 && (
          <FadeUp className="mt-12">
            <a
              href={BRAND.instagram.url}
              target="_blank"
              rel="noopener noreferrer"
              className="group grid overflow-hidden rounded-[28px] border border-s-line bg-black text-white sm:grid-cols-[minmax(0,1.2fr)_minmax(0,1fr)]"
            >
              <img
                src={BRAND.logo.fullSmall}
                alt={`${BRAND.productName} logo`}
                width={640}
                height={427}
                loading="lazy"
                decoding="async"
                className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.03]"
              />
              <div className="flex flex-col justify-center gap-4 p-8 sm:p-10">
                <Instagram className="size-7 text-s-brand" aria-hidden />
                <p className="text-2xl font-extrabold">{BRAND.instagram.handle}</p>
                <p className="text-white/75">
                  Before-and-afters, specials and open spots are posted on Instagram first.{" "}
                  {BRAND.bookingMethod}.
                </p>
                <span className="inline-flex items-center gap-2 font-bold text-s-brand">
                  View profile <ArrowUpRight className="size-4" aria-hidden />
                </span>
              </div>
            </a>
          </FadeUp>
        )}
        <ul className="mt-12 grid gap-6 empty:hidden sm:grid-cols-2 lg:grid-cols-3">
          {BRAND.instagram.featuredPosts.map((p, i) => (
            <FadeUp as="li" key={p.code} delay={i * 0.08}>
              <div className="overflow-hidden rounded-[24px] border border-s-line bg-white">
                <iframe
                  src={`https://www.instagram.com/p/${p.code}/embed`}
                  title={`Instagram post: ${p.label}`}
                  loading="lazy"
                  className="block h-[620px] w-full border-0"
                  allow="encrypted-media"
                />
              </div>
            </FadeUp>
          ))}
        </ul>
        <FadeUp className="mt-10 flex flex-wrap justify-center gap-3">
          <a
            href={BRAND.instagram.url}
            target="_blank"
            rel="noopener noreferrer"
            className="s-btn s-btn-brand"
          >
            <Instagram aria-hidden /> Follow {BRAND.instagram.handle}
          </a>
        </FadeUp>
      </div>
    </section>
  );
}

const BENEFITS = [
  {
    Icon: ShieldCheck,
    title: "We come to you",
    text: "Fully mobile across Orange County. Your car gets detailed while you work or relax at home.",
  },
  {
    Icon: Lightbulb,
    title: "Inspected under light",
    text: "Every panel is checked before your vehicle is handed back.",
  },
  {
    Icon: Receipt,
    title: "Menu pricing",
    text: "Sedan, SUV and truck prices are posted up front. Specialty work is confirmed after inspection.",
  },
  {
    Icon: CalendarClock,
    title: "Book in minutes",
    text: `${BRAND.bookingMethod} on Instagram (${BRAND.instagram.handle}) or pick an open time online.`,
  },
];

export function Benefits() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], ["-8%", "8%"]);
  return (
    <section id="about" aria-labelledby="benefits-title" className="px-3 py-24 sm:px-5 sm:py-32">
      <div
        ref={ref}
        className="relative mx-auto max-w-7xl overflow-hidden rounded-[28px] px-5 py-20 sm:rounded-[40px] sm:px-12 sm:py-28"
      >
        <motion.div style={{ y }} className="absolute inset-x-0 -inset-y-[10%]">
          <Img name="gallery-911" alt="" className="h-full w-full object-cover" />
        </motion.div>
        <div className="absolute inset-0 bg-gradient-to-b from-black/55 via-black/25 to-black/50" />
        <div className="relative">
          <p className="s-eyebrow !text-white">Why owners choose us</p>
          <div id="benefits-title">
            <TextReveal
              text="We don't cut corners. We *clean* them."
              className="mt-4 max-w-2xl text-[clamp(2.1rem,4.6vw,3.75rem)] font-extrabold leading-[1.02] text-white"
            />
          </div>
          <ul className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {BENEFITS.map(({ Icon, title, text }, i) => (
              <FadeUp
                as="li"
                key={title}
                delay={i * 0.08}
                className="glass h-full rounded-[24px] p-6 [--s-glass:color-mix(in_oklab,var(--s-card)_82%,transparent)] transition-transform duration-500 hover:-translate-y-1"
              >
                <Icon className="size-6 text-s-brand" aria-hidden />
                <h3 className="mt-5 text-lg font-extrabold">{title}</h3>
                <p className="mt-2 text-[15px] text-s-muted">{text}</p>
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
              text="Questions, *answered.*"
              className="mt-4 text-[clamp(2.1rem,4.6vw,3.75rem)] font-extrabold leading-[1.02]"
            />
          </div>
          <FadeUp delay={0.15}>
            <p className="mt-6 max-w-sm text-lg text-s-muted">
              Anything else? DM {BRAND.instagram.handle} on Instagram or add a note when you book.
            </p>
          </FadeUp>
        </div>
        <FadeUp delay={0.1}>
          <Accordion
            type="single"
            collapsible
            className="rounded-[28px] border border-s-line bg-s-card px-6 sm:px-8"
          >
            {FAQ.map((f, i) => (
              <AccordionItem key={f.q} value={`q${i}`} className="border-s-line last:border-b-0">
                <AccordionTrigger className="py-6 text-left text-lg font-bold hover:no-underline">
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
      <div className="relative mx-auto max-w-7xl overflow-hidden rounded-[28px] px-6 py-24 text-center sm:rounded-[40px] sm:py-32">
        <Img name="gallery-c63" alt="" className="absolute inset-0 h-full w-full object-cover" />
        <div className="absolute inset-0 bg-black/60" />
        <div className="relative">
          <div id="cta-title">
            <TextReveal
              text="Ready when *you* are."
              className="mx-auto max-w-3xl text-[clamp(2.4rem,6vw,5rem)] font-extrabold leading-[1] text-white"
            />
          </div>
          <FadeUp delay={0.2}>
            <p className="mx-auto mt-6 max-w-md text-lg text-white/80">
              Mobile detailing across {BRAND.location}. {BRAND.bookingMethod} on Instagram, or book
              online in about two minutes.
            </p>
            <div className="mt-9 flex flex-wrap justify-center gap-3">
              <a
                href={BRAND.instagram.url}
                target="_blank"
                rel="noopener noreferrer"
                className="s-btn s-btn-brand"
              >
                <Instagram aria-hidden /> {BRAND.bookingMethod}
              </a>
              <Link to="/book" className="s-btn s-btn-ghost !border-white/30 !text-white">
                Book online <ArrowRight aria-hidden />
              </Link>
            </div>
          </FadeUp>
        </div>
      </div>
    </section>
  );
}
