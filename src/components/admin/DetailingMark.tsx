import { BRAND } from "@/lib/brand";
import { cn } from "@/lib/utils";

/** Wide-set wordmark with a brand-blue full stop. Text follows currentColor; compact shows the initial. */
export function DetailingMark({
  compact = false,
  className = "",
}: {
  dark?: boolean;
  compact?: boolean;
  className?: string;
}) {
  return (
    <span
      className={cn(
        "inline-flex h-9 shrink-0 items-center whitespace-nowrap font-logo uppercase leading-none",
        className,
      )}
    >
      {compact ? (
        <>
          <span aria-hidden className="text-[20px]">
            {BRAND.productName.charAt(0)}
            <span className="text-[#1f4ed6]">.</span>
          </span>
          <span className="sr-only">{BRAND.productName}</span>
        </>
      ) : (
        <span className="text-[15px] tracking-[0.14em] sm:text-[17px]">
          {BRAND.productName}
          <span aria-hidden className="text-[#1f4ed6]">
            .
          </span>
        </span>
      )}
    </span>
  );
}
