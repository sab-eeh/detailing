import { Link } from "@tanstack/react-router";
import * as TabsPrimitive from "@radix-ui/react-tabs";
import { motion, useInView } from "motion/react";
import { ArrowRight, Check, Droplets, Gem, ShieldCheck, Sparkles } from "lucide-react";
import { useRef, useState } from "react";
import { ease, FadeUp, Img } from "../anim";

const INCLUDED = [
  {
    id: "exterior",
    label: "Exterior",
    img: "photo-foam-wash",
    alt: "Detailer hand washing a car covered in snow foam",
    items: [
      "Snow foam pre-wash to lift grit before anything touches the paint",
      "Two-bucket hand wash, wheels and tyres cleaned separately",
      "Iron and tar decontamination",
      "Clay bar so the paint feels glass-smooth",
      "Plush microfibre dry and tyre dressing",
    ],
  },
  {
    id: "interior",
    label: "Interior",
    img: "gallery-supra",
    alt: "Clean leather interior with a detailing brush on the centre console",
    items: [
      "Full vacuum of seats, carpets, mats and boot",
      "Vents, cup holders and door pockets steam cleaned",
      "Upholstery and carpet shampoo",
      "Leather cleaned and conditioned",
      "Streak-free glass, inside and out",
    ],
  },
  {
    id: "protection",
    label: "Protection",
    img: "photo-ppf",
    alt: "Detailer applying protection film to a car bonnet",
    items: [
      "Paint depth measured before any polishing",
      "Machine polish to remove swirls and haze",
      "Ceramic coating or sealant applied panel by panel",
      "Left to cure, then inspected under light",
      "Aftercare guide so the finish lasts",
    ],
  },
] as const;

export function Included() {
  const [tab, setTab] = useState<string>(INCLUDED[0].id);
  return (
    <section id="included" aria-labelledby="included-title" className="px-5 py-24 sm:px-8 sm:py-32">
      <div className="mx-auto max-w-6xl">
        <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] lg:items-end">
          <FadeUp>
            <p className="s-eyebrow">What's included</p>
            <h2
              id="included-title"
              className="mt-4 max-w-xl text-[clamp(2rem,4vw,3.25rem)] text-s-ink"
            >
              Every detail, inside and out.
            </h2>
          </FadeUp>
          <FadeUp delay={0.1}>
            <p className="max-w-md text-lg text-s-muted lg:ml-auto">
              Each visit follows the same checklist, so you know exactly what your car gets before
              you book.
            </p>
          </FadeUp>
        </div>

        <TabsPrimitive.Root value={tab} onValueChange={setTab} className="mt-12">
          <FadeUp>
            <TabsPrimitive.List
              aria-label="What each detail covers"
              className="inline-flex rounded-full border border-s-line bg-s-card p-1"
            >
              {INCLUDED.map((t) => (
                <TabsPrimitive.Trigger
                  key={t.id}
                  value={t.id}
                  className="relative min-h-11 rounded-full px-5 text-[15px] font-medium text-s-muted transition-colors duration-200 hover:text-s-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-s-brand data-[state=active]:text-s-on-solid"
                >
                  {tab === t.id && (
                    <motion.span
                      layoutId="included-pill"
                      className="absolute inset-0 rounded-full bg-s-solid"
                      transition={{ duration: 0.3, ease }}
                    />
                  )}
                  <span className="relative">{t.label}</span>
                </TabsPrimitive.Trigger>
              ))}
            </TabsPrimitive.List>
          </FadeUp>

          {INCLUDED.map((t) => (
            <TabsPrimitive.Content
              key={t.id}
              value={t.id}
              className="mt-6 grid gap-6 focus-visible:outline-none lg:grid-cols-[minmax(0,1.25fr)_minmax(0,1fr)] lg:gap-10"
            >
              <div className="relative aspect-[16/10] overflow-hidden rounded-[20px] bg-s-card-2 lg:aspect-auto lg:min-h-[26rem]">
                <motion.div
                  className="absolute inset-0"
                  initial={{ opacity: 0, scale: 1.03 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.3, ease }}
                >
                  <Img
                    name={t.img}
                    alt={t.alt}
                    sizes="(min-width: 1024px) 640px, 100vw"
                    className="h-full w-full object-cover"
                  />
                </motion.div>
              </div>
              <ul className="flex flex-col justify-center divide-y divide-s-line rounded-[20px] border border-s-line bg-s-card px-6 py-2 sm:px-8">
                {t.items.map((item, i) => (
                  <motion.li
                    key={item}
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.3, ease, delay: i * 0.04 }}
                    className="flex items-start gap-3 py-4 text-[15px] leading-relaxed text-s-ink"
                  >
                    <span className="mt-0.5 grid size-6 shrink-0 place-items-center rounded-full bg-s-brand/12 text-s-brand">
                      <Check className="size-3.5" aria-hidden />
                    </span>
                    {item}
                  </motion.li>
                ))}
              </ul>
            </TabsPrimitive.Content>
          ))}
        </TabsPrimitive.Root>
      </div>
    </section>
  );
}

