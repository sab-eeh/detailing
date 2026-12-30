import { ArrowUpRight, Instagram, MapPin, MessageSquare, Phone, Play, Star, X } from "lucide-react";
import { useEffect, useRef, useState, type FormEvent, type ReactNode } from "react";
import { BRAND, CLIENT } from "@/lib/brand";
import { cn } from "@/lib/utils";
import { FAQ, REELS, REVIEWS, SERVICES, type Reel } from "./content";
import { quoteMessage, smsHref, type QuoteRequest } from "./quote";

const TEL = `tel:${CLIENT.phoneE164}`;
const WRAP = "mx-auto w-full max-w-6xl px-5 sm:px-8";
const H2 = "text-balance text-3xl sm:text-4xl lg:text-5xl";
const reelUrl = (code: string) => `https://www.instagram.com/reel/${code}/`;

export function RadiantLanding() {
  const [reel, setReel] = useState<Reel | null>(null);
  return (
    <div className="site radiant min-h-screen pb-[calc(4.75rem+env(safe-area-inset-bottom))] md:pb-0">
      <Header />
      <main>
        <Hero onPlay={setReel} />
        <Services />
        <Reels onPlay={setReel} />
        <Reviews />
        <About />
        <Book />
        <Questions />
      </main>
      <Footer />
      <MobileBar />
      <ReelDialog reel={reel} onClose={() => setReel(null)} />
    </div>
  );
}

function Logo({ className }: { className?: string }) {
  return (
    <img
      src="/images/radiant/logo.webp"
      alt={CLIENT.fullName}
      width={418}
      height={261}
      className={cn("w-auto", className)}
    />
  );
}

function Header() {
  return (
    <header className="sticky top-0 z-40 border-b border-s-line bg-white">
      <div className={cn(WRAP, "flex h-[4.5rem] items-center justify-between gap-6")}>
        <a href="#top" className="shrink-0">
          <Logo className="h-14" />
        </a>
        <nav
          aria-label="Main"
          className="hidden items-center gap-7 text-[15px] font-medium lg:flex"
        >
          {["Services", "Reels", "Reviews", "About"].map((l) => (
            <a key={l} href={`#${l.toLowerCase()}`} className="py-2 hover:underline">
              {l}
            </a>
          ))}
        </nav>
        <div className="flex items-center gap-3">
          <a href={TEL} className="s-btn s-btn-ghost max-md:hidden">
            <Phone aria-hidden /> {CLIENT.phone}
          </a>
          <a href="#book" className="s-btn s-btn-solid max-md:hidden">
            Book now
          </a>
          <a
            href={CLIENT.instagram.url}
            target="_blank"
            rel="noreferrer"
            aria-label="Radiant Rides on Instagram"
            className="grid size-11 place-items-center rounded-full border border-s-line md:hidden"
          >
            <Instagram className="size-5" aria-hidden />
          </a>
        </div>
      </div>
    </header>
  );
}

function Stars() {
  return (
    <span role="img" aria-label="5 out of 5 stars" className="inline-flex gap-0.5 text-[#e8a100]">
      {[0, 1, 2, 3, 4].map((i) => (
        <Star key={i} className="size-4 fill-current" aria-hidden />
      ))}
    </span>
  );
}

function Hero({ onPlay }: { onPlay: (r: Reel) => void }) {
  return (
    <section id="top" className="bg-s-card-2">
      <div
        className={cn(
          WRAP,
          "grid grid-cols-[minmax(0,1fr)] items-center gap-12 py-12 sm:py-16 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,0.85fr)] lg:py-20",
        )}
      >
        <div>
          <h1 className="text-balance text-[2.75rem] leading-[1.02] sm:text-6xl lg:text-7xl">
            Your car, brand new again.
          </h1>
          <p className="mt-5 max-w-[34rem] text-lg text-s-muted">
            Mobile and drop-off detailing across Dallas-Fort Worth. We come to your home, work or
            apartment.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a href="#book" className="s-btn s-btn-solid">
              Book now
            </a>
            <a href={TEL} className="s-btn border border-s-ink">
              <Phone aria-hidden /> {CLIENT.phone}
            </a>
          </div>
          <a
            href={CLIENT.google.url}
            target="_blank"
            rel="noreferrer"
            className="mt-7 inline-flex flex-wrap items-center gap-x-2 gap-y-1 py-1 text-[15px] hover:underline"
          >
            <Stars />
            <span>
              <strong>{CLIENT.google.rating}</strong> from {CLIENT.google.reviewCount} Google
              reviews
            </span>
          </a>
        </div>
        <div className="mx-auto grid w-full max-w-[26rem] grid-cols-2 items-start gap-4 lg:max-w-none">
          <ReelCard reel={REELS[2]} onPlay={onPlay} priority />
          <ReelCard reel={REELS[0]} onPlay={onPlay} priority className="mt-10" />
        </div>
      </div>
    </section>
  );
}

