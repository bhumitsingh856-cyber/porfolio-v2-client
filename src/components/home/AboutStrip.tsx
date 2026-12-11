"use client";
import { useEffect, useRef, useState } from "react";
import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from "motion/react";

const words = ["BUILDER", "DEVELOPER", "LEARNER", "SHIPPER"];

/* Each word gets a different treatment so the horizontal crawl feels
   like a typographic rhythm, not just a marquee. */
const wordStyles = [
  "text-paper",
  "", // outlined treatment applied via inline style below (index 1)
  "italic font-light text-paper/60",
  "text-paper",
];

const outlineStyle = {
  WebkitTextStroke: "1.5px rgba(247, 244, 238, 0.85)",
  color: "transparent",
} as const;



/**
 * Horizontal scroll-jack built on CSS sticky positioning + native scroll
 * progress (no GSAP pinning, so no transparent pin-spacer ever flashes the
 * page background through). The outer box is exactly one viewport taller
 * than the track overflow; the inner 100svh panel sticks while the track
 * translates across.
 */
export function AboutStrip() {
  const outerRef = useRef<HTMLElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();
  const [range, setRange] = useState(0);

  /* Measure how far the track must travel, and size the outer box to match. */
  useEffect(() => {
    if (reduced) return;
    const measure = () => {
      if (!trackRef.current) return;
      setRange(Math.max(0, trackRef.current.scrollWidth - window.innerWidth));
    };
    measure();
    document.fonts?.ready.then(measure).catch(() => undefined);
    window.addEventListener("resize", measure);
    return () => window.removeEventListener("resize", measure);
  }, [reduced]);

  const { scrollYProgress } = useScroll({
    target: outerRef,
    offset: ["start start", "end end"],
  });
  const trackX = useTransform(scrollYProgress, [0, 1], [0, -range]);
  const bgX = useTransform(scrollYProgress, [0, 1], [-140, 160]);

  if (reduced) {
    return (
      <section className="relative overflow-hidden bg-foreground text-paper">
        <div className="flex flex-col items-start gap-2 px-6 py-24 md:px-10">
          {words.map((w, i) => (
            <span
              key={w}
              style={i === 1 ? outlineStyle : undefined}
              className={`text-display text-[clamp(3rem,14vw,8rem)] font-semibold leading-none ${wordStyles[i % wordStyles.length]}`}
            >
              {w}
            </span>
          ))}
        </div>
      </section>
    );
  }

  return (
    <section
      ref={outerRef}
      className="relative bg-foreground text-paper"
      style={{ height: range > 0 ? `calc(100svh + ${range}px)` : "300svh" }}
    >
      <div className="sticky top-0 flex h-[100svh] items-center overflow-hidden">
        {/* counter-scrolling ghost text behind the main track */}
        <motion.div
          aria-hidden
          style={{ x: bgX }}
          className="pointer-events-none absolute inset-y-0 left-0 flex items-center whitespace-nowrap font-display text-[34vw] font-bold leading-none text-paper/[0.07] will-change-transform"
        >
          BHUMIT · BHUMIT · BHUMIT
        </motion.div>

        <motion.div
          ref={trackRef}
          style={{ x: trackX }}
          className="relative flex shrink-0 items-center gap-16 whitespace-nowrap pl-6 pr-[16vw] will-change-transform md:gap-24 md:pl-10"
        >
          {words.map((w, i) => (
            <span
              key={w}
              style={i === 1 ? outlineStyle : undefined}
              className={`text-display flex items-center gap-8 text-[clamp(4rem,20vw,20rem)] font-semibold leading-none md:gap-12 ${wordStyles[i % wordStyles.length]}`}
            >
              {w}
              <span
                aria-hidden
                className="animate-float text-[0.32em] text-paper/30"
              >
                ✦
              </span>
            </span>
          ))}
        </motion.div>

        {/* crawl progress — scrubbed directly by the same scroll progress */}
        <div className="absolute right-6 bottom-8 left-6 h-px bg-paper/15 md:right-10 md:left-10">
          <motion.div
            style={{ scaleX: scrollYProgress }}
            className="h-full origin-left bg-paper"
          />
        </div>
        <p className="absolute bottom-12 left-6 font-mono text-[10px] uppercase tracking-[0.3em] text-paper/40 md:left-10">
          Keep scrolling →
        </p>
      </div>
    </section>
  );
}
