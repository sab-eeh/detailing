import { Link } from "@tanstack/react-router";
import {
  AnimatePresence,
  motion,
  MotionConfig,
  useMotionValueEvent,
  useScroll,
} from "motion/react";
import { ArrowUp, ArrowUpRight, MapPin, MessageCircle, Moon, Sun, UserRound } from "lucide-react";
import { useEffect, useState, type ReactNode } from "react";
import { DetailingMark } from "@/components/admin/DetailingMark";
import { supabase } from "@/integrations/supabase/client";
import { BRAND, MESSAGE } from "@/lib/brand";
import { cn } from "@/lib/utils";
import { ease } from "./anim";

const NAV = BRAND.nav;

const THEMES = [
  { id: "light", label: "Light", Icon: Sun },
  { id: "dark", label: "Dark", Icon: Moon },
] as const;
type ThemeId = (typeof THEMES)[number]["id"];

/** Site colour theme, persisted; light is the absence of data-theme. */
function useSiteTheme() {
  const [theme, setTheme] = useState<ThemeId>("dark");
  useEffect(() => {
    setTheme((document.documentElement.dataset.theme as ThemeId | undefined) ?? "light");
  }, []);
  const pick = (t: ThemeId) => {
    setTheme(t);
    if (t === "light") delete document.documentElement.dataset.theme;
    else document.documentElement.dataset.theme = t;
    try {
      localStorage.setItem("site-theme", t);
    } catch {
      /* storage blocked: theme still applies for this visit */
    }
  };
  return { theme, pick };
}

export function ThemeToggle({ className }: { className?: string }) {
  const { theme, pick } = useSiteTheme();
  return (
    <div
      role="radiogroup"
      aria-label="Colour theme"
      className={cn("inline-flex rounded-full border border-s-line p-1", className)}
    >
      {THEMES.map(({ id, label, Icon }) => (
        <button
          key={id}
          type="button"
          role="radio"
          aria-checked={theme === id}
          title={`${label} mode`}
          onClick={() => pick(id)}
          className={cn(
            "grid size-8 place-items-center rounded-full transition-colors duration-300",
            theme === id ? "bg-s-solid text-s-on-solid" : "text-s-muted hover:text-s-ink",
          )}
        >
          <Icon className="size-4" aria-hidden />
          <span className="sr-only">{label} mode</span>
        </button>
      ))}
    </div>
  );
}

export function Logo() {
  return (
    <Link
      to="/"
      className="group flex items-center gap-2.5"
      aria-label={`${BRAND.productName} home`}
    >
      <DetailingMark className="h-8 text-current sm:h-10" />
    </Link>
  );
}

/** Which home section is currently in the middle of the viewport (none on other pages). */
function useActiveSection() {
  const [active, setActive] = useState<string | null>(null);
  useEffect(() => {
    const els = NAV.map((n) => document.getElementById(n.hash)).filter(
      (e): e is HTMLElement => !!e,
    );
    if (!els.length) return;
    const io = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) =>
          // Leaving a section clears it, so nothing stays marked back at the top.
          setActive((cur) => (e.isIntersecting ? e.target.id : cur === e.target.id ? null : cur)),
        ),
      { rootMargin: "-45% 0px -50% 0px" },
    );
    els.forEach((e) => io.observe(e));
    return () => io.disconnect();
  }, []);
  return active;
}

/** "/account" when signed in, else "/auth". Resolved after mount so SSR markup stays stable. */
function useAccountLink() {
  const [signedIn, setSignedIn] = useState(false);
  useEffect(() => {
    if (!BRAND.hasBackend) return;
    supabase.auth
      .getSession()
      .then(({ data }) => setSignedIn(!!data.session))
      .catch(() => {});
    const { data } = supabase.auth.onAuthStateChange((_e, session) => setSignedIn(!!session));
    return () => data.subscription.unsubscribe();
  }, []);
  return {
    to: signedIn ? ("/account" as const) : ("/auth" as const),
    label: signedIn ? "Account" : "Sign in",
  };
}

