import { Droplets, Leaf, MoveHorizontal, Plus, Zap } from "lucide-react";
import { useState } from "react";
import { BUSINESS, TEL } from "./data";
import { LOGO_CAR } from "./logo-paths";
import { cn, LoopVideo, Mark, Rays } from "./ui";

type Book = (service?: string) => void;
const H2 = "display text-[clamp(2.1rem,5vw,4rem)]";

export function Kit() {
  return (
    <section className="bg-white py-20 lg:py-28">
      <div className="wrap grid items-center gap-12 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,1fr)] lg:gap-20">
        <div>
          <h2 className={H2}>You need a place to park. We bring the rest.</h2>
          <ul className="mt-10 divide-y divide-s-line border-y border-s-line">
            {[
              [Droplets, "Our own water", "No hose or outdoor tap needed."],
              [
                Zap,
                "Our own electricity",
                "The generator rides in the truck, so there is nothing to plug in.",
              ],
              [Leaf, "Eco-friendly products", "The same careful products inside and out."],
            ].map(([Icon, title, text]) => {
              const I = Icon as typeof Zap;
              return (
                <li key={title as string} className="flex gap-5 py-5">
                  <span className="grid size-12 shrink-0 place-items-center rounded-full bg-sun">
                    <I className="size-5" aria-hidden />
                  </span>
                  <div>
                    <h3 className="text-xl font-bold">{title as string}</h3>
                    <p className="text-s-muted">{text as string}</p>
                  </div>
                </li>
              );
            })}
          </ul>
        </div>
        <figure>
          <img
            src="/images/truck-kit.webp"
            width={720}
            height={800}
            loading="lazy"
            alt="A freshly detailed red Mercedes SL in a driveway, with the Sunlight truck and its generator, tank and hoses parked behind it"
            className="aspect-[9/10] w-full rounded-[28px] object-cover"
          />
          <figcaption className="mt-3 text-s-muted">
            The whole workshop fits in the truck bed.
          </figcaption>
        </figure>
      </div>
    </section>
  );
}

