import { Link } from "@tanstack/react-router";
import { AnimatePresence, motion } from "motion/react";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { useState } from "react";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { useServiceCatalog } from "@/lib/catalog";
import { money } from "@/lib/format";
import { FAQ } from "@/lib/knowledge";
import { cn } from "@/lib/utils";
import { ease, FadeUp, Img, TextReveal } from "../anim";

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
          <TextReveal text={title} className="display mt-5 text-[clamp(1.6rem,3vw,2.6rem)]" />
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
                  <h3 className="text-[clamp(1.4rem,2.2vw,1.9rem)] font-extrabold leading-tight">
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
              className="display mt-5 text-[clamp(1.6rem,3vw,2.6rem)]"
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
