import * as Dialog from "@radix-ui/react-dialog";
import { Menu, Phone, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { CLIENT } from "@/lib/brand";
import { cn } from "@/lib/utils";
import { NAV } from "./content";
import { external, Logo, TEL, WRAP } from "./ui";

/** Id of the nav section the reader is currently in. */
function useActiveSection() {
  const [active, setActive] = useState("");
  useEffect(() => {
    const seen = new Map<string, boolean>();
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) seen.set(e.target.id, e.isIntersecting);
        setActive(NAV.find((n) => seen.get(n.id))?.id ?? "");
      },
      { rootMargin: "-35% 0px -60% 0px" },
    );
    for (const n of NAV) {
      const el = document.getElementById(n.id);
      if (el) io.observe(el);
    }
    return () => io.disconnect();
  }, []);
  return active;
}

export function Header() {
  const active = useActiveSection();
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-40 text-white transition-colors duration-300 before:absolute before:inset-x-0 before:top-0 before:-z-10 before:h-32 before:bg-gradient-to-b before:from-black/85 before:to-transparent before:transition-opacity",
        scrolled && "bg-[#07090c] before:opacity-0",
      )}
    >
      <div className={cn(WRAP, "flex h-[4.75rem] items-center justify-between gap-6")}>
        <a href="#top" className="shrink-0 rounded-md">
          <Logo className="h-[3.4rem]" />
        </a>
        <nav aria-label="Main" className="hidden lg:block">
          <ul className="flex items-center gap-1 text-[0.98rem] font-medium">
            {NAV.map((n) => (
              <li key={n.id}>
                <a
                  href={`#${n.id}`}
                  aria-current={active === n.id ? "true" : undefined}
                  className="relative block rounded-md px-3.5 py-3 text-white/80 transition-colors after:absolute after:inset-x-3.5 after:bottom-1.5 after:h-0.5 after:origin-left after:scale-x-0 after:bg-s-brand after:transition-transform after:duration-300 hover:text-white hover:after:scale-x-100 aria-[current]:text-white aria-[current]:after:scale-x-100"
                >
                  {n.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <div className="flex items-center gap-2 sm:gap-4">
          <a
            href={TEL}
            className="hidden min-h-11 items-center gap-2 rounded-md px-2 font-medium hover:underline md:inline-flex"
          >
            <Phone className="size-4 text-s-brand" aria-hidden /> {CLIENT.phone}
          </a>
          <a href="#quote" className="s-btn s-btn-brand !min-h-12 max-sm:hidden">
            Get a quote
          </a>
          <MobileMenu />
        </div>
      </div>
    </header>
  );
}

function MobileMenu() {
  const [open, setOpen] = useState(false);
  const target = useRef<string | null>(null);
  // Scroll only after the dialog has released the page, otherwise the jump is lost.
  const go = (id: string) => (e: React.MouseEvent) => {
    e.preventDefault();
    target.current = id;
    setOpen(false);
  };
  return (
    <Dialog.Root open={open} onOpenChange={setOpen}>
      <Dialog.Trigger
        aria-label="Open menu"
        className="-mr-2 grid size-12 place-items-center rounded-md lg:hidden"
      >
        <Menu className="size-7" aria-hidden />
      </Dialog.Trigger>
      <Dialog.Portal>
        <Dialog.Content
          aria-describedby={undefined}
          onCloseAutoFocus={(e) => {
            const id = target.current;
            target.current = null;
            if (!id) return;
            e.preventDefault();
            history.pushState(null, "", `#${id}`);
            document.getElementById(id)?.scrollIntoView();
          }}
          className="site radiant radiant-dark r-menu fixed inset-0 z-50 flex flex-col overflow-y-auto overscroll-contain pb-[calc(1.25rem+env(safe-area-inset-bottom))]"
        >
          <Dialog.Title className="sr-only">Menu</Dialog.Title>
          <div className={cn(WRAP, "flex h-[4.75rem] shrink-0 items-center justify-between")}>
            <Logo className="h-[3.4rem]" />
            <Dialog.Close
              aria-label="Close menu"
              className="-mr-2 grid size-12 place-items-center rounded-md"
            >
              <X className="size-7" aria-hidden />
            </Dialog.Close>
          </div>
          <nav aria-label="Mobile" className={cn(WRAP, "py-4")}>
            <ul className="divide-y divide-s-line border-y border-s-line">
              {NAV.map((n) => (
                <li key={n.id}>
                  <a
                    href={`#${n.id}`}
                    onClick={go(n.id)}
                    className="r-display block py-[clamp(0.7rem,2.1vh,1.15rem)] text-[1.7rem] active:text-s-brand"
                  >
                    {n.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
          <div className={cn(WRAP, "mt-auto grid gap-3 pt-4")}>
            <a href="#quote" onClick={go("quote")} className="s-btn s-btn-brand">
              Get a quote
            </a>
            <a href={TEL} className="s-btn s-btn-line">
              <Phone aria-hidden /> {CLIENT.phone}
            </a>
            <ul className="flex justify-center gap-6 text-s-muted">
              {[
                ["Instagram", CLIENT.instagram.url],
                ["TikTok", CLIENT.tiktokUrl],
                ["Facebook", CLIENT.facebookUrl],
              ].map(([label, href]) => (
                <li key={label}>
                  <a href={href} {...external} className="inline-flex min-h-11 items-center">
                    {label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}

/** Call and quote, one thumb away. Steps aside while the hero buttons or the quote form are on screen. */
export function MobileBar() {
  const [hidden, setHidden] = useState(true);
  useEffect(() => {
    const visible = new Set<string>();
    const io = new IntersectionObserver((entries) => {
      for (const e of entries) visible[e.isIntersecting ? "add" : "delete"](e.target.id);
      setHidden(visible.size > 0);
    });
    for (const id of ["hero-actions", "quote"]) {
      const el = document.getElementById(id);
      if (el) io.observe(el);
    }
    return () => io.disconnect();
  }, []);
  return (
    <nav
      aria-label="Quick contact"
      inert={hidden}
      className={cn(
        "radiant-dark fixed inset-x-0 bottom-0 z-30 grid grid-cols-[minmax(0,1fr)_minmax(0,1.4fr)] gap-3 border-t border-s-line px-4 pt-3 pb-[calc(0.75rem+env(safe-area-inset-bottom))] transition-[translate,visibility] duration-300 md:hidden",
        hidden && "invisible translate-y-full",
      )}
    >
      <a href={TEL} className="s-btn s-btn-line !px-3">
        <Phone aria-hidden /> Call
      </a>
      <a href="#quote" className="s-btn s-btn-brand !px-3">
        Get a quote
      </a>
    </nav>
  );
}