export function Compare({ onBook }: { onBook: Book }) {
  const [x, setX] = useState(50);
  return (
    <section id="work" className="on-sky bg-sun py-20 lg:py-28">
      <div className="wrap grid items-center gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,560px)] lg:gap-20">
        <div>
          <h2 className={H2}>Same boat, before and after. Drag to clean it.</h2>
          <p className="mt-6 max-w-[46ch] text-lg">
            Both frames are from Sunlight's own video of a full boat detail, finished with
            machine-applied wax and sealant.
          </p>
          <button type="button" onClick={() => onBook("boat")} className="s-btn s-btn-solid mt-8">
            Book a boat detail
          </button>
        </div>
        <div className="relative aspect-[4/5] overflow-hidden rounded-[28px] bg-ink">
          <img
            src="/images/boat-after.webp"
            alt="The boat's bow after detailing: bright white and spotless"
            className="absolute inset-0 size-full object-cover"
          />
          <img
            src="/images/boat-before.webp"
            alt="The same bow before detailing, covered in mildew and dirt"
            className="absolute inset-0 size-full object-cover"
            style={{ clipPath: `inset(0 ${100 - x}% 0 0)` }}
          />
          <span
            className={cn(
              "absolute bottom-4 left-4 rounded-full bg-ink px-4 py-1.5 font-semibold text-white transition-opacity",
              x < 22 && "opacity-0",
            )}
          >
            Before
          </span>
          <span
            className={cn(
              "absolute bottom-4 right-4 rounded-full bg-white px-4 py-1.5 font-semibold transition-opacity",
              x > 80 && "opacity-0",
            )}
          >
            After
          </span>
          <input
            type="range"
            min={0}
            max={100}
            value={x}
            onChange={(e) => setX(Number(e.target.value))}
            aria-label="Compare before and after"
            aria-valuetext={`${x}% before`}
            className="compare-range absolute inset-0 z-10 size-full"
          />
          <div
            className="compare-handle pointer-events-none absolute inset-y-0 w-1 -translate-x-1/2 bg-sun"
            style={{ left: `${x}%` }}
            aria-hidden
          >
            <span className="absolute left-1/2 top-1/2 grid size-14 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-sun text-ink shadow-lg">
              <MoveHorizontal className="size-6" />
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}

const SERVICES = [
  {
    slug: "interior",
    title: "Interior",
    price: 120,
    img: "interior",
    alt: "Tan leather interior of a black Mercedes convertible after a detail",
    book: "Book interior",
    top: [
      "Vacuum and deep clean",
      "Carpet and upholstery shampoo",
      "Leather clean and condition",
      "Stain removal",
    ],
    more: [
      "Dashboard and surface disinfection",
      "UV protection",
      "Windows and mirrors",
      "Dust removal",
      "Door panels and trim",
      "Floor mats",
      "Odor elimination",
    ],
  },
  {
    slug: "exterior",
    title: "Exterior",
    price: 85,
    img: "exterior",
    alt: "Black Lexus LC convertible with a deep gloss finish",
    book: "Book exterior",
    top: ["Hand wash and dry", "Clay bar treatment", "Wax or sealant", "Wheel and rim deep clean"],
    more: [
      "Bug, tar and grime removal",
      "Paint correction",
      "Tire clean and dressing",
      "Engine bay cleaning",
      "Exterior glass",
      "Trim restoration",
      "Headlight restoration",
      "Door jambs and fuel cap",
    ],
  },
  {
    slug: "boat",
    title: "Boats",
    price: 200,
    img: "boat",
    alt: "Spotless white bow of a center console boat",
    book: "Book a boat",
    top: [
      "Full wash and salt removal",
      "Polishing and restoration",
      "Marine-grade wax or sealant",
      "Cabin vacuum and wipe-down",
    ],
    more: [
      "Non-skid cleaning",
      "Metal polishing",
      "Teak cleaning and brightening",
      "Mold and mildew removal",
      "Upholstery cleaning",
      "Windows",
      "Engine compartment surfaces",
      "Bilge wipe-down",
    ],
  },
];

export function Services({ onBook }: { onBook: Book }) {
  return (
    <section id="services" className="bg-white py-20 lg:py-28">
      <div className="wrap">
        <h2 className={cn(H2, "max-w-[18ch]")}>Pick the part that needs the most love</h2>
        <div className="mt-14 grid gap-x-10 gap-y-16 md:grid-cols-3">
          {SERVICES.map((s) => (
            <article key={s.slug} className="min-w-0">
              <img
                src={`/images/${s.img}.webp`}
                width={720}
                height={900}
                loading="lazy"
                alt={s.alt}
                className="aspect-[4/5] w-full rounded-t-full object-cover md:aspect-[3/4]"
              />
              <div className="mt-6 flex items-end justify-between gap-3">
                <h3 className="font-display text-3xl font-extrabold leading-none [font-stretch:112%]">
                  {s.title}
                </h3>
                <p className="leading-none text-s-muted">
                  from{" "}
                  <span className="font-display text-3xl font-extrabold text-ink">${s.price}</span>
                </p>
              </div>
              <ul className="mt-5 space-y-1.5">
                {s.top.map((t) => (
                  <li key={t}>{t}</li>
                ))}
              </ul>
              <details className="group mt-3">
                <summary className="inline-flex min-h-11 list-none items-center gap-2 font-semibold text-s-brand">
                  <Plus className="size-4 transition-transform group-open:rotate-45" aria-hidden />
                  {s.more.length} more jobs on the list
                </summary>
                <ul className="space-y-1.5 pt-1 text-s-muted">
                  {s.more.map((t) => (
                    <li key={t}>{t}</li>
                  ))}
                </ul>
              </details>
              <button
                type="button"
                onClick={() => onBook(s.slug)}
                className="s-btn s-btn-solid mt-4 w-full"
              >
                {s.book}
              </button>
            </article>
          ))}
        </div>
        <p className="mt-12 text-lg">
          Want the inside and outside done together?{" "}
          <button
            type="button"
            onClick={() => onBook("full")}
            className="font-bold text-s-brand underline underline-offset-4"
          >
            Book a full detail
          </button>
        </p>
      </div>
    </section>
  );
}

const REELS = [
  ["DhB_bm-uHu5", "reel-gwagon", "Mercedes G-Wagon", "18,217"],
  ["Dg9A0Qytka7", "reel-boat", "Center console boat", "2,607"],
  ["DgyY_z6AnYE", "reel-porsche", "Porsche 911 Cabriolet", "2,500"],
  ["Df53aRzgzjy", "reel-sl", "Classic Mercedes SL", "1,809"],
  ["DhRSd22gRop", "reel-lexus", "Lexus LC Convertible", "1,734"],
] as const;

export function Reels() {
  return (
    <section className="on-dark bg-ink py-20 text-white lg:py-28">
      <div className="wrap">
        <div className="grid items-center gap-10 md:grid-cols-[minmax(0,340px)_minmax(0,1fr)] lg:gap-20">
          <LoopVideo
            name="reel-aston"
            label="Aston Martin being foamed, rinsed and dried"
            className="aspect-[9/16] w-full rounded-[28px] object-cover"
          />
          <div>
            <h2 className={H2}>766,731 views for one Aston Martin wash.</h2>
            <p className="mt-6 max-w-[46ch] text-lg text-white/80">
              More than 20,000 people liked it on Instagram. Your car gets the same foam, the same
              rinse and the same finish.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a
                href="https://www.instagram.com/reel/Dg0pYcqgkT3/"
                target="_blank"
                rel="noreferrer"
                className="s-btn s-btn-sun"
              >
                Watch it on Instagram
              </a>
            </div>
          </div>
        </div>
      </div>
      <div
        role="region"
        tabIndex={0}
        aria-label="More detailing videos"
        className="mt-16 flex snap-x gap-4 overflow-x-auto px-5 pb-4 [scrollbar-color:#fddc00_transparent] [scrollbar-width:thin] sm:px-10 xl:justify-center"
      >
        {REELS.map(([code, name, title, views]) => (
          <a
            key={code}
            href={`https://www.instagram.com/reel/${code}/`}
            target="_blank"
            rel="noreferrer"
            className="w-[210px] shrink-0 snap-start scroll-ml-5 sm:w-[230px]"
          >
            <LoopVideo
              name={name}
              label={title}
              className="aspect-[9/14] w-full rounded-2xl object-cover"
            />
            <span className="mt-3 block font-bold">{title}</span>
            <span className="text-white/75">{views} views</span>
          </a>
        ))}
      </div>
    </section>
  );
}

const PLANS = {
  Weekly: [1, 8, 15, 22],
  "Bi-weekly": [1, 15],
  Monthly: [1],
} as const;
type Plan = keyof typeof PLANS;

export function Membership({ onBook }: { onBook: Book }) {
  const [plan, setPlan] = useState<Plan>("Bi-weekly");
  const visits: readonly number[] = PLANS[plan];
  return (
    <section id="memberships" className="bg-white py-20 lg:py-28">
      <div className="wrap grid items-center gap-14 lg:grid-cols-2 lg:gap-24">
        <div>
          <h2 className={H2}>Stay clean with a membership from $50</h2>
          <ul className="mt-8 space-y-4 text-lg">
            {[
              "25% off full details, upgrades and add-ons",
              "A free add-on every month, like a clay bar, wax or tire shine",
              "We come to your home or your office",
              "No long-term contract. Pause or cancel any time",
            ].map((t) => (
              <li key={t} className="flex gap-4">
                <span className="mt-2 size-3 shrink-0 rounded-full bg-sun ring-4 ring-sun/35" />
                {t}
              </li>
            ))}
          </ul>
          <button
            type="button"
            onClick={() => onBook("membership")}
            className="s-btn s-btn-solid mt-9"
          >
            Start a membership
          </button>
        </div>
        <div className="rounded-[28px] bg-sky-pale p-6 sm:p-9">
          <div role="radiogroup" aria-label="How often" className="grid grid-cols-3 gap-2">
            {(Object.keys(PLANS) as Plan[]).map((p) => (
              <label
                key={p}
                className={cn(
                  "grid min-h-12 cursor-pointer place-items-center rounded-full text-center font-bold transition-colors has-[:focus-visible]:outline-3 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-s-brand",
                  p === plan ? "bg-ink text-white" : "bg-white hover:bg-white/60",
                )}
              >
                <input
                  type="radio"
                  name="plan"
                  className="sr-only"
                  checked={p === plan}
                  onChange={() => setPlan(p)}
                />
                {p}
              </label>
            ))}
          </div>
          <div className="mt-7 grid grid-cols-7 gap-1.5 sm:gap-2.5" aria-hidden>
            {Array.from({ length: 28 }, (_, i) => i + 1).map((d) => (
              <span
                key={d}
                className={cn(
                  "grid aspect-square place-items-center rounded-full text-sm tabular-nums transition-colors duration-300",
                  visits.includes(d) ? "bg-sun font-extrabold text-ink" : "bg-white text-s-muted",
                )}
              >
                {d}
              </span>
            ))}
          </div>
          <p className="mt-6 text-lg" aria-live="polite">
            <strong>
              {visits.length} {visits.length > 1 ? "visits" : "visit"} every four weeks
            </strong>
            . Memberships start at $50.
          </p>
        </div>
      </div>
    </section>
  );
}

// Spacing between stops follows real latitude, north to south.
const STOPS = [
  ["Fort Myers", 74],
  ["Bonita Springs", 50],
  ["Naples", 50],
  ["Marco Island", 0],
] as const;

export function Area() {
  return (
    <section id="area" className="on-sky bg-sky py-20 text-ink lg:py-28">
      <div className="wrap grid gap-16 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] lg:gap-24">
        <div>
          <h2 className={H2}>Fort Myers to Marco Island</h2>
          <p className="mt-5 max-w-[42ch] text-lg">
            Home or office, if you are along this stretch of the Gulf, we come to you.
          </p>
          <p className="mt-6 text-lg">
            <strong>Open every day</strong>, 6 AM to 11 PM.
          </p>
          <figure className="mt-12 max-w-[46ch] border-t-2 border-ink pt-6">
            <blockquote className="font-display text-2xl font-bold leading-snug [font-stretch:105%]">
              “They are very respectful and do an amazing job.”
            </blockquote>
            <figcaption className="mt-4">
              Customer review on Yahoo, February 2026. Rated 5.0 on Google from 5 reviews.
            </figcaption>
          </figure>
        </div>
        <ol className="self-center">
          {STOPS.map(([name, gap], i) => (
            <li
              key={name}
              className="relative flex items-start gap-6 pl-12"
              style={{ paddingBottom: gap }}
            >
              {i < STOPS.length - 1 && (
                <span className="absolute left-[14px] top-5 h-full w-1 bg-ink" aria-hidden />
              )}
              <span
                className={cn(
                  "absolute left-0 top-2 size-8 rounded-full border-4 border-ink",
                  name === "Naples" ? "bg-sun" : "bg-white",
                )}
                aria-hidden
              />
              <span className="font-display text-[clamp(1.7rem,4vw,3.2rem)] font-extrabold leading-tight [font-stretch:112%]">
                {name}
                {name === "Naples" && (
                  <span className="block font-sans text-lg font-semibold">Home base</span>
                )}
              </span>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

const FAQ = [
  [
    "Do I need to have water or an outlet?",
    "No. We bring our own water and electricity, so all we need is a place to park.",
  ],
  [
    "Can you detail my car while I'm at work?",
    "Yes. We do home and office visits. Add your parking spot or gate code in the booking notes.",
  ],
  [
    "Do you really do boats?",
    "Yes, from $200. That covers salt removal, polishing, marine-grade wax or sealant, non-skid, teak, cabin and upholstery.",
  ],
  [
    "Am I locked in to a membership?",
    "No. There is no long-term contract. You can pause or cancel any time.",
  ],
  [
    "Can I just text or message you?",
    `Of course. Call ${BUSINESS.phone} or ${BUSINESS.phoneAlt}, or send a DM to @sunlightdetailing on Instagram.`,
  ],
] as const;

export function Faq() {
  return (
    <section className="bg-white py-20 lg:py-28">
      <div className="wrap grid gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.5fr)] lg:gap-20">
        <h2 className={H2}>Before you book</h2>
        <div className="border-t border-s-line">
          {FAQ.map(([q, a]) => (
            <details key={q} className="group border-b border-s-line">
              <summary className="flex min-h-16 list-none items-center justify-between gap-6 py-4 text-xl font-bold">
                {q}
                <Plus
                  className="size-5 shrink-0 transition-transform group-open:rotate-45"
                  aria-hidden
                />
              </summary>
              <p className="max-w-[60ch] pb-6 text-lg text-s-muted">{a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}

export function FinalCta() {
  return (
    <section
      id="last-call"
      className="on-sky relative overflow-hidden bg-sun px-5 pt-20 text-center text-ink lg:pt-28"
    >
      <h2 className="display relative z-10 mx-auto max-w-[16ch] text-[clamp(2.4rem,6.5vw,5.4rem)]">
        Leave the keys. We'll handle the shine.
      </h2>
      <div className="relative z-10 mt-9 flex flex-wrap justify-center gap-3">
        <a href="#booking" className="s-btn s-btn-solid">
          Book a detail
        </a>
        <a href={TEL} className="s-btn s-btn-ghost">
          Call {BUSINESS.phone}
        </a>
      </div>
      <div className="relative mx-auto mt-32 h-[150px] w-[300px] sm:mt-44 sm:h-[230px] sm:w-[460px] [--ray:#fff]">
        <Rays
          inner={272}
          outer={400}
          className="bottom-0 left-1/2 -translate-x-1/2 translate-y-1/2 scale-[0.62] sm:scale-100"
        />
        <div className="absolute inset-x-0 bottom-0 overflow-hidden">
          <svg viewBox="336 262 410 245" className="w-full" aria-hidden>
            <path fill="currentColor" d={LOGO_CAR} />
          </svg>
        </div>
      </div>
    </section>
  );
}

export function Footer() {
  return (
    <footer className="on-dark bg-ink pb-28 pt-16 text-white lg:pb-12">
      <div className="wrap">
        <div className="grid gap-12 md:grid-cols-[minmax(0,1.2fr)_minmax(0,1fr)_minmax(0,1fr)]">
          <Mark full className="w-56" />
          <div>
            <h2 className="text-lg font-bold">Reach Sunlight</h2>
            <ul className="mt-3 space-y-1 text-white/85">
              <li>
                <a className="inline-block py-1.5 hover:underline" href={TEL}>
                  {BUSINESS.phone}
                </a>
              </li>
              <li>
                <a className="inline-block py-1.5 hover:underline" href="tel:+12393782252">
                  {BUSINESS.phoneAlt}
                </a>
              </li>
              <li>
                <a
                  className="inline-block py-1.5 [overflow-wrap:anywhere] hover:underline"
                  href={`mailto:${BUSINESS.email}`}
                >
                  {BUSINESS.email}
                </a>
              </li>
            </ul>
          </div>
          <div>
            <h2 className="text-lg font-bold">See more</h2>
            <ul className="mt-3 space-y-1 text-white/85">
              <li>
                <a className="inline-block py-1.5 hover:underline" href={BUSINESS.instagram}>
                  @sunlightdetailing on Instagram
                </a>
              </li>
              <li>
                <a className="inline-block py-1.5 hover:underline" href={BUSINESS.dm}>
                  Send a DM
                </a>
              </li>
              <li>
                <a className="inline-block py-1.5 hover:underline" href={BUSINESS.site}>
                  sunlightdetailing.com
                </a>
              </li>
            </ul>
          </div>
        </div>
        <p className="mt-14 border-t border-white/20 pt-6 text-sm text-white/75">
          Concept site by Operant Scale. Not the official Sunlight Detailing website. Logo, photos,
          videos and starting prices belong to Sunlight Detailing; view counts are from Instagram,
          December 2026.
        </p>
      </div>
    </footer>
  );
}
