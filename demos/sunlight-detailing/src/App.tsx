import { MotionConfig } from "motion/react";
import { useCallback, useEffect, useState } from "react";
import { BookFlow, type Preset } from "./BookFlow";
import { BUSINESS, TEL } from "./data";
import { Reels } from "./Reels";
import { Compare, Faq, FinalCta, Footer, Membership, Proof, Services } from "./sections";
import { Hero, Nav } from "./Hero";
import { cn, H2 } from "./ui";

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
        className="sr-only z-[70] bg-sun p-3 font-bold text-ink focus:not-sr-only focus:fixed focus:left-3 focus:top-3"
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
        <Proof />
        <Reels />
        <Services onBook={book} />
        <Compare onBook={book} />
        <section id="booking" className="pb-20 sm:pb-28">
          <div className="wrap max-sm:px-3">
            <h2 className={cn(H2, "text-center")}>Book your detail online</h2>
            <p className="mx-auto mb-10 mt-4 max-w-[46ch] text-center text-lg text-s-muted">
              Choose what needs cleaning, see the price and pick a time. No waiting on a call back.
            </p>
            <div id="booking-card" className="scroll-mt-24">
              <BookFlow preset={preset} />
            </div>
          </div>
        </section>
        <Membership onBook={book} />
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
        "fixed inset-x-0 bottom-0 z-40 grid grid-cols-[minmax(0,1fr)_minmax(0,1.4fr)] gap-2 border-t border-s-line bg-s-bg/95 p-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] backdrop-blur-xl transition-transform duration-300 lg:hidden",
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
