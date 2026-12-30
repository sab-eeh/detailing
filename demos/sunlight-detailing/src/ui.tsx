import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import { LOGO_CAR, LOGO_RAYS } from "./logo-paths";

export const ease = [0.16, 1, 0.3, 1] as const;
export const H2 = "display text-[clamp(1.6rem,3.2vw,2.8rem)]";
export const cn = (...c: ClassValue[]) => twMerge(clsx(c));

/** The business's own car-and-sunrays mark. `full` adds the arched name; `car` drops the rays. */
export function Mark({
  full = false,
  car = false,
  className,
}: {
  full?: boolean;
  car?: boolean;
  className?: string;
}) {
  return (
    <svg
      viewBox={car ? "336 262 410 245" : "100 20 880 495"}
      className={className}
      role={full ? "img" : undefined}
      aria-label={full ? "Sunlight Detailing" : undefined}
      aria-hidden={full ? undefined : true}
    >
      {!car && <path fill="var(--ray, #fddc00)" d={LOGO_RAYS} />}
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
}: {
  inner: number;
  outer: number;
  className?: string;
}) {
  return (
    <svg
      viewBox={`${-outer} ${-outer} ${outer * 2} ${outer * 2}`}
      className={cn("pointer-events-none absolute overflow-visible", className)}
      style={{ width: outer * 2, height: outer * 2, maxWidth: "none" }}
      aria-hidden
    >
      {RAYS.map(([deg, len]) => {
        const end = inner + (outer - inner) * len;
        return (
          <g key={deg} transform={`rotate(${deg})`}>
            <polygon
              points={`${inner},-4 ${end},${-end * 0.022} ${end},${end * 0.022} ${inner},4`}
              fill="var(--ray, #fddc00)"
            />
          </g>
        );
      })}
    </svg>
  );
}
