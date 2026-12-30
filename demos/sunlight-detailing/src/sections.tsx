import { ArrowRight, MoveHorizontal, Phone, Plus } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";
import { BUSINESS, money, SERVICES, TEL } from "./data";
import { cn, ease, H2, Mark, Rays } from "./ui";

type Book = (service?: string) => void;

const TICKER = [
  "Interior detail",
  "Exterior detail",
  "Boat detail",
  "Clay bar",
  "Wax and sealant",
  "Paint correction",
  "Headlight restoration",
  "Engine bay cleaning",
  "Memberships",
];
const FACTS = [
  ["Our own water", "No hose or outdoor tap needed."],
  ["Our own power", "The generator rides in the truck, so there is nothing to plug in."],
  ["Car, truck or boat", "From a daily driver to a center console."],
  ["Open every day", "6 AM to 11 PM, at your home or your office."],
];

export function Proof() {
  return (
    <section aria-label="At a glance">
      <div className="flex overflow-hidden border-y border-s-line py-5 sm:py-6" aria-hidden>
        <div className="marquee flex w-max">
          {[0, 1, 2, 3].map((n) => (
            <ul key={n} className="flex shrink-0 items-center">
              {TICKER.map((t) => (
                <li key={t} className="flex items-center text-lg font-medium whitespace-nowrap">
                  {t}
                  <span className="mx-6 size-2 rounded-full bg-sun light:bg-s-brand sm:mx-9" />
                </li>
              ))}
            </ul>
          ))}
        </div>
      </div>
      <dl className="wrap grid gap-x-10 gap-y-7 pt-10 sm:grid-cols-2 sm:pt-14 lg:grid-cols-4">
        {FACTS.map(([title, text]) => (
          <div key={title}>
            <dt className="text-xl font-semibold">{title}</dt>
            <dd className="mt-1 text-s-muted">{text}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}

const INCLUDES: Record<string, string[]> = {
  full: ["Everything in interior", "Everything in exterior", "Done in one visit"],
  interior: [
    "Vacuum and deep clean",
    "Carpet and upholstery shampoo",
    "Leather clean and condition",
    "Stain removal",
    "UV protection",
    "Odor elimination",
  ],
  exterior: [
    "Hand wash and dry",
    "Clay bar treatment",
    "Wax or sealant",
    "Wheel and rim deep clean",
    "Bug and tar removal",
    "Tire dressing",
  ],
  membership: ["25% off full details", "A free add-on every month", "Pause or cancel any time"],
  boat: [
    "Wash and salt removal",
    "Polishing and restoration",
    "Marine-grade wax or sealant",
    "Cabin and upholstery",
    "Teak and non-skid",
    "Mold and mildew removal",
  ],
};

/** Pick from the list and the photo swaps in place. */
export function Services({ onBook }: { onBook: Book }) {
  const [active, setActive] = useState(0);
  const s = SERVICES[active]!;
  return (
    <section id="services" className="pb-20 sm:pb-28">
      <div className="wrap">
        <div className="grid gap-5 lg:grid-cols-[minmax(0,1.3fr)_minmax(0,1fr)] lg:items-end">
          <h2 className={H2}>Pick a service, see the price</h2>
          <p className="max-w-[42ch] text-lg text-s-muted lg:justify-self-end">
            Starting prices. Your total adjusts to the size of your vehicle when you book.
          </p>
        </div>
        <div className="mt-10 grid gap-6 lg:mt-14 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)] lg:gap-12">
          <div
            id="service-photo"
            className="on-dark relative isolate aspect-[4/5] scroll-mt-24 overflow-hidden rounded-[28px] bg-black text-white sm:aspect-[4/3] lg:order-2 lg:aspect-[1/1.08]"
          >
            <AnimatePresence initial={false}>
              <motion.img
                key={s.slug}
                src={`/images/${s.slug}.webp`}
                alt=""
                className="absolute inset-0 -z-10 size-full object-cover"
                initial={{ opacity: 0, scale: 1.06 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.7, ease }}
              />
            </AnimatePresence>
            <div
              aria-hidden
              className="absolute inset-0 -z-10 bg-gradient-to-t from-black/90 via-black/25 to-transparent"
            />
            <div className="absolute inset-x-5 bottom-5 sm:inset-x-8 sm:bottom-8">
              <h3 className="text-3xl font-semibold leading-tight">{s.name}</h3>
              <p className="mt-1.5 max-w-[44ch] text-white/85">{s.short}</p>
              <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-3">
                <button type="button" onClick={() => onBook(s.slug)} className="s-btn s-btn-sun">
                  Book this <ArrowRight aria-hidden />
                </button>
                <p className="text-white/85">
                  From <strong className="text-2xl text-white">{money(s.priceFrom)}</strong>
                </p>
              </div>
            </div>
          </div>
          <div className="flex flex-col justify-between gap-8 lg:order-1">
            <ul>
              {SERVICES.map((c, i) => {
                const on = i === active;
                return (
                  <li key={c.slug} className="border-b border-s-line">
                    <button
                      type="button"
                      aria-pressed={on}
                      onClick={() => {
                        setActive(i);
                        // The photo sits above the list on small screens, so bring it back.
                        if (!matchMedia("(min-width: 1024px)").matches)
                          document
                            .getElementById("service-photo")
                            ?.scrollIntoView({ block: "nearest" });
                      }}
                      onMouseEnter={() => setActive(i)}
                      className={cn(
                        "flex w-full items-center gap-4 rounded-2xl px-4 py-4 text-left transition-colors sm:py-5",
                        on ? "bg-s-card text-s-ink" : "text-s-muted hover:text-s-ink",
                      )}
                    >
                      <span className="min-w-0 flex-1 text-[clamp(1.2rem,2vw,1.5rem)] font-semibold leading-snug">
                        {c.name}
                      </span>
                      <span className="font-semibold tabular-nums">{money(c.priceFrom)}</span>
                      <ArrowRight
                        className={cn(
                          "size-5 transition-transform duration-300",
                          on ? "text-s-brand" : "-rotate-45 opacity-50",
                        )}
                        aria-hidden
                      />
                    </button>
                  </li>
                );
              })}
            </ul>
            <div className="px-4" aria-live="polite">
              <p className="font-semibold">{s.name} includes</p>
              <ul className="mt-3 grid gap-x-6 gap-y-1.5 text-s-muted sm:grid-cols-2 lg:min-h-[6.6rem]">
                {INCLUDES[s.slug]!.map((t) => (
                  <li key={t}>{t}</li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export function Compare({ onBook }: { onBook: Book }) {
  const [x, setX] = useState(50);
  return (
    <section id="before-after" className="pb-20 sm:pb-28">
      <div className="wrap grid items-center gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,560px)] lg:gap-20">
        <div>
          <h2 className={H2}>Same boat, before and after. Drag to clean it.</h2>
          <p className="mt-6 max-w-[46ch] text-lg text-s-muted">
            Both frames are from Sunlight's own video of a full boat detail, finished with
            machine-applied wax and sealant.
          </p>
          <button type="button" onClick={() => onBook("boat")} className="s-btn s-btn-sun mt-8">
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
              "absolute bottom-4 right-4 rounded-full bg-white px-4 py-1.5 font-semibold text-ink transition-opacity",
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
    <section id="memberships" className="pb-20 sm:pb-28">
      <div className="wrap grid items-center gap-14 lg:grid-cols-2 lg:gap-24">
        <div>
          <h2 className={H2}>Memberships from $50</h2>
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
            className="s-btn s-btn-sun mt-9"
          >
            Start a membership
          </button>
        </div>
        <div className="rounded-[28px] border border-s-line bg-s-card p-6 sm:p-9">
          <div role="radiogroup" aria-label="How often" className="grid grid-cols-3 gap-2">
            {(Object.keys(PLANS) as Plan[]).map((p) => (
              <label
                key={p}
                className={cn(
                  "grid min-h-12 cursor-pointer place-items-center rounded-full text-center font-bold transition-colors has-[:focus-visible]:outline-3 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-s-brand",
                  p === plan ? "bg-s-solid text-s-on-solid" : "bg-s-card-2 hover:bg-s-line",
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
                  visits.includes(d)
                    ? "bg-sun font-extrabold text-ink"
                    : "bg-s-card-2 text-s-muted",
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

const FAQ = [
  [
    "Where do you go?",
    "Anywhere from Fort Myers to Marco Island, including Bonita Springs and Naples, our home base. We are open every day, 6 AM to 11 PM.",
  ],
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
    <section id="faq" className="pb-20 sm:pb-28">
      <div className="wrap grid gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.3fr)] lg:gap-16">
        <div>
          <h2 className={H2}>Common questions</h2>
          <p className="mt-5 max-w-[36ch] text-lg text-s-muted">
            Anything else? Call{" "}
            <a
              href={TEL}
              className="font-semibold whitespace-nowrap text-s-ink underline underline-offset-4"
            >
              {BUSINESS.phone}
            </a>
            .
          </p>
        </div>
        <div className="self-start rounded-3xl border border-s-line bg-s-card px-5 sm:px-8">
          {FAQ.map(([q, a]) => (
            <details key={q} className="group border-b border-s-line last:border-b-0">
              <summary className="flex min-h-16 list-none items-center justify-between gap-6 py-4 text-lg font-semibold">
                {q}
                <Plus
                  className="size-5 shrink-0 text-s-brand transition-transform group-open:rotate-45"
                  aria-hidden
                />
              </summary>
              <p className="max-w-[60ch] pb-6 text-s-muted">{a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}

/** The logo's sun at full size, closing the page. */
export function FinalCta() {
  return (
    <section
      id="last-call"
      className="on-dark relative isolate overflow-hidden bg-ink px-5 pb-20 pt-60 text-center text-white sm:pb-28 sm:pt-[22rem]"
    >
      <Rays
        inner={190}
        outer={760}
        className="left-1/2 top-[190px] -z-10 -translate-x-1/2 -translate-y-1/2 scale-[0.62] opacity-90 sm:top-[260px] sm:scale-100"
      />
      <Mark
        car
        className="absolute left-1/2 top-[104px] w-[180px] -translate-x-1/2 text-sky sm:top-[120px] sm:w-[290px]"
      />
      <h2 className="display mx-auto max-w-[17em] text-[clamp(1.7rem,3.8vw,3.4rem)]">
        Leave the keys. We'll handle the shine.
      </h2>
      <div className="mt-8 flex flex-wrap justify-center gap-3">
        <a href="#booking" className="s-btn s-btn-sun">
          Book a detail
        </a>
        <a href={TEL} className="s-btn s-btn-ghost !text-white">
          <Phone aria-hidden /> Call {BUSINESS.phone}
        </a>
      </div>
    </section>
  );
}

export function Footer() {
  return (
    <footer className="border-t border-s-line pb-28 pt-16 lg:pb-12">
      <div className="wrap">
        <div className="grid gap-12 md:grid-cols-[minmax(0,1.2fr)_minmax(0,1fr)_minmax(0,1fr)]">
          <Mark full className="w-52 text-sky light:[--ray:var(--s-ink)]" />
          <div>
            <h2 className="text-lg font-bold">Reach Sunlight</h2>
            <ul className="mt-3 space-y-1 text-s-muted">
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
                  {BUSINESS.email.split("@")[0]}@<wbr />
                  {BUSINESS.email.split("@")[1]}
                </a>
              </li>
            </ul>
          </div>
          <div>
            <h2 className="text-lg font-bold">See more</h2>
            <ul className="mt-3 space-y-1 text-s-muted">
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
        <p className="mt-14 border-t border-s-line pt-6 text-sm text-s-muted">
          Concept site by Operant Scale. Not the official Sunlight Detailing website. Logo, photos,
          videos and starting prices belong to Sunlight Detailing; view counts are from Instagram,
          December 2026.
        </p>
      </div>
    </footer>
  );
}
