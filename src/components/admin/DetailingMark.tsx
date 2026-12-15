import { BRAND } from "@/lib/brand";
import { cn } from "@/lib/utils";

/** Business logo: mascot mark when compact, chrome-and-blue wordmark otherwise (works on light and dark surfaces). */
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
        "inline-flex shrink-0 items-center justify-center overflow-hidden rounded-lg bg-black",
        compact ? "aspect-square h-8" : "h-11 px-2",
        className,
      )}
    >
      <img
        src={compact ? BRAND.logo.mark : BRAND.logo.wordmark}
        alt={BRAND.demoBusiness.name}
        className={compact ? "h-full w-full object-cover" : "h-[85%] w-auto"}
        decoding="async"
      />
    </span>
  );
}
