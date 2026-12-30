import { Link } from "@tanstack/react-router";
import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import { MessageCircle } from "lucide-react";
import { useEffect, useRef } from "react";
import { BRAND, SMS_HREF } from "@/lib/brand";
import { TextReveal } from "../anim";

const at = (delay: number) => ({ animationDelay: `${delay}s` });

const SHADE =
  "linear-gradient(180deg, rgb(7 8 10 / 0.62) 0, rgb(7 8 10 / 0.12) 26%, rgb(7 8 10 / 0.18) 42%, rgb(7 8 10 / 0.72) 78%, rgb(7 8 10) 100%)";

/** Full-bleed foam wash clip. The poster paints first; the loop fades over it once it plays. */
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
          <source media="(max-width: 767px)" srcSet="/images/hero-foam-mobile.webp" />
          <img
            src="/images/hero-foam.webp"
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
          <source src="/videos/hero-foam-mobile.mp4" type="video/mp4" media="(max-width: 767px)" />
          <source src="/videos/hero-foam-1080.mp4" type="video/mp4" />
        </video>
      </motion.div>

      {/* The sky in this clip is bright: shade the header, then the lower left where the copy sits. */}
      <div aria-hidden className="absolute inset-0 -z-10" style={{ backgroundImage: SHADE }} />
      <div
        aria-hidden
        className="absolute inset-0 -z-10 bg-[linear-gradient(90deg,rgb(7_8_10/0.6),transparent_62%)] max-md:hidden"
      />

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
            className="display max-w-[13em] text-[clamp(2.1rem,5vw,4.6rem)] max-[379px]:text-[1.75rem] [@media(max-height:500px)]:max-w-none [@media(max-height:500px)]:text-[1.9rem]"
          />
        </div>
        <p
          style={at(0.7)}
          className="animate-rise mt-5 max-w-xl [@media(max-height:500px)]:mt-3 [@media(max-height:500px)]:max-w-none text-[clamp(1.05rem,1.5vw,1.3rem)] leading-relaxed text-white/85"
        >
          Interior, exterior and ceramic coating across Dallas-Fort Worth. We come to you, or you
          drop it off.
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
            href={SMS_HREF}
            className="s-btn border border-white/35 bg-black/25 px-4 sm:px-6 text-white backdrop-blur-md hover:bg-black/45"
          >
            <MessageCircle aria-hidden /> Text {BRAND.phone.display}
          </a>
        </div>
      </motion.div>
    </section>
  );
}
