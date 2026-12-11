import { useId } from "react";
import type { VehicleSizeId } from "@/lib/knowledge";

/** Side-profile silhouettes. Body uses the ink colour so they follow the active theme. */
const SHAPES: Record<
  VehicleSizeId,
  { body: string; glass: string; pillars: number[]; wheels: [number, number]; r: number }
> = {
  coupe: {
    body: "M10 56 Q10 47 22 45 L58 41 Q78 27 106 25 Q130 24 148 37 L178 41 Q191 43 192 52 L192 57 Q192 60 188 60 L13 60 Q10 60 10 56 Z",
    glass: "M68 41.5 Q84 30.5 106 29.5 Q124 29.5 138 39.5 Z",
    pillars: [108],
    wheels: [46, 157],
    r: 12,
  },
  sedan: {
    body: "M8 55 Q8 46 20 44 L50 40 Q70 25 98 24 Q128 23 144 36 L178 40 Q192 42 193 51 L193 57 Q193 60 189 60 L11 60 Q8 60 8 55 Z",
    glass: "M60 40.5 Q76 28.5 98 28 Q122 28 136 38.5 Z",
    pillars: [97],
    wheels: [45, 157],
    r: 12,
  },
  suv: {
    body: "M8 56 L8 44 Q8 38 16 37 L44 34 Q58 18 80 16 L142 16 Q155 16 163 30 L184 34 Q194 36 194 46 L194 57 Q194 60 190 60 L11 60 Q8 60 8 56 Z",
    glass: "M54 34 Q66 20.5 82 20 L140 20 Q151 20 157 33 Z",
    pillars: [100, 130],
    wheels: [46, 158],
    r: 13,
  },
  "suv-xl": {
    body: "M6 56 L6 42 Q6 36 14 35 L38 33 Q51 16 70 15 L160 15 Q171 15 177 30 L188 33 Q196 35 196 46 L196 57 Q196 60 192 60 L9 60 Q6 60 6 56 Z",
    glass: "M48 33 Q58 19.5 72 19 L158 19 Q167 19 172 32 Z",
    pillars: [94, 128, 152],
    wheels: [44, 161],
    r: 13,
  },
  truck: {
    body: "M6 56 L6 40 Q6 36 12 35 L36 34 L50 16 Q52 14 56 14 L98 14 Q102 14 103 18 L106 34 L193 34 Q196 34 196 37 L196 57 Q196 60 192 60 L9 60 Q6 60 6 56 Z",
    glass: "M54 33 L60 18.5 L96 18.5 L99 33 Z",
    pillars: [78],
    wheels: [44, 162],
    r: 13,
  },
};

export function VehicleArt({ type, className }: { type: VehicleSizeId; className?: string }) {
  const s = SHAPES[type];
  const clip = useId();
  return (
    <svg viewBox="0 0 200 76" className={className} aria-hidden>
      <ellipse cx="100" cy="70" rx="92" ry="3.5" fill="currentColor" opacity="0.12" />
      <path d={s.body} fill="currentColor" />
      <clipPath id={clip}>
        <path d={s.glass} />
      </clipPath>
      <path d={s.glass} fill="var(--s-card)" opacity="0.28" />
      <g clipPath={`url(#${clip})`}>
        {s.pillars.map((x) => (
          <rect key={x} x={x - 1.5} y="10" width="3" height="30" fill="currentColor" />
        ))}
      </g>
      {s.wheels.map((cx) => (
        <g key={cx}>
          <circle cx={cx} cy="60" r={s.r + 2.5} fill="var(--s-card)" />
          <circle cx={cx} cy="60" r={s.r} fill="currentColor" />
          <circle cx={cx} cy="60" r={s.r * 0.58} fill="var(--s-card)" opacity="0.35" />
          <circle cx={cx} cy="60" r={s.r * 0.2} fill="currentColor" />
        </g>
      ))}
    </svg>
  );
}
