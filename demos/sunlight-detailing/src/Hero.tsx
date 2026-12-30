import { Menu, Moon, Phone, Sun, X } from "lucide-react";
import { useReducedMotion } from "motion/react";
import { useEffect, useRef, useState } from "react";
import { BUSINESS, TEL } from "./data";
import { cn, Mark } from "./ui";

export const LINKS = [
  ["Our work", "#work"],
  ["Services", "#services"],
  ["Memberships", "#memberships"],
  ["FAQ", "#faq"],
] as const;

const THEME_KEY = "sunlight-theme";

function ThemeButton() {
  const [light, setLight] = useState(() => document.documentElement.dataset.theme === "light");
  const toggle = () => {
    const next = !light;
    setLight(next);
    if (next) document.documentElement.dataset.theme = "light";
    else delete document.documentElement.dataset.theme;
    try {
      localStorage.setItem(THEME_KEY, next ? "light" : "dark");
    } catch {
      /* Storage blocked: the theme still applies for this visit. */
    }
  };
  const Icon = light ? Moon : Sun;
  return (
    <button
      type="button"
      onClick={toggle}
      aria-label={light ? "Switch to dark mode" : "Switch to light mode"}
      className="grid size-11 place-items-center rounded-full transition-colors hover:bg-current/10"
    >
      <Icon className="size-[18px]" aria-hidden />
    </button>
  );
}

/** Clear over the hero film, frosted after it. Tucks away while reading down the page. */
export function Nav() {
  const [overHero, setOverHero] = useState(true);
  const [hidden, setHidden] = useState(false);
  const [open, setOpen] = useState(false);
  const burger = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    let last = window.scrollY;
    const onScroll = () => {
      const y = window.scrollY;
      setOverHero(y < (document.getElementById("hero")?.offsetHeight ?? 0) - 100);
      if (Math.abs(y - last) > 6) {
        setHidden(y > last && y > 480);
        last = y;
      }
    };
    onScroll();
    addEventListener("scroll", onScroll, { passive: true });
    return () => removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      setOpen(false);
      burger.current?.focus();
    };
    // Widening to the desktop bar would otherwise leave the page locked behind a hidden menu.
    const wide = matchMedia("(min-width: 1024px)");
    const onWide = () => wide.matches && setOpen(false);
    addEventListener("keydown", onKey);
    wide.addEventListener("change", onWide);
    document.body.style.overflow = "hidden";
    return () => {
      removeEventListener("keydown", onKey);
      wide.removeEventListener("change", onWide);
      document.body.style.overflow = "";
    };
  }, [open]);

  const clear = overHero && !open;
  return (
    <header
      onFocusCapture={() => setHidden(false)}
      className={cn(
        "sticky top-0 z-50 -mb-[72px] transition-transform duration-500 ease-out-expo",
        hidden && !open && "-translate-y-full",
      )}
    >
      <div
        className={cn(
          "relative z-10 border-b transition-colors duration-300",
          clear
            ? "on-dark border-transparent text-white"
            : "border-s-line bg-s-bg/90 text-s-ink backdrop-blur-xl",
        )}
      >
        <div className="wrap flex h-[71px] items-center justify-between gap-4">
          <a
            href="#main"
            onClick={() => setOpen(false)}
            className="flex items-center gap-3"
            aria-label="Sunlight Detailing, back to top"
          >
            <Mark
              className={cn(
                "h-11 w-auto text-sky max-[359px]:h-8",
                !clear && "light:[--ray:var(--s-ink)]",
              )}
            />
            <span className="font-display text-[1.1rem] font-extrabold max-[359px]:text-[0.95rem] uppercase leading-none [font-stretch:125%]">
              Sunlight
              <span className="mt-0.5 block text-[0.66em] font-semibold tracking-[0.14em]">
                Detailing
              </span>
            </span>
          </a>
          <nav aria-label="Main" className="hidden gap-1 text-[15px] font-medium lg:flex">
            {LINKS.map(([label, href]) => (
              <a
                key={href}
                href={href}
                className="rounded-full px-4 py-2 opacity-85 transition hover:bg-current/10 hover:opacity-100"
              >
                {label}
              </a>
            ))}
          </nav>
          <div className="flex items-center gap-1 sm:gap-2">
            <a
              href={TEL}
              className="mr-1 hidden min-h-11 items-center gap-2 text-[15px] font-semibold whitespace-nowrap tabular-nums xl:inline-flex"
            >
              <Phone className="size-4" aria-hidden />
              {BUSINESS.phone}
            </a>
            <ThemeButton />
            <a href="#booking" className="s-btn s-btn-sun hidden min-h-11 px-5 sm:inline-flex">
              Book now
            </a>
            <button
              ref={burger}
              type="button"
              aria-expanded={open}
              aria-controls="menu"
              aria-label={open ? "Close menu" : "Open menu"}
              onClick={() => setOpen((o) => !o)}
              className="grid size-11 place-items-center rounded-full lg:hidden"
            >
              {open ? <X aria-hidden /> : <Menu aria-hidden />}
            </button>
          </div>
        </div>
      </div>
      {open && (
        <nav
          id="menu"
          aria-label="Menu"
          className="fixed inset-0 flex flex-col justify-between gap-8 overflow-y-auto bg-s-bg px-5 pb-8 pt-36 sm:px-8 lg:hidden"
        >
          <ul>
            {LINKS.map(([label, href]) => (
              <li key={href} className="border-b border-s-line">
                <a
                  href={href}
                  onClick={() => setOpen(false)}
                  className="display block py-5 text-[clamp(1.5rem,7vw,2.4rem)]"
                >
                  {label}
                </a>
              </li>
            ))}
          </ul>
          <div className="grid gap-3">
            <a href="#booking" onClick={() => setOpen(false)} className="s-btn s-btn-sun">
              Book a detail
            </a>
            <a href={TEL} className="s-btn s-btn-ghost">
              Call {BUSINESS.phone}
            </a>
          </div>
        </nav>
      )}
    </header>
  );
}

