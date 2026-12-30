import { ArrowUpRight, Phone, Plus } from "lucide-react";
import { CLIENT } from "@/lib/brand";
import { cn } from "@/lib/utils";
import { FAQ, REVIEWS, STEPS } from "./content";
import { external, Photo, SECTION, SectionHeading, Stars, TEL, WRAP } from "./ui";

export function Process() {
  return (
    <section id="how-it-works" className="bg-s-card-2 pt-20 sm:pt-24 lg:pt-32">
      <div className={WRAP}>
        <SectionHeading>From photos to a quote</SectionHeading>
        <ol className="mt-10 grid grid-cols-[minmax(0,1fr)] sm:grid-cols-[repeat(2,minmax(0,1fr))] sm:gap-x-8 sm:gap-y-10 lg:mt-14 lg:grid-cols-[repeat(5,minmax(0,1fr))]">
          {STEPS.map((s, i) => (
            <li
              key={s.title}
              className="grid grid-cols-[2.5rem_minmax(0,1fr)] gap-x-3 border-t-2 border-s-ink py-5 sm:block sm:py-0 sm:pt-5"
            >
              <span aria-hidden className="r-display text-2xl leading-none sm:text-3xl">
                {i + 1}
              </span>
              <div>
                <h3 className="text-lg leading-snug sm:mt-5">{s.title}</h3>
                <p className="mt-1.5 text-base text-s-muted">{s.text}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

export function Reviews() {
  const [lead, ...rest] = REVIEWS;
  return (
    <section id="reviews" className={cn("bg-s-bg", SECTION)}>
      <div className={WRAP}>
        <div className="flex flex-wrap items-end justify-between gap-x-10 gap-y-6">
          <SectionHeading>What customers say</SectionHeading>
          <a
            href={CLIENT.google.url}
            {...external}
            className="group inline-flex items-center gap-4 rounded-md"
          >
            <span className="r-display text-5xl">{CLIENT.google.rating}</span>
            <span>
              <Stars className="flex text-lg" />
              <span className="mt-0.5 flex items-center gap-1 font-medium group-hover:underline">
                {CLIENT.google.reviewCount} reviews on Google
                <ArrowUpRight className="size-4" aria-hidden />
              </span>
            </span>
          </a>
        </div>
        <div className="mt-12 grid grid-cols-[minmax(0,1fr)] gap-x-16 gap-y-12 lg:mt-16 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)]">
          <figure className="lg:sticky lg:top-28 lg:self-start">
            <blockquote className="text-[clamp(1.3rem,2.1vw,1.75rem)] leading-[1.42] font-medium tracking-[-0.01em]">
              “{lead.text}”
            </blockquote>
            <figcaption className="mt-6 text-lg font-semibold">{lead.name}</figcaption>
          </figure>
          <ul>
            {rest.map((r) => (
              <li key={r.name} className="border-t border-s-line py-7 first:pt-7 last:pb-0">
                <figure>
                  <blockquote className="max-w-[40rem]">“{r.text}”</blockquote>
                  <figcaption className="mt-3 font-semibold">{r.name}</figcaption>
                </figure>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

export function About() {
  return (
    <section id="about" className={cn("bg-s-bg", SECTION)}>
      <div className={WRAP}>
        <div className="grid grid-cols-[minmax(0,1fr)] items-center gap-10 lg:grid-cols-[minmax(0,5fr)_minmax(0,6fr)] lg:gap-20">
          <div className="h-[clamp(18rem,70vw,34rem)] overflow-hidden rounded-lg">
            <Photo
              name="setup"
              alt="The Radiant Rides truck bed packed with detailing equipment"
              width={900}
              height={1000}
              sizes="(min-width: 1024px) 40vw, 100vw"
              className="object-[50%_100%]"
            />
          </div>
          <div>
            <SectionHeading>Built on trust. Finished with shine.</SectionHeading>
            <p className="mt-6 max-w-[38rem] text-lg">
              Radiant Rides was founded in 2025, drawing on detailing knowledge developed since
              2019. We take pride in quality results, honest recommendations and dependable service.
              No unnecessary upsells, just the care and attention your vehicle deserves.
            </p>
            <p className="mt-5 text-lg font-semibold">Hablamos español.</p>
          </div>
        </div>

        <div className="mt-16 grid grid-cols-[minmax(0,1fr)] gap-14 lg:mt-24 lg:grid-cols-[minmax(0,6fr)_minmax(0,5fr)] lg:gap-20">
          <div>
            <h3 className="text-2xl">Where we work</h3>
            <ul className="mt-5 grid grid-cols-[repeat(2,minmax(0,1fr))] gap-x-8 sm:grid-cols-[repeat(3,minmax(0,1fr))]">
              {CLIENT.areas.map((a) => (
                <li key={a} className="border-t border-s-line py-3 font-medium">
                  {a}
                </li>
              ))}
            </ul>
            <p className="border-t border-s-line pt-4 text-s-muted">
              Plus surrounding areas across Dallas-Fort Worth. Not on the list? Text us your ZIP
              code.
            </p>
          </div>
          <div>
            <h3 className="text-2xl">Hours</h3>
            <dl className="mt-5">
              {CLIENT.hours.map((h) => (
                <div
                  key={h.days}
                  className="flex flex-wrap justify-between gap-x-6 border-t border-s-line py-3"
                >
                  <dt className="font-medium">{h.days}</dt>
                  <dd className="tabular-nums">{h.time}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </div>
    </section>
  );
}

export function Faq() {
  return (
    <section id="faq" className={cn("bg-s-card-2", SECTION)}>
      <div
        className={cn(
          WRAP,
          "grid grid-cols-[minmax(0,1fr)] gap-10 lg:grid-cols-[minmax(0,4fr)_minmax(0,7fr)] lg:gap-20",
        )}
      >
        <SectionHeading
          lead={
            <>
              Something else? Call or text{" "}
              <a href={TEL} className="r-link font-semibold whitespace-nowrap text-s-ink">
                {CLIENT.phone}
              </a>
              .
            </>
          }
        >
          Good to know
        </SectionHeading>
        <div className="border-b border-s-line">
          {FAQ.map((f, i) => (
            <details key={f.q} open={i === 0} className="r-faq group border-t border-s-line">
              <summary className="flex min-h-16 cursor-pointer list-none items-center justify-between gap-6 rounded-md py-5">
                <h3 className="text-xl leading-snug" lang={f.q.startsWith("¿") ? "es" : undefined}>
                  {f.q}
                </h3>
                <Plus
                  className="size-6 shrink-0 transition-transform duration-300 group-open:rotate-45"
                  aria-hidden
                />
              </summary>
              <p
                className="max-w-[42rem] pr-10 pb-7 text-s-muted"
                lang={f.q.startsWith("¿") ? "es" : undefined}
              >
                {f.a}
              </p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}

export function FinalCta() {
  return (
    <section aria-labelledby="final-cta" className="bg-s-brand text-s-on-brand">
      <div
        className={cn(
          WRAP,
          "flex flex-col gap-8 py-16 sm:py-20 lg:flex-row lg:items-end lg:justify-between lg:py-24",
        )}
      >
        <div>
          <h2 id="final-cta" className="r-display max-w-[16ch] text-[clamp(2.2rem,5.4vw,4.75rem)]">
            Ready for that new-car feeling?
          </h2>
          <p className="mt-5 max-w-[32rem] text-lg">
            Send us your vehicle and a few photos. We'll reply with a quote.
          </p>
        </div>
        <div className="flex flex-wrap gap-3 lg:shrink-0">
          <a href="#quote" className="s-btn s-btn-solid max-sm:w-full">
            Get a quote
          </a>
          <a href={TEL} className="s-btn border border-current max-sm:w-full">
            <Phone aria-hidden /> {CLIENT.phone}
          </a>
        </div>
      </div>
    </section>
  );
}
