import { Link } from "@tanstack/react-router";
import { motion, useScroll, useTransform } from "motion/react";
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
import { FadeUp, Img, ScrollWords, TextReveal } from "../anim";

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
    <section aria-label="Our approach" className="px-5 py-24 sm:px-8 sm:py-36">
      <div className="mx-auto max-w-5xl">
        <ScrollWords
          className="text-[clamp(1.6rem,3.2vw,2.6rem)] font-medium leading-[1.25] tracking-[-0.02em]"
          text={`${BRAND.tagline} Quick, affordable, quality results. Every ride gets the care it deserves, finished until you can see your reflection in it.`}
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
          title="Services priced for your vehicle."
          intro="Starting prices shown for a sedan. Your total adjusts to vehicle size when you book."
        />
        <ul className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {catalog.map((s, i) => (
            <FadeUp
              as="li"
              key={s.slug}
              delay={(i % 3) * 0.08}
              className="group flex h-full flex-col overflow-hidden rounded-[20px] border border-s-line bg-s-card transition-shadow duration-500 hover:shadow-2xl"
            >
              <div className="aspect-[4/3] overflow-hidden">
                <Img
                  name={serviceImage(s.slug)}
                  alt=""
                  sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                  className="h-full w-full object-cover"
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
            title="Recent finishes from the studio."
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
              className="group relative aspect-[4/5] w-[76vw] shrink-0 overflow-hidden rounded-[22px] sm:h-[min(56vh,540px)] sm:w-auto"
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
            className="rounded-[20px] border border-s-line bg-s-card px-6 sm:px-8"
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
