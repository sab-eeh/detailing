import { Link } from "@tanstack/react-router";
import { MessageCircle } from "lucide-react";
import { BRAND, MESSAGE } from "@/lib/brand";
import { TextReveal } from "../anim";

/* ---------------- Service ticker + facts ---------------- */

function TickerRow() {
  return (
    <ul className="flex shrink-0 items-center">
      {BRAND.ticker.map((w) => (
        <li key={w} className="flex items-center whitespace-nowrap text-lg font-medium sm:text-xl">
          {w}
          {/* A small ring keeps the beat between services. */}
          <span className="mx-6 size-2 rounded-full border-2 border-s-brand sm:mx-9" />
        </li>
      ))}
    </ul>
  );
}

export function Proof() {
  return (
    <section id="about" aria-label="At a glance">
      <div className="flex overflow-hidden border-y border-s-line py-5 sm:py-6" aria-hidden>
        <div className="flex w-max animate-marquee motion-reduce:animate-none">
          <TickerRow />
          <TickerRow />
          <TickerRow />
          <TickerRow />
        </div>
      </div>
      <dl className="mx-auto grid max-w-7xl gap-x-10 px-5 pt-6 sm:grid-cols-2 sm:gap-y-10 sm:px-8 sm:pt-12 lg:grid-cols-4">
        {BRAND.facts.map((f) => (
          <div
            key={f.title}
            className="border-b border-s-line py-5 last:border-b-0 sm:border-0 sm:py-0"
          >
            <dt className="text-xl font-semibold tracking-[-0.02em]">{f.title}</dt>
            <dd className="mt-1.5 text-base leading-relaxed text-s-muted">{f.text}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}

/* ---------------- Closing CTA ---------------- */

export function FinalCta() {
  return (
    <section id="contact" aria-labelledby="cta-title" className="px-5 pb-20 sm:px-8 sm:pb-28">
      <div className="mx-auto flex max-w-[76rem] flex-col items-center border-t border-s-line pt-16 text-center sm:pt-24">
        <svg
          viewBox={BRAND.logo.full.viewBox}
          role="img"
          aria-label={`${BRAND.productName} logo`}
          className="w-60 sm:w-72"
        >
          <use href={`${BRAND.logo.sprite}#${BRAND.logo.full.id}`} />
        </svg>
        <div id="cta-title">
          <TextReveal
            text={BRAND.closing.title}
            className="display mt-10 text-[clamp(1.6rem,3.4vw,2.9rem)]"
          />
        </div>
        <p className="mt-5 max-w-md text-lg text-s-muted">{BRAND.closing.text}</p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <a {...MESSAGE.link} className="s-btn s-btn-brand px-7">
            <MessageCircle aria-hidden /> {MESSAGE.label}
          </a>
          <Link to="/" hash="booking" className="s-btn s-btn-ghost px-7">
            Book online
          </Link>
        </div>
      </div>
    </section>
  );
}
