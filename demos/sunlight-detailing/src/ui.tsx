import { clsx, type ClassValue } from "clsx";
import { useEffect, useRef, useState } from "react";
import { twMerge } from "tailwind-merge";
import { LOGO_CAR, LOGO_RAYS } from "./logo-paths";

export const ease = [0.16, 1, 0.3, 1] as const;
export const cn = (...c: ClassValue[]) => twMerge(clsx(c));

/** The business's own car-and-sunrays mark. `full` adds the arched name, as on their logo. */
export function Mark({ full = false, className }: { full?: boolean; className?: string }) {
  return (
    <svg
      viewBox="100 20 880 495"
      className={className}
      role={full ? "img" : undefined}
      aria-label={full ? "Sunlight Detailing" : undefined}
      aria-hidden={full ? undefined : true}
    >
      <path fill="var(--ray, #fddc00)" d={LOGO_RAYS} />
      <path fill="currentColor" d={LOGO_CAR} />
      {full && (
        <>
          <path id="logo-arc" d="M352 318 A212 212 0 0 1 728 318" fill="none" />
          <text
            fill="var(--ray, #fddc00)"
            className="font-display"
            fontSize="70"
            fontWeight="800"
            style={{ fontStretch: "100%" }}
            textAnchor="middle"
          >
            <textPath href="#logo-arc" startOffset="50%">
              Sunlight
            </textPath>
          </text>
        </>
      )}
    </svg>
  );
}

// Ray angles follow the logo: level with the horizon at each side, fanned across the top.
const RAYS = [
  [-179, 0.2],
  [-162, 0.4],
  [-141, 0.92],
  [-119, 1],
  [-99, 1],
  [-81, 1],
  [-61, 1],
  [-39, 0.92],
  [-18, 0.4],
  [-1, 0.2],
] as const;
/** The logo's rays at page scale. The point they fan from is the centre of the SVG. */
export function Rays({
  inner,
  outer,
  className,
  animate = false,
}: {
  inner: number;
  outer: number;
  className?: string;
  animate?: boolean;
}) {
  return (
    <svg
      viewBox={`${-outer} ${-outer} ${outer * 2} ${outer * 2}`}
      className={cn("pointer-events-none absolute overflow-visible", className)}
      style={{ width: outer * 2, height: outer * 2, maxWidth: "none" }}
      aria-hidden
    >
      {RAYS.map(([deg, len], i) => {
        const end = inner + (outer - inner) * len;
        return (
          <g key={deg} transform={`rotate(${deg})`}>
            <polygon
              className={animate ? "ray-in" : undefined}
              style={
                animate
                  ? {
                      animationDelay: `${0.25 + Math.abs(i - 4.5) * 0.07}s`,
                      transformOrigin: `${inner}px 0`,
                    }
                  : undefined
              }
              points={`${inner},-4 ${end},${-end * 0.022} ${end},${end * 0.022} ${inner},4`}
              fill="var(--ray, #fddc00)"
            />
          </g>
        );
      })}
    </svg>
  );
}

/** Muted loop that only downloads and plays while on screen, and never for reduced motion. */
export function LoopVideo({
  name,
  label,
  className,
  eager = false,
}: {
  name: string;
  label: string;
  className?: string;
  eager?: boolean;
}) {
  const ref = useRef<HTMLVideoElement>(null);
  const [load, setLoad] = useState(eager);
  useEffect(() => {
    const v = ref.current;
    if (!v || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const io = new IntersectionObserver(
      ([e]) => {
        if (e?.isIntersecting) {
          setLoad(true);
          v.play().catch(() => {});
        } else v.pause();
      },
      { threshold: 0.35 },
    );
    io.observe(v);
    return () => io.disconnect();
  }, [load]);
  return (
    <video
      ref={ref}
      src={load ? `/videos/${name}.mp4` : undefined}
      poster={`/images/${name}.webp`}
      aria-label={label}
      className={className}
      muted
      loop
      playsInline
      preload={eager ? "auto" : "none"}
    />
  );
}
