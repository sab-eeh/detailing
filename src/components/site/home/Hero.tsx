import { Link } from "@tanstack/react-router";
import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import { MessageCircle } from "lucide-react";
import { useEffect, useRef } from "react";
import { BRAND, MESSAGE } from "@/lib/brand";
import { TextReveal } from "../anim";

const at = (delay: number) => ({ animationDelay: `${delay}s` });

/** Full-bleed clip of the business at work. The poster paints first; the loop fades over it once it plays. */
export function Hero() {
  const ref = useRef<HTMLElement>(null);
  const video = useRef<HTMLVideoElement>(null);
  const reduce = useReducedMotion();

  useEffect(() => {
    // Reduced motion: hold the first frame instead of looping.
    if (reduce) video.current?.pause();
  }, [reduce]);

  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const zoom = useTransform(scrollYProgress, [0, 1], [1, reduce ? 1 : 1.12]);
  const fade = useTransform(scrollYProgress, [0, 0.7], [1, 0]);

  return (
    <section
      ref={ref}
      id="top"
      aria-labelledby="hero-title"
      className="relative isolate flex min-h-[100svh] flex-col justify-end overflow-hidden bg-[#07080a] text-white"
    >
      <motion.div aria-hidden className="absolute inset-0 -z-10" style={{ scale: zoom }}>
        <picture>
          <source media={BRAND.hero.mobileMedia} srcSet={BRAND.hero.poster.mobile} />
          <img
            src={BRAND.hero.poster.wide}
            alt=""
            fetchPriority="high"
            className="absolute inset-0 h-full w-full object-cover"
          />
        </picture>
        <video
          ref={video}
          className="absolute inset-0 h-full w-full object-cover"
          autoPlay
          muted
          loop
          playsInline
          preload="auto"
        >
          <source src={BRAND.hero.video.mobile} type="video/mp4" media={BRAND.hero.mobileMedia} />
          <source src={BRAND.hero.video.wide} type="video/mp4" />
        </video>
      </motion.div>

      {/* Shade the header, then the lower left where the copy sits. Strength is set per brand in styles.css. */}
      <div aria-hidden className="hero-shade absolute inset-0 -z-10" />
      <div aria-hidden className="hero-side absolute inset-0 -z-10 max-md:hidden" />

      <motion.div
        style={{ opacity: fade }}
        className="mx-auto w-full max-w-7xl px-5 pb-28 pt-32 max-[379px]:pb-20 max-[379px]:pt-22 sm:px-8 lg:pb-20 [@media(max-height:500px)]:pb-20 [@media(max-height:500px)]:pt-22"
      >
        <div id="hero-title">
          <TextReveal
            as="h1"
            onMount
            delay={0.2}
            text={BRAND.tagline}
            className="display max-w-[13em] text-[length:var(--hero-title,clamp(2.1rem,5vw,4.6rem))] max-[379px]:text-[1.75rem] [@media(max-height:500px)]:max-w-none [@media(max-height:500px)]:text-[1.9rem]"
          />
        </div>
        <p
          style={at(0.7)}
          className="animate-rise mt-5 max-w-xl [@media(max-height:500px)]:mt-3 [@media(max-height:500px)]:max-w-none text-[clamp(1.05rem,1.5vw,1.3rem)] leading-relaxed text-white/85"
        >
          {BRAND.hero.lead}
        </p>
        <div
          style={at(0.85)}
          className="animate-rise mt-8 flex max-[379px]:mt-6 [@media(max-height:500px)]:mt-5 flex-wrap gap-2.5 sm:gap-3"
        >
          <Link
            to="/"
            hash="booking"
            className="s-btn bg-white px-5 text-[#07080a] sm:px-7 hover:bg-white"
          >
            Book a detail
          </Link>
          <a
            {...MESSAGE.link}
            className="s-btn border border-white/35 bg-black/25 px-4 sm:px-6 text-white backdrop-blur-md hover:bg-black/45"
          >
            <MessageCircle aria-hidden /> {MESSAGE.label}
          </a>
        </div>
      </motion.div>
    </section>
  );
}