const HEADLINE = "Showroom clean, in your own driveway.";
const PHONE = "(max-width: 767px), (orientation: portrait)";

export function Hero() {
  const video = useRef<HTMLVideoElement>(null);
  const reduce = useReducedMotion();
  useEffect(() => {
    if (reduce) video.current?.pause();
  }, [reduce]);
  return (
    <section
      id="hero"
      className="on-dark relative isolate flex min-h-[calc(100svh-37px)] flex-col justify-end overflow-hidden bg-ink text-white"
    >
      <picture>
        <source media={PHONE} srcSet="/images/hero-mobile.webp" />
        <img
          src="/images/hero-wide.webp"
          alt=""
          fetchPriority="high"
          className="absolute inset-0 -z-10 size-full object-cover"
        />
      </picture>
      <video
        ref={video}
        className="absolute inset-0 -z-10 size-full object-cover"
        aria-label="Sunlight detailers rinsing an Aston Martin and foaming a Mercedes G-Wagon"
        autoPlay={!reduce}
        muted
        loop
        playsInline
        preload="auto"
      >
        <source src="/videos/hero-mobile.mp4" type="video/mp4" media={PHONE} />
        <source src="/videos/hero-wide.mp4" type="video/mp4" />
      </video>
      <div aria-hidden className="hero-shade absolute inset-0 -z-10" />
      <div className="wrap pb-24 pt-28 lg:pb-20 [@media(max-height:500px)]:pb-8">
        <h1
          aria-label={HEADLINE}
          className="display max-w-[15em] text-[clamp(1.95rem,4.3vw,4.1rem)] [@media(max-height:500px)]:text-[1.9rem]"
        >
          {HEADLINE.split(" ").map((w, i) => (
            <span
              key={w}
              aria-hidden
              className="mr-[0.26em] inline-block overflow-hidden pb-[0.12em] align-top"
            >
              <span className="word-in inline-block" style={{ animationDelay: `${i * 0.06}s` }}>
                {w}
              </span>
            </span>
          ))}
        </h1>
        <p className="mt-4 max-w-[46ch] text-lg text-white/90 sm:text-xl">
          We bring the water, the power and the products to your car, truck or boat, anywhere from
          Fort Myers to Marco Island.
        </p>
        <div className="mt-8 flex flex-wrap gap-3">
          <a href="#booking" className="s-btn s-btn-sun">
            Book a detail
          </a>
          <a
            href={TEL}
            className="s-btn border border-white/40 bg-black/35 text-white backdrop-blur-md hover:bg-black/55"
          >
            <Phone aria-hidden /> Call {BUSINESS.phone}
          </a>
        </div>
      </div>
    </section>
  );
}