function Nav() {
  const account = useAccountLink();
  const { theme, pick } = useSiteTheme();
  const [open, setOpen] = useState(false);
  const [onHero, setOnHero] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [hovered, setHovered] = useState<string | null>(null);
  const active = useActiveSection();
  const { scrollY, scrollYProgress } = useScroll();

  // Transparent over the home hero video; frosted bar once past it. Tucks away while reading down.
  const sync = (y: number) => {
    const hero = document.getElementById("top");
    setOnHero(!!hero && y < hero.offsetHeight - 96);
  };
  useEffect(() => sync(window.scrollY), []);
  useMotionValueEvent(scrollY, "change", (y) => {
    const prev = scrollY.getPrevious() ?? 0;
    sync(y);
    setHidden(y > prev && y > 480);
  });
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [open]);

  const clear = onHero && !open; // no bar behind the links while over the hero
  const dark = clear && !BRAND.foam; // white-on-video styling
  const ThemeIcon = theme === "dark" ? Moon : Sun;

  return (
    <>
      <motion.header
        className="fixed inset-x-0 top-0 z-50"
        initial={false}
        animate={{ y: hidden && !open ? "-100%" : "0%" }}
        transition={{ duration: 0.6, ease }}
        onFocusCapture={() => setHidden(false)}
      >
        <div
          className={cn(
            "relative border-b transition-[background-color,border-color,color] duration-500",
            dark
              ? "border-transparent bg-gradient-to-b from-black/40 to-transparent text-white"
              : open || clear
                ? "border-transparent bg-transparent text-s-ink"
                : "border-s-line bg-s-bg/75 text-s-ink backdrop-blur-xl backdrop-saturate-150",
          )}
        >
          <nav
            aria-label="Main"
            className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-5 sm:h-[72px] sm:px-8"
          >
            <Logo />

            <ul
              className="absolute left-1/2 hidden -translate-x-1/2 items-center gap-1 lg:flex"
              onMouseLeave={() => setHovered(null)}
            >
              {NAV.map((n) => {
                const on = active === n.hash;
                return (
                  <li key={n.hash} className="relative" onMouseEnter={() => setHovered(n.hash)}>
                    {hovered === n.hash && (
                      <motion.span
                        layoutId="nav-hover"
                        className="absolute inset-0 rounded-full bg-current opacity-10"
                        transition={{ type: "spring", stiffness: 420, damping: 34 }}
                        aria-hidden
                      />
                    )}
                    <Link
                      to="/"
                      hash={n.hash}
                      aria-current={on ? "location" : undefined}
                      className={cn(
                        "relative block px-4 py-2 text-[14px] font-medium tracking-wide transition-opacity",
                        on ? "opacity-100" : "opacity-70 hover:opacity-100",
                      )}
                    >
                      {n.label}
                    </Link>
                    {on && (
                      <motion.span
                        layoutId="nav-active"
                        className="absolute inset-x-4 -bottom-[17px] h-0.5 rounded-full bg-gradient-to-r from-s-brand to-s-ice sm:-bottom-[21px]"
                        transition={{ type: "spring", stiffness: 380, damping: 32 }}
                        aria-hidden
                      />
                    )}
                  </li>
                );
              })}
            </ul>

            <div className="flex items-center gap-1.5 sm:gap-2">
              <a
                {...MESSAGE.link}
                className="mr-2 hidden items-center gap-2 text-sm font-semibold opacity-90 transition-opacity hover:opacity-100 xl:inline-flex"
              >
                <MessageCircle className="size-4" aria-hidden /> {MESSAGE.short}
              </a>
              <button
                type="button"
                onClick={() => pick(theme === "dark" ? "light" : "dark")}
                title={theme === "dark" ? "Switch to light mode" : "Switch to dark mode"}
                className="hidden size-10 place-items-center rounded-full transition-colors hover:bg-current/10 sm:grid"
              >
                <AnimatePresence mode="wait" initial={false}>
                  <motion.span
                    key={theme}
                    initial={{ rotate: -90, scale: 0.5, opacity: 0 }}
                    animate={{ rotate: 0, scale: 1, opacity: 1 }}
                    exit={{ rotate: 90, scale: 0.5, opacity: 0 }}
                    transition={{ duration: 0.25 }}
                  >
                    <ThemeIcon className="size-[18px]" aria-hidden />
                  </motion.span>
                </AnimatePresence>
                <span className="sr-only">
                  {theme === "dark" ? "Switch to light mode" : "Switch to dark mode"}
                </span>
              </button>
              {BRAND.hasBackend && (
                <Link
                  to={account.to}
                  title={account.label}
                  className="hidden size-10 place-items-center rounded-full transition-colors hover:bg-current/10 lg:grid"
                >
                  <UserRound className="size-[18px]" aria-hidden />
                  <span className="sr-only">{account.label}</span>
                </Link>
              )}
              <Link
                to="/"
                hash="booking"
                className={cn(
                  "s-btn s-btn-shine ml-1 hidden min-h-10 px-5 text-sm sm:inline-flex",
                  dark ? "bg-white text-[#0a0a0a]" : "s-btn-brand",
                )}
              >
                Book now
              </Link>
              {/* Two-line burger that morphs into a cross. */}
              <button
                type="button"
                className="relative grid size-11 place-items-center rounded-full lg:hidden"
                aria-expanded={open}
                aria-controls="mobile-menu"
                onClick={() => setOpen((o) => !o)}
              >
                <motion.span
                  className="absolute h-[1.5px] w-5 rounded-full bg-current"
                  animate={open ? { rotate: 45, y: 0 } : { rotate: 0, y: -4 }}
                  transition={{ duration: 0.35, ease }}
                />
                <motion.span
                  className="absolute h-[1.5px] w-5 rounded-full bg-current"
                  animate={open ? { rotate: -45, y: 0 } : { rotate: 0, y: 4 }}
                  transition={{ duration: 0.35, ease }}
                />
                <span className="sr-only">{open ? "Close menu" : "Open menu"}</span>
              </button>
            </div>
          </nav>

          {/* Reading progress: an ice-blue hairline that fills as the page scrolls. */}
          {!clear && !open && (
            <motion.span
              aria-hidden
              style={{ scaleX: scrollYProgress }}
              className="absolute inset-x-0 -bottom-px h-px origin-left bg-gradient-to-r from-s-brand to-s-ice"
            />
          )}
        </div>
      </motion.header>

      {/* Full-screen mobile menu: circular wipe from the burger, staggered display links. */}
      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-menu"
            className="fixed inset-0 z-40 flex flex-col bg-s-bg px-5 pb-8 pt-24 sm:px-8 lg:hidden"
            initial={{ clipPath: "circle(0% at calc(100% - 44px) 36px)" }}
            animate={{ clipPath: "circle(150% at calc(100% - 44px) 36px)" }}
            exit={{ clipPath: "circle(0% at calc(100% - 44px) 36px)" }}
            transition={{ duration: 0.6, ease }}
          >
            <div
              aria-hidden
              className="pointer-events-none absolute -right-32 -top-32 size-96 rounded-full bg-s-brand/15 blur-[100px]"
            />
            <ul className="relative flex-1">
              {[...NAV, { hash: "booking", label: "Book" }].map((n, i) => (
                <motion.li
                  key={n.hash}
                  className="border-b border-s-line"
                  initial={{ opacity: 0, y: 24 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, ease, delay: 0.15 + i * 0.06 }}
                >
                  <Link
                    to="/"
                    hash={n.hash}
                    onClick={() => setOpen(false)}
                    className="group flex items-baseline gap-4 py-4"
                  >
                    <span className="font-[Archivo] text-[clamp(1.75rem,7vw,2.5rem)] font-semibold uppercase leading-none tracking-tight [font-stretch:125%]">
                      {n.label}
                    </span>
                    <ArrowUpRight
                      className="ml-auto size-6 self-center text-s-muted transition-transform group-hover:translate-x-1 group-hover:-translate-y-1"
                      aria-hidden
                    />
                  </Link>
                </motion.li>
              ))}
            </ul>
            <motion.div
              className="relative mt-8 space-y-4"
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, ease, delay: 0.5 }}
            >
              <div className="flex items-center justify-between gap-3">
                <ThemeToggle />
                {BRAND.hasBackend && (
                  <Link
                    to={account.to}
                    onClick={() => setOpen(false)}
                    className="inline-flex items-center gap-2 text-sm font-semibold"
                  >
                    <UserRound className="size-4 text-s-brand" aria-hidden /> {account.label}
                  </Link>
                )}
              </div>
              <Link
                to="/"
                hash="booking"
                onClick={() => setOpen(false)}
                className="s-btn s-btn-brand s-btn-shine w-full"
              >
                Book a detail
              </Link>
              <a
                {...MESSAGE.link}
                className="flex min-h-11 items-center justify-center gap-2 text-sm font-semibold"
              >
                <MessageCircle className="size-4 text-s-brand" aria-hidden /> {MESSAGE.label}
              </a>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