const PROTECTION = [
  {
    name: "Wax",
    Icon: Droplets,
    lasts: "About 6 to 8 weeks",
    share: 0.12,
    best: "A warm, deep shine before an event or a sale.",
    points: ["Quick to apply", "Natural glow", "Light water beading"],
  },
  {
    name: "Paint sealant",
    Icon: ShieldCheck,
    lasts: "About 4 to 6 months",
    share: 0.32,
    best: "Daily drivers that need seasonal protection.",
    points: ["Slick, glassy finish", "Resists road grime", "Easy to top up"],
  },
  {
    name: "Ceramic coating",
    Icon: Gem,
    lasts: "Typically 2 to 5 years",
    share: 1,
    best: "Long-term owners who want the easiest upkeep.",
    points: ["Hard, chemical-resistant layer", "Strong water beading", "Washes clean in minutes"],
    featured: true,
  },
] as const;

export function Protection() {
  // Bars watch the list, not themselves: a scaleX(0) box has no area to intersect.
  const list = useRef<HTMLUListElement>(null);
  const shown = useInView(list, { once: true, margin: "0px 0px -15% 0px" });
  return (
    <section
      id="protection"
      aria-labelledby="protection-title"
      className="px-3 py-24 sm:px-5 sm:py-32"
    >
      <div className="mx-auto max-w-7xl rounded-[20px] bg-s-card-2 px-5 py-16 sm:rounded-[28px] sm:px-12 sm:py-24">
        <div className="mx-auto max-w-2xl text-center">
          <FadeUp>
            <p className="s-eyebrow">Paint protection</p>
            <h2 id="protection-title" className="mt-4 text-[clamp(2rem,4vw,3.25rem)] text-s-ink">
              Choose how long the shine lasts.
            </h2>
            <p className="mx-auto mt-5 max-w-lg text-lg text-s-muted">
              Every option goes on after a full wash and decontamination. The difference is how long
              it protects your paint.
            </p>
          </FadeUp>
        </div>

        <ul ref={list} className="mx-auto mt-14 grid max-w-6xl gap-4 lg:grid-cols-3">
          {PROTECTION.map((p, i) => (
            <FadeUp
              as="li"
              key={p.name}
              delay={i * 0.08}
              className={`relative flex flex-col rounded-[20px] border bg-s-card p-6 sm:p-8 ${
                "featured" in p ? "border-s-brand shadow-xl" : "border-s-line"
              }`}
            >
              {"featured" in p && (
                <span className="absolute -top-3 left-6 inline-flex items-center gap-1.5 rounded-full bg-s-brand px-3 py-1 text-xs font-semibold text-s-on-brand">
                  <Sparkles className="size-3.5" aria-hidden /> Longest lasting
                </span>
              )}
              <p.Icon className="size-6 text-s-brand" aria-hidden />
              <h3 className="mt-5 text-xl text-s-ink">{p.name}</h3>
              <p className="mt-2 min-h-[2lh] text-[15px] text-s-muted">{p.best}</p>

              <div className="mt-6">
                <div className="flex items-baseline justify-between text-sm">
                  <span className="text-s-muted">Durability</span>
                  <span className="font-medium text-s-ink">{p.lasts}</span>
                </div>
                <div className="mt-2 h-2 overflow-hidden rounded-full bg-s-ink/10" aria-hidden>
                  <motion.div
                    className="h-full origin-left rounded-full bg-s-brand"
                    initial={{ scaleX: 0 }}
                    animate={{ scaleX: shown ? p.share : 0 }}
                    transition={{ duration: 1, ease, delay: 0.2 + i * 0.1 }}
                  />
                </div>
              </div>

              <ul className="mt-6 space-y-2.5 border-t border-s-line pt-6">
                {p.points.map((pt) => (
                  <li key={pt} className="flex items-center gap-2.5 text-[15px] text-s-ink">
                    <Check className="size-4 shrink-0 text-s-brand" aria-hidden /> {pt}
                  </li>
                ))}
              </ul>
            </FadeUp>
          ))}
        </ul>

        <FadeUp className="mt-10 text-center">
          <Link to="/" hash="services" className="s-btn s-btn-ghost">
            See prices for your vehicle <ArrowRight aria-hidden />
          </Link>
        </FadeUp>
      </div>
    </section>
  );
}
