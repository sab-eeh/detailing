import { Link } from "@tanstack/react-router";
import {
  AnimatePresence,
  motion,
  MotionConfig,
  useMotionValueEvent,
  useScroll,
} from "motion/react";
import {
  ArrowRight,
  ArrowUp,
  Instagram,
  MapPin,
  Menu,
  Moon,
  Sun,
  UserRound,
  X,
} from "lucide-react";
import { useEffect, useState, type ReactNode } from "react";
import { supabase } from "@/integrations/supabase/client";
import { BRAND } from "@/lib/brand";
import { cn } from "@/lib/utils";
import { ease } from "./anim";

const NAV = [
  { hash: "services", label: "Services" },
  { hash: "process", label: "Process" },
  { hash: "results", label: "Results" },
  { hash: "instagram", label: "Instagram" },
  { hash: "faq", label: "FAQ" },
] as const;

const THEMES = [
  { id: "light", label: "Light", Icon: Sun },
  { id: "dark", label: "Dark", Icon: Moon },
] as const;
type ThemeId = (typeof THEMES)[number]["id"];

export function ThemeToggle({ className }: { className?: string }) {
  const [theme, setTheme] = useState<ThemeId>("light");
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
      <span className="flex h-10 items-center rounded-xl bg-black px-2 ring-1 ring-[#2f6bff]/40 transition-transform duration-500 ease-[cubic-bezier(.16,1,.3,1)] group-hover:scale-105 sm:h-11">
        <img
          src={BRAND.logo.wordmark}
          alt=""
          width={703}
          height={271}
          className="h-[86%] w-auto"
          decoding="async"
        />
      </span>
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
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id)),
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
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [hovered, setHovered] = useState<string | null>(null);
  const active = useActiveSection();
  const { scrollY } = useScroll();

  // Compact once scrolled; tuck away while reading down, return on any upward scroll.
  useMotionValueEvent(scrollY, "change", (y) => {
    const prev = scrollY.getPrevious() ?? 0;
    setScrolled(y > 12);
    setHidden(y > prev && y > 320);
  });
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <motion.header
      className="fixed inset-x-0 top-0 z-50 px-3 pt-3 sm:px-5 sm:pt-4"
      initial={{ y: -110, opacity: 0 }}
      animate={{ y: hidden && !open ? -110 : 0, opacity: 1 }}
      transition={{ duration: 0.7, ease }}
      onFocusCapture={() => setHidden(false)}
    >
      <nav
        aria-label="Main"
        className={cn(
          "glass relative mx-auto flex items-center justify-between rounded-full pl-4 pr-2 transition-[max-width,height,box-shadow] duration-500 ease-[cubic-bezier(.16,1,.3,1)] sm:pl-5",
          scrolled ? "h-14 max-w-5xl shadow-xl" : "h-16 max-w-6xl",
        )}
      >
        <Logo />
        <ul className="hidden items-center gap-1 md:flex" onMouseLeave={() => setHovered(null)}>
          {NAV.map((n, i) => (
            <motion.li
              key={n.hash}
              className="relative"
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease, delay: 0.35 + i * 0.07 }}
              onMouseEnter={() => setHovered(n.hash)}
            >
              {hovered === n.hash && (
                <motion.span
                  layoutId="nav-hover"
                  className="absolute inset-0 rounded-full bg-s-ink/[0.07]"
                  transition={{ type: "spring", stiffness: 420, damping: 34 }}
                  aria-hidden
                />
              )}
              <Link
                to="/"
                hash={n.hash}
                activeOptions={{ includeHash: true }}
                aria-current={active === n.hash ? "location" : undefined}
                className={cn(
                  "relative block rounded-full px-4 py-2 text-[15px] font-semibold transition-colors",
                  active === n.hash ? "text-s-ink" : "text-s-muted hover:text-s-ink",
                )}
              >
                {n.label}
              </Link>
              {active === n.hash && (
                <motion.span
                  layoutId="nav-active"
                  className="absolute -bottom-0.5 left-1/2 size-1 -translate-x-1/2 rounded-full bg-s-brand"
                  transition={{ type: "spring", stiffness: 380, damping: 30 }}
                  aria-hidden
                />
              )}
            </motion.li>
          ))}
        </ul>
        <motion.div
          className="flex items-center gap-2"
          initial={{ opacity: 0, x: 12 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.7, ease, delay: 0.55 }}
        >
          <ThemeToggle className="hidden sm:inline-flex" />
          <Link
            to={account.to}
            title={account.label}
            className="hidden size-11 place-items-center rounded-full text-s-muted transition-colors hover:bg-s-ink/[0.07] hover:text-s-ink md:grid"
          >
            <UserRound className="size-5" aria-hidden />
            <span className="sr-only">{account.label}</span>
          </Link>
          <Link to="/book" className="s-btn s-btn-solid s-btn-shine hidden min-h-11 sm:inline-flex">
            Book now <ArrowRight aria-hidden />
          </Link>
          <button
            type="button"
            className="grid size-11 place-items-center rounded-full md:hidden"
            aria-expanded={open}
            aria-controls="mobile-menu"
            onClick={() => setOpen((o) => !o)}
          >
            <AnimatePresence mode="wait" initial={false}>
              <motion.span
                key={open ? "x" : "menu"}
                initial={{ rotate: -90, opacity: 0 }}
                animate={{ rotate: 0, opacity: 1 }}
                exit={{ rotate: 90, opacity: 0 }}
                transition={{ duration: 0.2 }}
              >
                {open ? <X className="size-5" /> : <Menu className="size-5" />}
              </motion.span>
            </AnimatePresence>
            <span className="sr-only">{open ? "Close menu" : "Open menu"}</span>
          </button>
        </motion.div>
      </nav>
      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-menu"
            initial={{ opacity: 0, y: -12, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -12, scale: 0.98 }}
            transition={{ duration: 0.35, ease }}
            className="glass mx-auto mt-2 max-w-6xl origin-top rounded-3xl p-3 md:hidden"
          >
            <ul>
              {NAV.map((n, i) => (
                <motion.li
                  key={n.hash}
                  initial={{ opacity: 0, x: -16 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.4, ease, delay: 0.05 + i * 0.05 }}
                >
                  <Link
                    to="/"
                    hash={n.hash}
                    onClick={() => setOpen(false)}
                    className="block rounded-2xl px-4 py-3 text-lg font-bold"
                  >
                    {n.label}
                  </Link>
                </motion.li>
              ))}
              <motion.li
                initial={{ opacity: 0, x: -16 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.4, ease, delay: 0.05 + NAV.length * 0.05 }}
              >
                <Link
                  to={account.to}
                  onClick={() => setOpen(false)}
                  className="flex items-center gap-2 rounded-2xl px-4 py-3 text-lg font-bold"
                >
                  <UserRound className="size-5 text-s-brand" aria-hidden /> {account.label}
                </Link>
              </motion.li>
            </ul>
            <div className="mt-2 flex items-center justify-between gap-3 border-t border-s-line px-2 pt-4">
              <ThemeToggle />
              <Link to="/book" onClick={() => setOpen(false)} className="s-btn s-btn-solid">
                Book now <ArrowRight aria-hidden />
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}

