import { CircleAlert, ImagePlus, X } from "lucide-react";
import { useRef, useState } from "react";
import { cn } from "@/lib/utils";
import { MAX_PHOTO_MB, MAX_PHOTOS } from "./request";
import type { Quote, QuotePhoto } from "./useQuote";

export function PhotoPicker({
  quote: { photos, photoProblems, addPhotos, removePhoto },
}: {
  quote: Quote;
}) {
  const input = useRef<HTMLInputElement>(null);
  const [over, setOver] = useState(false);
  const full = photos.length >= MAX_PHOTOS;
  return (
    <div>
      <p id="quote-photos-label" className="font-semibold">
        Photos <span className="font-normal text-s-muted">(optional)</span>
      </p>
      <p id="quote-photos-help" className="mt-1 text-base text-s-muted">
        Outside, inside and any problem spots. Up to {MAX_PHOTOS} photos, {MAX_PHOTO_MB} MB each.
      </p>
      <button
        type="button"
        disabled={full}
        onClick={() => input.current?.click()}
        aria-describedby="quote-photos-help"
        onDragOver={(e) => {
          e.preventDefault();
          setOver(true);
        }}
        onDragLeave={() => setOver(false)}
        onDrop={(e) => {
          e.preventDefault();
          setOver(false);
          if (!full) addPhotos([...e.dataTransfer.files]);
        }}
        className={cn(
          "mt-3 flex w-full items-center justify-center gap-3 rounded-[0.625rem] border-2 border-dashed border-[rgb(11_13_16/0.4)] bg-s-card-2 px-4 py-7 font-semibold transition-colors hover:border-s-ink disabled:cursor-not-allowed disabled:opacity-60",
          over && "border-s-ink bg-[#dff1fd]",
        )}
      >
        <ImagePlus className="size-6" aria-hidden />
        {full ? (
          "That's the maximum"
        ) : (
          <span>
            Add photos<span className="hidden font-normal md:inline"> or drop them here</span>
          </span>
        )}
      </button>
      <input
        ref={input}
        type="file"
        accept="image/*,.heic,.heif"
        multiple
        tabIndex={-1}
        aria-labelledby="quote-photos-label"
        className="sr-only"
        onChange={(e) => {
          addPhotos([...(e.target.files ?? [])]);
          e.target.value = "";
        }}
      />
      <div role="status">
        {photoProblems.map((p) => (
          <p
            key={p}
            className="mt-2 flex items-start gap-1.5 text-base font-medium break-words text-[#b3261e]"
          >
            <CircleAlert className="mt-1 size-4 shrink-0" aria-hidden />
            <span className="min-w-0">{p}</span>
          </p>
        ))}
      </div>
      {photos.length > 0 && (
        <ul
          aria-label="Added photos"
          className="mt-4 grid grid-cols-[repeat(3,minmax(0,1fr))] gap-3 sm:grid-cols-[repeat(4,minmax(0,1fr))]"
        >
          {photos.map((p) => (
            <Preview key={p.id} photo={p} onRemove={() => removePhoto(p.id)} />
          ))}
        </ul>
      )}
    </div>
  );
}

function Preview({ photo, onRemove }: { photo: QuotePhoto; onRemove: () => void }) {
  // Most desktop browsers can't draw HEIC, the iPhone format: show its name instead.
  const [broken, setBroken] = useState(false);
  return (
    <li className="relative aspect-square overflow-hidden rounded-lg bg-s-card-2">
      {broken ? (
        <span className="grid size-full place-items-center p-2 text-center text-sm break-all">
          {photo.file.name}
        </span>
      ) : (
        <img
          src={photo.url}
          alt={photo.file.name}
          onError={() => setBroken(true)}
          className="size-full object-cover"
        />
      )}
      <button
        type="button"
        onClick={onRemove}
        aria-label={`Remove ${photo.file.name}`}
        className="absolute top-0 right-0 grid size-11 place-items-center"
      >
        <span className="grid size-8 place-items-center rounded-full bg-black/80 text-white">
          <X className="size-4" aria-hidden />
        </span>
      </button>
    </li>
  );
}
