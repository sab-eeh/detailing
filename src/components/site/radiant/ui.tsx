import { Star } from "lucide-react";
import type { ReactNode } from "react";
import { CLIENT } from "@/lib/brand";
import { cn } from "@/lib/utils";

export const TEL = `tel:${CLIENT.phoneE164}`;
export const WRAP = "mx-auto w-full max-w-[82rem] px-5 sm:px-8 lg:px-10";
export const SECTION = "py-20 sm:py-24 lg:py-32";
export const external = { target: "_blank", rel: "noreferrer" } as const;

/** Drawn for dark backgrounds, like the version the business uses on its videos. */
export function Logo({ className }: { className?: string }) {
  return (
    <img
      src="/images/radiant/logo-dark.webp"
      alt={CLIENT.fullName}
      width={638}
      height={329}
      className={cn("w-auto", className)}
    />
  );
}

export function Stars({ className }: { className?: string }) {
  return (
    <span
      role="img"
      aria-label="5 out of 5 stars"
      className={cn("inline-flex gap-0.5 text-[#f5b301]", className)}
    >
      {[0, 1, 2, 3, 4].map((i) => (
        <Star key={i} className="size-[1.05em] fill-current" aria-hidden />
      ))}
    </span>
  );
}

export function SectionHeading({
  children,
  lead,
  className,
}: {
  children: ReactNode;
  lead?: ReactNode;
  className?: string;
}) {
  return (
    <div className={className}>
      <h2 className="r-display text-[clamp(1.95rem,4.2vw,3.6rem)]">{children}</h2>
      {lead && <p className="mt-5 max-w-[34rem] text-lg text-s-muted">{lead}</p>}
    </div>
  );
}

/** A photo from /images/radiant with its 480px variant. */
export function Photo({
  name,
  alt,
  width,
  height,
  sizes,
  className,
  eager,
}: {
  name: string;
  alt: string;
  width: number;
  height: number;
  sizes: string;
  className?: string;
  eager?: boolean;
}) {
  const src = `/images/radiant/${name}`;
  return (
    <img
      src={`${src}.webp`}
      srcSet={`${src}-480.webp 480w, ${src}.webp ${width}w`}
      sizes={sizes}
      alt={alt}
      width={width}
      height={height}
      loading={eager ? "eager" : "lazy"}
      decoding="async"
      className={cn("size-full object-cover", className)}
    />
  );
}
