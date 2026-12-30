import { BRAND } from "@/lib/brand";
import { cn } from "@/lib/utils";

const { sprite, emblem, wordmark, full } = BRAND.logo;
const symbol = (id: string) => <use href={`${sprite}#${id}`} />;

/**
 * Brand logo from the sprite. Ink follows currentColor; compact shows the emblem alone. Brands
 * without a separate wordmark use their full logo as one lockup.
 */
export function DetailingMark({
  compact = false,
  className = "",
}: {
  dark?: boolean;
  compact?: boolean;
  className?: string;
}) {
  const mark = compact || wordmark ? emblem : full;
  return (
    <span className={cn("inline-flex h-9 shrink-0 items-center gap-2.5", className)}>
      <svg
        viewBox={mark.viewBox}
        aria-hidden
        className={compact ? "h-auto w-11" : "h-full w-auto shrink-0"}
      >
        {symbol(mark.id)}
      </svg>
      {!compact && wordmark && (
        <svg viewBox={wordmark.viewBox} aria-hidden className="h-[44%] w-auto shrink-0">
          {symbol(wordmark.id)}
        </svg>
      )}
      <span className="sr-only">{BRAND.productName}</span>
    </span>
  );
}