function ReelCard({
  reel,
  onPlay,
  priority,
  className,
}: {
  reel: Reel;
  onPlay: (r: Reel) => void;
  priority?: boolean;
  className?: string;
}) {
  const src = `/images/radiant/reel-${reel.code}`;
  return (
    <button
      type="button"
      onClick={() => onPlay(reel)}
      aria-label={`Play reel: ${reel.title}, ${reel.place}`}
      className={cn("group block w-full text-left", className)}
    >
      <span className="relative block overflow-hidden rounded-2xl bg-black">
        <img
          src={`${src}.webp`}
          srcSet={`${src}-400.webp 400w, ${src}.webp 720w`}
          sizes="(min-width: 1024px) 260px, 45vw"
          alt=""
          width={720}
          height={1280}
          loading={priority ? "eager" : "lazy"}
          decoding="async"
          className="aspect-[9/16] w-full object-cover"
        />
        <span className="absolute bottom-3 left-3 grid size-11 place-items-center rounded-full bg-white text-black transition-colors group-hover:bg-s-brand">
          <Play className="size-5 fill-current" aria-hidden />
        </span>
      </span>
      <span className="mt-3 block text-[15px] font-semibold leading-snug">{reel.title}</span>
      <span className="mt-0.5 block text-sm text-s-muted">{reel.place}</span>
    </button>
  );
}

