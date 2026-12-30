import { Link } from "@tanstack/react-router";
import { CalendarDays, Instagram, MessageCircle, Phone } from "lucide-react";
import { useEffect, useState } from "react";
import { BRAND, MESSAGE, TEL_HREF } from "@/lib/brand";
import { cn } from "@/lib/utils";

const item =
  "grid min-h-12 place-items-center rounded-2xl transition-colors hover:bg-current/10 active:bg-current/15";

/**
 * Phone and tablet action bar. Steps aside while the booking section is on screen, because the
 * booking flow has its own bar with the running total in the same spot.
 */
export function MobileBar() {
  const [away, setAway] = useState(false);
  useEffect(() => {
    const el = document.getElementById("booking");
    if (!el) return;
    const io = new IntersectionObserver(([e]) => setAway(!!e?.isIntersecting), {
      rootMargin: "0px 0px -15% 0px",
    });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <nav
      aria-label="Quick actions"
      inert={away}
      className={cn(
        "fixed inset-x-0 bottom-0 z-30 border-t border-s-line bg-s-bg/90 px-2 pb-[max(0.375rem,env(safe-area-inset-bottom))] pt-1.5 text-s-ink backdrop-blur-xl transition-transform duration-300 lg:hidden",
        away && "translate-y-full",
      )}
    >
      <div
        className={cn(
          "mx-auto grid max-w-xl items-center gap-1",
          TEL_HREF
            ? "grid-cols-[repeat(3,minmax(0,1fr))_minmax(0,2fr)]"
            : "grid-cols-[repeat(2,minmax(0,1fr))_minmax(0,2fr)]",
        )}
      >
        {TEL_HREF && (
          <a href={TEL_HREF} aria-label="Call" className={item}>
            <Phone className="size-6" aria-hidden />
          </a>
        )}
        <a
          {...MESSAGE.link}
          aria-label={BRAND.phone ? "Text" : "Message on Instagram"}
          className={item}
        >
          <MessageCircle className="size-6" aria-hidden />
        </a>
        <a
          aria-label="Instagram"
          href={BRAND.instagram.url}
          target="_blank"
          rel="noreferrer"
          className={item}
        >
          <Instagram className="size-6" aria-hidden />
        </a>
        <Link to="/" hash="booking" className="s-btn s-btn-brand min-h-12 px-3 shadow-none">
          <CalendarDays aria-hidden className="max-[359px]:hidden" /> Book now
        </Link>
      </div>
    </nav>
  );
}
