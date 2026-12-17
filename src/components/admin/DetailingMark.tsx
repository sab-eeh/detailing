import { BRAND } from "@/lib/brand";
import { cn } from "@/lib/utils";

/** Tile with two light streaks: the reflection a fresh clearcoat throws back. */
export function BrandGlyph({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 32 32" className={className} aria-hidden>
      <rect width="32" height="32" rx="8" fill="#1f4ed6" />
      <path d="M8 23 18.5 8h4.5L12.5 23Z" fill="#fff" />
      <path d="M15.5 23 22 14h3.5L19 23Z" fill="#fff" fillOpacity=".55" />
    </svg>
  );
}

/** Product logo: glyph alone when compact, glyph + wide-set wordmark otherwise. Text follows currentColor. */
export function DetailingMark({
  compact = false,
  className = "",
}: {
  dark?: boolean;
  compact?: boolean;
  className?: string;
}) {
  return (
    <span className={cn("inline-flex h-9 shrink-0 items-center gap-2.5", className)}>
      <BrandGlyph className="aspect-square h-full w-auto" />
      {compact ? (
        <span className="sr-only">{BRAND.productName}</span>
      ) : (
        <span className="whitespace-nowrap text-[17px] font-extrabold tracking-[-0.02em] [font-stretch:118%]">
          {BRAND.productName}
        </span>
      )}
    </span>
  );
}
