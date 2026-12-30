import { BRAND } from "@/lib/brand";
import { cn } from "@/lib/utils";

/** Emblem plus wordmark from the brand sprite. Ink follows currentColor; compact shows the emblem. */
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
      <svg
        viewBox="0 0 386 188"
        aria-hidden
        className={compact ? "h-auto w-11" : "h-full w-auto shrink-0"}
      >
        <use href={`${BRAND.logoSprite}#emblem`} />
      </svg>
      {!compact && (
        <svg viewBox="0 0 404 48" aria-hidden className="h-[44%] w-auto shrink-0">
          <use href={`${BRAND.logoSprite}#wordmark`} />
        </svg>
      )}
      <span className="sr-only">{BRAND.productName}</span>
    </span>
  );
}
