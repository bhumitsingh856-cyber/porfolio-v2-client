"use client";

import { motion, useReducedMotion, useScroll, useSpring } from "motion/react";

/** Thin scroll-progress bar pinned to the top of the viewport. */
export function ScrollProgress() {
  const reduced = useReducedMotion();
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 120, damping: 28, mass: 0.4 });

  if (reduced) return null;

  return (
    <motion.div
      aria-hidden
      style={{ scaleX }}
      className="fixed inset-x-0 top-0 z-[90] h-[2px] origin-left bg-white mix-blend-difference"
    />
  );
}
