import * as Dialog from "@radix-ui/react-dialog";
import { ChevronLeft, ChevronRight, Play, X } from "lucide-react";
import { useRef } from "react";
import { GALLERY } from "./content";

const round =
  "grid size-12 shrink-0 place-items-center rounded-full bg-s-card transition-colors hover:bg-white hover:text-black";

export function Lightbox({
  index,
  onIndex,
  onPlay,
}: {
  index: number | null;
  onIndex: (i: number | null) => void;
  onPlay: (code: string) => void;
}) {
  const startX = useRef<number | null>(null);
  const item = index === null ? null : GALLERY[index];
  const move = (by: number) =>
    index !== null && onIndex((index + by + GALLERY.length) % GALLERY.length);

  return (
    <Dialog.Root open={item !== null} onOpenChange={(o) => !o && onIndex(null)}>
      <Dialog.Portal>
        <Dialog.Content
          onKeyDown={(e) => {
            if (e.key === "ArrowRight") move(1);
            if (e.key === "ArrowLeft") move(-1);
          }}
          className="site radiant radiant-dark fixed inset-0 z-50 grid h-dvh grid-cols-[minmax(0,1fr)] grid-rows-[auto_minmax(0,1fr)_auto] gap-4 p-4 pb-[calc(1rem+env(safe-area-inset-bottom))] data-[state=open]:animate-in data-[state=open]:fade-in sm:p-6"
        >
          {item && index !== null && (
            <>
              <div className="flex items-center justify-between">
                <p className="text-s-muted" aria-live="polite">
                  Photo {index + 1} of {GALLERY.length}
                </p>
                <Dialog.Close aria-label="Close photos" className={round}>
                  <X className="size-6" aria-hidden />
                </Dialog.Close>
              </div>
              <div
                className="flex min-h-0 touch-pan-y items-center justify-center"
                onPointerDown={(e) => (startX.current = e.clientX)}
                onPointerUp={(e) => {
                  const dx = e.clientX - (startX.current ?? e.clientX);
                  startX.current = null;
                  if (Math.abs(dx) > 50) move(dx < 0 ? 1 : -1);
                }}
              >
                <img
                  key={item.id}
                  src={`/images/radiant/gallery-${item.id}.webp`}
                  alt={item.alt}
                  width={item.size[0]}
                  height={item.size[1]}
                  draggable={false}
                  className="max-h-full w-auto max-w-full rounded-lg object-contain motion-safe:animate-in motion-safe:fade-in"
                />
              </div>
              <div className="mx-auto flex w-full max-w-3xl flex-wrap items-center justify-between gap-x-6 gap-y-4">
                <div className="min-w-0 flex-[1_1_16rem]">
                  <Dialog.Title className="text-xl !font-semibold">{item.title}</Dialog.Title>
                  <Dialog.Description className="mt-0.5 text-base text-s-muted">
                    {item.text}
                  </Dialog.Description>
                </div>
                <div className="flex items-center gap-3">
                  <button
                    type="button"
                    onClick={() => move(-1)}
                    aria-label="Previous photo"
                    className={round}
                  >
                    <ChevronLeft className="size-6" aria-hidden />
                  </button>
                  <button
                    type="button"
                    onClick={() => move(1)}
                    aria-label="Next photo"
                    className={round}
                  >
                    <ChevronRight className="size-6" aria-hidden />
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      onIndex(null);
                      onPlay(item.reel);
                    }}
                    className="s-btn s-btn-brand !min-h-12"
                  >
                    <Play aria-hidden /> Watch the reel
                  </button>
                </div>
              </div>
            </>
          )}
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