function Services() {
  return (
    <section id="services" className="py-16 sm:py-24">
      <div
        className={cn(
          WRAP,
          "grid grid-cols-[minmax(0,1fr)] gap-10 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] lg:gap-16",
        )}
      >
        <div>
          <h2 className={H2}>What we do</h2>
          <p className="mt-4 max-w-[28rem] text-s-muted">
            Every quote is based on your vehicle and its condition. Send photos and we will tell you
            what it needs, with no upselling.
          </p>
          <a href="#book" className="s-btn s-btn-brand mt-7">
            Get a quote
          </a>
        </div>
        <ul className="border-t border-s-line">
          {SERVICES.map((s) => (
            <li
              key={s.name}
              className="grid grid-cols-[minmax(0,1fr)] gap-1 border-b border-s-line py-5 sm:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] sm:gap-6"
            >
              <h3 className="text-xl">{s.name}</h3>
              <p className="text-s-muted">{s.text}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

function Reels({ onPlay }: { onPlay: (r: Reel) => void }) {
  return (
    <section id="reels" className="bg-s-card-2 py-16 sm:py-24">
      <div className={cn(WRAP, "flex flex-wrap items-end justify-between gap-5")}>
        <h2 className={H2}>See the work on Instagram</h2>
        <a
          href={CLIENT.instagram.url}
          target="_blank"
          rel="noreferrer"
          className="s-btn border border-s-ink"
        >
          <Instagram aria-hidden /> @{CLIENT.instagram.handle}
        </a>
      </div>
      <ul
        aria-label="Instagram reels"
        className="mx-auto mt-10 flex max-w-6xl snap-x snap-mandatory scroll-px-5 gap-4 overflow-x-auto px-5 pb-4 sm:scroll-px-8 sm:px-8"
      >
        {REELS.map((r) => (
          <li key={r.code} className="w-[62vw] max-w-[15rem] shrink-0 snap-start">
            <ReelCard reel={r} onPlay={onPlay} />
          </li>
        ))}
      </ul>
    </section>
  );
}

/** Plays the reel in Instagram's own embed, so views count for the business. */
function ReelDialog({ reel, onClose }: { reel: Reel | null; onClose: () => void }) {
  const ref = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    const d = ref.current;
    if (!reel || !d) return;
    if (!d.open) d.showModal();
    document.documentElement.style.overflow = "hidden";
    return () => {
      document.documentElement.style.overflow = "";
      d.close();
    };
  }, [reel]);
  return (
    <dialog
      ref={ref}
      onClose={onClose}
      onClick={(e) => e.target === e.currentTarget && e.currentTarget.close()}
      aria-label={reel ? `Reel: ${reel.title}` : "Reel"}
      className="m-auto w-[min(100%-2rem,25rem)] overflow-hidden rounded-2xl bg-white p-0 text-s-ink backdrop:bg-black/75"
    >
      {reel && (
        <>
          <div className="flex items-center justify-between gap-3 py-2 pl-4 pr-2">
            <a
              href={reelUrl(reel.code)}
              target="_blank"
              rel="noreferrer"
              className="inline-flex min-h-11 items-center gap-1.5 text-[15px] font-semibold hover:underline"
            >
              Open on Instagram <ArrowUpRight className="size-4" aria-hidden />
            </a>
            <button
              type="button"
              onClick={() => ref.current?.close()}
              aria-label="Close reel"
              className="grid size-11 place-items-center rounded-full hover:bg-s-card-2"
            >
              <X className="size-5" aria-hidden />
            </button>
          </div>
          <iframe
            key={reel.code}
            src={`${reelUrl(reel.code)}embed/`}
            title={reel.title}
            allow="autoplay; encrypted-media; fullscreen; picture-in-picture"
            allowFullScreen
            className="block h-[min(44rem,calc(100dvh-7rem))] w-full border-0 bg-s-card-2"
          />
        </>
      )}
    </dialog>
  );
}

function Reviews() {
  return (
    <section id="reviews" className="py-16 sm:py-24">
      <div className={WRAP}>
        <div className="flex flex-wrap items-end justify-between gap-5">
          <h2 className={H2}>What customers say</h2>
          <a
            href={CLIENT.google.url}
            target="_blank"
            rel="noreferrer"
            className="s-btn s-btn-ghost"
          >
            {CLIENT.google.rating} on Google, {CLIENT.google.reviewCount} reviews
            <ArrowUpRight aria-hidden />
          </a>
        </div>
        <ul className="mt-10 gap-5 md:columns-2">
          {REVIEWS.map((r) => (
            <li
              key={r.name}
              className="mb-5 break-inside-avoid rounded-2xl border border-s-line p-6 sm:p-7"
            >
              <Stars />
              <blockquote className="mt-4 text-[17px] leading-relaxed">“{r.text}”</blockquote>
              <p className="mt-4 font-semibold">{r.name}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

function About() {
  return (
    <section id="about" className="bg-s-solid py-16 text-white sm:py-24">
      <div
        className={cn(
          WRAP,
          "grid grid-cols-[minmax(0,1fr)] gap-12 lg:grid-cols-[minmax(0,1.2fr)_minmax(0,0.8fr)] lg:gap-20",
        )}
      >
        <div>
          <h2 className={H2}>Built on trust. Finished with shine.</h2>
          <p className="mt-6 max-w-[38rem] text-lg leading-relaxed text-white/80">
            Radiant Rides was founded in 2025, drawing on detailing knowledge developed since 2019.
            We take pride in quality results, honest recommendations and dependable service. No
            unnecessary upsells, just the care and attention your vehicle deserves.
          </p>
          <p className="mt-6 font-semibold text-s-brand">Hablamos español.</p>
        </div>
        <div className="space-y-9">
          <div>
            <h3 className="flex items-center gap-2 text-lg">
              <MapPin className="size-5 text-s-brand" aria-hidden /> Where we go
            </h3>
            <p className="mt-3 text-white/80">
              {CLIENT.areas.join(", ")} and surrounding DFW areas.
            </p>
          </div>
          <div>
            <h3 className="text-lg">Hours</h3>
            <dl className="mt-3 space-y-2 text-white/80">
              {CLIENT.hours.map((h) => (
                <div key={h.days} className="flex justify-between gap-4">
                  <dt>{h.days}</dt>
                  <dd>{h.time}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </div>
    </section>
  );
}

function Field({ label, children }: { label: string; children: ReactNode }) {
  return (
    <label className="block">
      <span className="mb-1.5 block text-[15px] font-semibold">{label}</span>
      {children}
    </label>
  );
}

function Book() {
  const [message, setMessage] = useState("");
  const [copied, setCopied] = useState(false);

  const submit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const q = Object.fromEntries(new FormData(e.currentTarget)) as unknown as QuoteRequest;
    const text = quoteMessage(q);
    setMessage(text);
    setCopied(false);
    window.location.href = smsHref(text);
  };
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(message);
      setCopied(true);
    } catch {
      setCopied(false);
    }
  };

  return (
    <section id="book" className="bg-s-card-2 py-16 sm:py-24">
      <div
        className={cn(
          WRAP,
          "grid grid-cols-[minmax(0,1fr)] gap-10 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] lg:gap-16",
        )}
      >
        <div>
          <h2 className={H2}>Book your detail</h2>
          <p className="mt-4 max-w-[28rem] text-s-muted">
            Fill this in and we will open a text to Radiant Rides with your details. Add a few
            photos of your vehicle, then send it to get your quote.
          </p>
          <p className="mt-6">
            Prefer to talk? Call{" "}
            <a href={TEL} className="font-semibold underline underline-offset-4">
              {CLIENT.phone}
            </a>
          </p>
        </div>
        <form
          onSubmit={submit}
          className="grid grid-cols-[minmax(0,1fr)] gap-5 rounded-2xl bg-white p-5 sm:grid-cols-[repeat(2,minmax(0,1fr))] sm:p-8"
        >
          <Field label="Your name">
            <input name="name" required autoComplete="name" className="radiant-field" />
          </Field>
          <Field label="ZIP code">
            <input
              name="zip"
              required
              inputMode="numeric"
              autoComplete="postal-code"
              pattern="[0-9]{5}"
              title="5-digit ZIP code"
              className="radiant-field"
            />
          </Field>
          <div className="sm:col-span-2">
            <Field label="Vehicle year, make and model">
              <input
                name="vehicle"
                required
                placeholder="2021 Honda Accord"
                className="radiant-field"
              />
            </Field>
          </div>
          <Field label="Service">
            <select name="service" className="radiant-field">
              <option>Interior and exterior</option>
              {SERVICES.map((s) => (
                <option key={s.name}>{s.name}</option>
              ))}
              <option>Not sure yet</option>
            </select>
          </Field>
          <Field label="Where">
            <select name="location" className="radiant-field">
              <option>Come to me</option>
              <option>I'll drop it off</option>
            </select>
          </Field>
          <div className="sm:col-span-2">
            <Field label="Preferred day or notes (optional)">
              <textarea name="notes" rows={3} className="radiant-field" />
            </Field>
          </div>
          <button type="submit" className="s-btn s-btn-solid sm:col-span-2">
            <MessageSquare aria-hidden /> Text my request
          </button>
          <div role="status" className="sm:col-span-2 empty:hidden">
            {message && (
              <div className="rounded-xl bg-s-card-2 p-4">
                <p className="font-semibold">Now press send in your messages app.</p>
                <p className="mt-1 text-[15px] text-s-muted">
                  Nothing opened? Copy the message and text it to {CLIENT.phone}.
                </p>
                <button
                  type="button"
                  onClick={copy}
                  className="mt-3 min-h-11 font-semibold underline underline-offset-4"
                >
                  {copied ? "Copied" : "Copy message"}
                </button>
              </div>
            )}
          </div>
        </form>
      </div>
    </section>
  );
}

function Questions() {
  return (
    <section id="faq" className="py-16 sm:py-24">
      <div className={cn(WRAP, "max-w-3xl")}>
        <h2 className={H2}>Good to know</h2>
        <dl className="mt-8">
          {FAQ.map((f) => (
            <div key={f.q} className="border-t border-s-line py-6">
              <dt className="text-lg font-semibold">{f.q}</dt>
              <dd className="mt-2 text-s-muted">{f.a}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}

function Footer() {
  const links = [
    ["Instagram", CLIENT.instagram.url],
    ["TikTok", CLIENT.tiktokUrl],
    ["Facebook", CLIENT.facebookUrl],
    ["Google", CLIENT.google.url],
  ];
  return (
    <footer className="border-t border-s-line py-12">
      <div className={cn(WRAP, "flex flex-col gap-8 sm:flex-row sm:items-end sm:justify-between")}>
        <div>
          <Logo className="h-28" />
          <a href={TEL} className="mt-4 inline-block py-2 text-lg font-semibold hover:underline">
            {CLIENT.phone}
          </a>
        </div>
        <div className="sm:text-right">
          <ul className="flex flex-wrap gap-x-6 sm:justify-end">
            {links.map(([label, href]) => (
              <li key={label}>
                <a
                  href={href}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex min-h-11 items-center hover:underline"
                >
                  {label}
                </a>
              </li>
            ))}
          </ul>
          <p className="mt-2 text-sm text-s-muted">Website concept by {BRAND.agencyName}</p>
        </div>
      </div>
    </footer>
  );
}

function MobileBar() {
  return (
    <nav
      aria-label="Quick contact"
      className="fixed inset-x-0 bottom-0 z-40 grid grid-cols-2 gap-3 border-t border-s-line bg-white px-4 pt-3 pb-[calc(0.75rem+env(safe-area-inset-bottom))] md:hidden"
    >
      <a href={TEL} className="s-btn border border-s-ink">
        <Phone aria-hidden /> Call
      </a>
      <a href="#book" className="s-btn s-btn-brand !shadow-none">
        Book now
      </a>
    </nav>
  );
}
