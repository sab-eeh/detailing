import { motion, useInView, useScroll, useTransform, type MotionValue } from "motion/react";
import { useRef, type PointerEvent, type ReactNode } from "react";

export const ease = [0.16, 1, 0.3, 1] as const;

/** Word-by-word masked reveal. */
export function TextReveal({
  text,
  as: Tag = "h2",
  className,
  delay = 0,
  onMount = false,
}: {
  text: string;
  as?: "h1" | "h2" | "p";
  className?: string;
  delay?: number;
  /** Animate on mount (hero) instead of when scrolled into view. */
  onMount?: boolean;
}) {
  const words = text.split(" ");
  // Observe the heading itself: the word spans start clipped by their masks, so they never intersect.
  const ref = useRef<HTMLHeadingElement>(null);
  const inView = useInView(ref, { once: true, margin: "0px 0px -10% 0px" });
  const shown = onMount || inView;
  return (
    <Tag ref={ref} className={className} aria-label={text.replace(/\*/g, "")}>
      {words.map((w, i) => {
        return (
          <span key={i} aria-hidden className="inline-block overflow-hidden pb-[0.1em] align-top">
            {onMount ? (
              // CSS so the headline animates on first paint, before hydration.
              <span
                className="inline-block animate-word-in"
                style={{ animationDelay: `${delay + i * 0.05}s` }}
              >
                {w.replace(/\*/g, "")}
              </span>
            ) : (
              <motion.span
                className="inline-block"
                initial={{ y: "110%" }}
                animate={{ y: shown ? "0%" : "110%" }}
                transition={{ duration: 0.9, ease, delay: delay + i * 0.06 }}
              >
                {w.replace(/\*/g, "")}
              </motion.span>
            )}
            {i < words.length - 1 ? " " : null}
          </span>
        );
      })}
    </Tag>
  );
}

export function FadeUp({
  children,
  delay = 0,
  className,
  as = "div",
}: {
  children: ReactNode;
  delay?: number;
  className?: string;
  as?: "div" | "li";
}) {
  const C = as === "li" ? motion.li : motion.div;
  return (
    <C
      className={className}
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "0px 0px -8% 0px" }}
      transition={{ duration: 0.8, ease, delay }}
    >
      {children}
    </C>
  );
}

function ScrollWord({
  word,
  i,
  n,
  progress,
}: {
  word: string;
  i: number;
  n: number;
  progress: MotionValue<number>;
}) {
  const opacity = useTransform(progress, [i / n, (i + 1) / n], [0.16, 1]);
  return (
    <motion.span style={{ opacity }} className="inline">
      {word}{" "}
    </motion.span>
  );
}

/** Paragraph whose words light up as it scrolls through the viewport. */
export function ScrollWords({ text, className }: { text: string; className?: string }) {
  const ref = useRef<HTMLParagraphElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 0.85", "end 0.45"] });
  const words = text.split(" ");
  return (
    <p ref={ref} className={className} aria-label={text}>
      <span aria-hidden>
        {words.map((w, i) => (
          <ScrollWord key={i} word={w} i={i} n={words.length} progress={scrollYProgress} />
        ))}
      </span>
    </p>
  );
}

export function Img({
  name,
  alt,
  className,
  sizes = "100vw",
  priority = false,
}: {
  name: string;
  alt: string;
  className?: string;
  sizes?: string;
  priority?: boolean;
}) {
  return (
    <img
      src={`/images/${name}.webp`}
      srcSet={`/images/${name}-800.webp 800w, /images/${name}.webp 1600w`}
      sizes={sizes}
      alt={alt}
      className={className}
      loading={priority ? "eager" : "lazy"}
      fetchPriority={priority ? "high" : undefined}
      decoding="async"
    />
  );
}

/** Sets --mx/--my so `.spot` cards light up under the cursor. */
export const trackSpot = (e: PointerEvent<HTMLElement>) => {
  const r = e.currentTarget.getBoundingClientRect();
  e.currentTarget.style.setProperty("--mx", `${e.clientX - r.left}px`);
  e.currentTarget.style.setProperty("--my", `${e.clientY - r.top}px`);
};
