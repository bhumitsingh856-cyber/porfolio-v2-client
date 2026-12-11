"use client";

import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import { useRef, type ReactNode } from "react";

type Props = {
  children: ReactNode;
  /** Total px travelled across the viewport (positive = drifts up faster than scroll). */
  speed?: number;
  /** Horizontal drift in px across the viewport. */
  x?: number;
  /** Fade out as it leaves the viewport when true. */
  fade?: boolean;
  className?: string;
};

/**
 * Scroll-linked parallax wrapper. The child translates (and optionally
 * drifts sideways / fades) based on how far its own box has travelled
 * through the viewport, so layers at different speeds create depth.
 */
export function Parallax({ children, speed = 60, x = 0, fade = false, className }: Props) {
  const ref = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });

  const y = useTransform(scrollYProgress, [0, 1], [speed, -speed]);
  const xMotion = useTransform(scrollYProgress, [0, 1], [-x, x]);
  const opacity = useTransform(scrollYProgress, [0, 0.25, 0.75, 1], fade ? [0.3, 1, 1, 0.3] : [1, 1, 1, 1]);

  if (reduced) return <div className={className}>{children}</div>;

  return (
    <motion.div ref={ref} style={{ y, x: xMotion, opacity }} className={className}>
      {children}
    </motion.div>
  );
}
