import { Phone } from "lucide-react";
import { CLIENT } from "@/lib/brand";
import { cn } from "@/lib/utils";
import { external, Stars, TEL, WRAP } from "./ui";

export const HERO_IMAGE = {
  src: "/images/radiant/hero.webp",
  srcSet: "/images/radiant/hero-480.webp 720w, /images/radiant/hero.webp 1280w",
  sizes: "(min-width: 1024px) 60vw, 100vw",
};

export function Hero() {
  const photo = "size-full object-cover object-[60%_30%]";
  return (
    <section id="top" className="radiant-dark relative isolate overflow-hidden">
      <div className="r-hero-photo absolute inset-x-0 top-0 -z-10 h-[min(58svh,30rem)] md:h-[70%] lg:inset-y-0 lg:left-[40%] lg:right-0 lg:h-full">
        <img
          {...HERO_IMAGE}
          alt="Black Chevrolet Silverado detailed by Radiant Rides, reflecting the sunset"
          width={1280}
          height={1600}
          fetchPriority="high"
          className={photo}
        />
        {/* The same photo, dulled, then wiped away to reveal the finish. */}
        <img
          {...HERO_IMAGE}
          alt=""
          aria-hidden
          width={1280}
          height={1600}
          className={cn(photo, "r-hero-dull absolute inset-0")}
        />
      </div>
      <div
        className={cn(
          WRAP,
          "flex flex-col justify-end pt-[min(44svh,23rem)] pb-12 md:pt-[26rem] md:pb-16 lg:min-h-[min(100svh,56rem)] lg:justify-center lg:pt-32 lg:pb-20",
        )}
      >
        <div className="lg:max-w-[42rem]">
          <h1 className="r-display text-[clamp(2.55rem,11.4vw,4.5rem)] lg:text-[clamp(3.75rem,5.9vw,5.9rem)]">
            Your car, <span className="whitespace-nowrap">brand new</span> again.
          </h1>
          <p className="mt-5 max-w-[30rem] text-lg text-white/85 lg:mt-7 lg:text-xl">
            Mobile and drop-off auto detailing throughout{" "}
            <span className="whitespace-nowrap">Dallas-Fort Worth.</span> We come to your home, work
            or apartment.
          </p>
          <div id="hero-actions" className="mt-7 flex flex-wrap gap-3 lg:mt-9">
            <a href="#quote" className="s-btn s-btn-brand max-sm:w-full">
              Get a quote
            </a>
            <a href={TEL} className="s-btn s-btn-line max-sm:w-full">
              <Phone aria-hidden /> {CLIENT.phone}
            </a>
          </div>
          <a
            href={CLIENT.google.url}
            {...external}
            className="mt-6 inline-flex min-h-11 flex-wrap items-center gap-x-2.5 rounded-md hover:underline"
          >
            <Stars />
            <span>
              <strong className="font-semibold">{CLIENT.google.rating}</strong> from{" "}
              {CLIENT.google.reviewCount} Google reviews
            </span>
          </a>
        </div>
      </div>
    </section>
  );
}

const PROMISES = [
  ["We come to you", "Home, work or apartment. Or drop it off."],
  ["Honest recommendations", "We tell you what it needs, with no upselling."],
  ["Hands-on since 2019", "Detailing experience behind a business founded in 2025."],
  ["Hablamos español", "Call or text in English or Spanish."],
];

export function Promises() {
  return (
    <section aria-label="Why Radiant Rides" className="radiant-dark">
      <ul
        className={cn(
          WRAP,
          "grid grid-cols-[minmax(0,1fr)] gap-y-6 pb-16 sm:grid-cols-[repeat(2,minmax(0,1fr))] sm:gap-x-10 lg:grid-cols-[repeat(4,minmax(0,1fr))] lg:pb-20",
        )}
      >
        {PROMISES.map(([title, text]) => (
          <li key={title} className="border-t border-s-line pt-5">
            <h2 className="!text-lg !tracking-normal">{title}</h2>
            <p className="mt-1.5 text-base text-s-muted">{text}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}
