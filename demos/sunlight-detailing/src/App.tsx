import { MotionConfig } from "motion/react";
import { useCallback, useEffect, useState } from "react";
import { BookFlow, type Preset } from "./BookFlow";
import { BUSINESS, TEL } from "./data";
import { Area, Compare, Faq, FinalCta, Footer, Kit, Membership, Reels, Services } from "./sections";
import { Hero, Nav } from "./Hero";
import { cn } from "./ui";

export function App() {
  const [preset, setPreset] = useState<Preset | null>(null);
  const book = useCallback((service?: string) => {
    if (service) setPreset((p) => ({ service, id: (p?.id ?? 0) + 1 }));
    document.getElementById("booking-card")?.scrollIntoView();
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <a
        href="#main"
        className="sr-only z-[60] bg-sun p-3 font-bold focus:not-sr-only focus:fixed focus:left-3 focus:top-3"
      >
        Skip to content
      </a>
      <p className="bg-ink px-5 py-2 text-center text-sm text-white">
        Concept site by{" "}
        <a href="https://operantscale.com" className="font-semibold underline underline-offset-2">
          Operant Scale
        </a>
        . The official site is{" "}
        <a href={BUSINESS.site} className="font-semibold underline underline-offset-2">
          sunlightdetailing.com
        </a>
        .
      </p>
      <Nav />
      <main id="main">
        <Hero />
        <Kit />
        <Compare onBook={book} />
        <Services onBook={book} />
        <Reels />
        <Membership onBook={book} />
        <section id="booking" className="bg-sky-pale pb-4 pt-20 lg:py-28">
          <div className="wrap">
            <h2 className="display text-[clamp(2.1rem,5vw,4rem)]">Book your detail</h2>
            <p className="mb-10 mt-4 max-w-[52ch] text-lg text-s-muted">
              Choose what needs cleaning, see the price, pick a time. No waiting on a call back.
            </p>
            <div id="booking-card" className="scroll-mt-24">
              <BookFlow preset={preset} />
            </div>
          </div>
        </section>
        <Area />
        <Faq />
        <FinalCta />
      </main>
      <Footer />
      <MobileBar />
    </MotionConfig>
  );
}

/** Phone shortcut bar. Hidden over the hero, which has its own buttons, and during booking. */
function MobileBar() {
  const [hidden, setHidden] = useState<Record<string, boolean>>({ hero: true });
  useEffect(() => {
    const io = new IntersectionObserver((entries) =>
      setHidden((p) => ({
        ...p,
        ...Object.fromEntries(entries.map((e) => [e.target.id, e.isIntersecting])),
      })),
    );
    for (const id of ["hero", "booking", "last-call"]) {
      const el = document.getElementById(id);
      if (el) io.observe(el);
    }
    return () => io.disconnect();
  }, []);
  const off = Object.values(hidden).some(Boolean);
  return (
    <div
      inert={off}
      className={cn(
        "fixed inset-x-0 bottom-0 z-40 grid grid-cols-[minmax(0,1fr)_minmax(0,1.4fr)] gap-2 bg-white p-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] shadow-[0_-8px_30px_rgb(5_42_62/0.15)] transition-transform duration-300 lg:hidden",
        off && "translate-y-[130%]",
      )}
    >
      <a href={TEL} className="s-btn s-btn-ghost">
        Call
      </a>
      <a href="#booking" className="s-btn s-btn-sun">
        Book a detail
      </a>
    </div>
  );
}
