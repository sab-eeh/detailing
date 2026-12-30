import * as Dialog from "@radix-ui/react-dialog";
import { ArrowUpRight, Instagram, Play, X } from "lucide-react";
import { CLIENT } from "@/lib/brand";
import { cn } from "@/lib/utils";
import { REELS, type Reel } from "./content";
import { external, SECTION, SectionHeading, WRAP } from "./ui";

const reelUrl = (code: string) => `https://www.instagram.com/reel/${code}/`;

export function Reels({ onPlay }: { onPlay: (code: string) => void }) {
  return (
    <section id="reels" className={cn("radiant-dark", SECTION)}>
      <div className={cn(WRAP, "flex flex-wrap items-end justify-between gap-x-8 gap-y-6")}>
        <SectionHeading>Ride along on Instagram</SectionHeading>
        <a href={CLIENT.instagram.url} {...external} className="s-btn s-btn-line">
          <Instagram aria-hidden /> @{CLIENT.instagram.handle}
        </a>
      </div>
      <ul
        aria-label="Instagram reels"
        className="mx-auto mt-10 flex max-w-[82rem] snap-x snap-mandatory scroll-px-5 gap-3 overflow-x-auto px-5 pb-4 [scrollbar-color:#4db5f2_transparent] [scrollbar-width:thin] sm:scroll-px-8 sm:gap-5 sm:px-8 lg:scroll-px-10 lg:px-10"
      >
        {REELS.map((r) => (
          <li key={r.code} className="w-[58vw] max-w-[14.5rem] shrink-0 snap-start">
            <ReelCard reel={r} onPlay={onPlay} />
          </li>
        ))}
      </ul>
    </section>
  );
}

function ReelCard({ reel, onPlay }: { reel: Reel; onPlay: (code: string) => void }) {
  const src = `/images/radiant/reel-${reel.code}`;
  return (
    <button
      type="button"
      onClick={() => onPlay(reel.code)}
      aria-label={`Play reel: ${reel.title}, ${reel.place}`}
      className="group block w-full text-left"
    >
      <span className="relative block overflow-hidden rounded-lg">
        <img
          src={`${src}.webp`}
          srcSet={`${src}-400.webp 400w, ${src}.webp 720w`}
          sizes="232px"
          alt=""
          width={720}
          height={1280}
          loading="lazy"
          decoding="async"
          className="aspect-[9/16] w-full object-cover"
        />
        <span className="absolute bottom-3 left-3 grid size-12 place-items-center rounded-full bg-white text-black transition-colors group-hover:bg-s-brand">
          <Play className="size-5 fill-current" aria-hidden />
        </span>
      </span>
      <span className="mt-3 block font-semibold leading-snug">{reel.title}</span>
      <span className="mt-0.5 block text-base text-s-muted">{reel.place}</span>
    </button>
  );
}

/** Plays the reel in Instagram's own embed, so views count for the business. */
export function ReelDialog({ code, onClose }: { code: string | null; onClose: () => void }) {
  const title = REELS.find((r) => r.code === code)?.title ?? "Instagram reel";
  return (
    <Dialog.Root open={code !== null} onOpenChange={(o) => !o && onClose()}>
      <Dialog.Portal>
        <Dialog.Overlay className="fixed inset-0 z-50 bg-black/85 data-[state=open]:animate-in data-[state=open]:fade-in" />
        <Dialog.Content
          aria-describedby={undefined}
          className="site radiant fixed top-1/2 left-1/2 z-50 w-[min(100%-2rem,25rem)] -translate-1/2 overflow-hidden rounded-xl"
        >
          <Dialog.Title className="sr-only">{title}</Dialog.Title>
          <div className="flex items-center justify-between gap-3 py-2 pr-2 pl-4">
            {code && (
              <a
                href={reelUrl(code)}
                {...external}
                className="inline-flex min-h-11 items-center gap-1.5 font-semibold hover:underline"
              >
                Open on Instagram <ArrowUpRight className="size-4" aria-hidden />
              </a>
            )}
            <Dialog.Close
              aria-label="Close reel"
              className="grid size-11 place-items-center rounded-full hover:bg-s-card-2"
            >
              <X className="size-5" aria-hidden />
            </Dialog.Close>
          </div>
          {code && (
            <iframe
              key={code}
              src={`${reelUrl(code)}embed/`}
              title={title}
              allow="autoplay; encrypted-media; fullscreen; picture-in-picture"
              allowFullScreen
              className="block h-[min(44rem,calc(100dvh-7rem))] w-full border-0 bg-s-card-2"
            />
          )}
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