function Footer() {
  return (
    <footer className="border-t border-s-line px-5 pb-28 pt-16 sm:px-8 lg:pb-10">
      <div className="mx-auto grid max-w-[76rem] gap-10 md:grid-cols-[1.4fr_1fr_1fr]">
        <div>
          <Link to="/" aria-label={`${BRAND.productName} home`} className="block w-fit">
            <DetailingMark className="h-10 text-s-ink" />
          </Link>
          <p className="mt-4 max-w-sm text-s-muted">{BRAND.footerLine}</p>
          <p className="mt-3 flex items-center gap-2 text-sm text-s-muted">
            <MapPin className="size-4 text-s-brand" aria-hidden /> {BRAND.location}
          </p>
          <ThemeToggle className="mt-6" />
        </div>
        <div>
          <p className="text-sm font-bold">Explore</p>
          <ul className="mt-4 space-y-2.5 text-s-muted">
            {NAV.map((n) => (
              <li key={n.hash}>
                <Link to="/" hash={n.hash} className="hover:text-s-ink">
                  {n.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <p className="text-sm font-bold">Contact</p>
          <ul className="mt-4 space-y-2.5 text-s-muted">
            <li>
              <a
                href={BRAND.phone ? `tel:${BRAND.phone.tel}` : MESSAGE.link.href}
                className="hover:text-s-ink"
              >
                {BRAND.phone ? `Call or text ${BRAND.phone.display}` : MESSAGE.label}
              </a>
            </li>
            <li>
              <a
                href={BRAND.instagram.url}
                target="_blank"
                rel="noreferrer"
                className="hover:text-s-ink"
              >
                Instagram @{BRAND.instagram.handle}
              </a>
            </li>
            <li>
              <Link to="/book" className="hover:text-s-ink">
                Book online
              </Link>
            </li>
            {BRAND.hasBackend && (
              <li>
                <Link to="/auth" className="hover:text-s-ink">
                  Sign in
                </Link>
              </li>
            )}
          </ul>
        </div>
      </div>
      <div className="mx-auto mt-14 flex max-w-[76rem] flex-wrap items-center justify-between gap-4 border-t border-s-line pt-6 text-sm text-s-muted">
        <p>{BRAND.footerAttribution} Prices shown are sample starting rates.</p>
        <button
          type="button"
          onClick={() => window.scrollTo({ top: 0 })}
          className="inline-flex items-center gap-2 font-semibold hover:text-s-ink"
        >
          Back to top <ArrowUp className="size-4" aria-hidden />
        </button>
      </div>
    </footer>
  );
}

/** Public site frame: theme scope, glass nav, footer. */
export function SiteShell({
  children,
  footer = true,
  className,
}: {
  children: ReactNode;
  footer?: boolean;
  className?: string;
}) {
  return (
    <MotionConfig reducedMotion="user">
      <div className={cn("site min-h-screen font-sans", className)}>
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-full focus:bg-s-solid focus:px-4 focus:py-2 focus:text-s-on-solid"
        >
          Skip to content
        </a>
        <Nav />
        <main id="main">{children}</main>
        {footer && <Footer />}
      </div>
    </MotionConfig>
  );
}