function Footer() {
  return (
    <footer className="border-t border-s-line px-5 pb-10 pt-16 sm:px-8">
      <div className="mx-auto grid max-w-6xl gap-10 md:grid-cols-[1.4fr_1fr_1fr]">
        <div>
          <Link to="/" aria-label={`${BRAND.productName} home`} className="block w-fit">
            <img
              src={BRAND.logo.fullSmall}
              alt=""
              width={640}
              height={427}
              loading="lazy"
              decoding="async"
              className="w-64 rounded-2xl ring-1 ring-[#2f6bff]/30 sm:w-72"
            />
          </Link>
          <p className="mt-4 max-w-sm text-s-muted">
            {BRAND.tagline} {BRAND.positioning.join(" • ")}.
          </p>
          <p className="mt-3 flex items-center gap-2 text-sm text-s-muted">
            <MapPin className="size-4 text-s-brand" aria-hidden /> Mobile service · {BRAND.location}
          </p>
          <a
            href={BRAND.instagram.url}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-2 flex w-fit items-center gap-2 text-sm font-semibold text-s-ink hover:text-s-brand"
          >
            <Instagram className="size-4 text-s-brand" aria-hidden /> {BRAND.instagram.handle}
          </a>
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
          <p className="text-sm font-bold">Booking</p>
          <ul className="mt-4 space-y-2.5 text-s-muted">
            <li>
              <a
                href={BRAND.instagram.url}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-s-ink"
              >
                {BRAND.bookingMethod} on Instagram
              </a>
            </li>
            <li>
              <Link to="/book" className="hover:text-s-ink">
                Book online
              </Link>
            </li>
            <li>
              <Link to="/auth" className="hover:text-s-ink">
                Sign in
              </Link>
            </li>
          </ul>
        </div>
      </div>
      <div className="mx-auto mt-14 flex max-w-6xl flex-wrap items-center justify-between gap-4 border-t border-s-line pt-6 text-sm text-s-muted">
        <p>
          © {new Date().getFullYear()} {BRAND.productName} · {BRAND.location}. Prices shown are
          starting rates.
        </p>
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
