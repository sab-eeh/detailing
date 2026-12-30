import { useState } from "react";
import { Footer } from "./Footer";
import { Header, MobileBar } from "./Header";
import { Hero, Promises } from "./Hero";
import { About, Faq, FinalCta, Process, Reviews } from "./Info";
import { QuoteFlow } from "./quote/QuoteFlow";
import { useQuote } from "./quote/useQuote";
import { ReelDialog, Reels } from "./Reels";
import { Services } from "./Services";
import { Work } from "./Work";

export function RadiantLanding() {
  const quote = useQuote();
  const [reel, setReel] = useState<string | null>(null);
  return (
    <div className="site radiant min-h-screen">
      <a
        href="#main"
        className="s-btn s-btn-brand !fixed top-3 left-3 z-50 -translate-y-24 focus:translate-y-0"
      >
        Skip to content
      </a>
      <Header />
      <main id="main" tabIndex={-1}>
        <Hero />
        <Promises />
        <Services onPick={quote.addService} />
        <Work onPlay={setReel} />
        <Process />
        <QuoteFlow quote={quote} />
        <Reviews />
        <Reels onPlay={setReel} />
        <About />
        <Faq />
        <FinalCta />
      </main>
      <Footer onPick={quote.addService} />
      <MobileBar />
      <ReelDialog code={reel} onClose={() => setReel(null)} />
    </div>
  );
}
