"use client";
import { motion, useReducedMotion, type TargetAndTransition, type Variants } from "motion/react";
import type { ReactNode } from "react";

export type RevealVariant = "up" | "blur" | "scale" | "clip" | "left" | "right";

const EASE = [0.22, 1, 0.36, 1] as const;

function initialFor(variant: RevealVariant, y: number): TargetAndTransition {
  switch (variant) {
    case "blur":
      // NOTE: no filter-blur here anymore — animating blur on large areas is
      // a classic scroll-jank source (full repaint every frame). Opacity +
      // rise + a touch of scale reads the same at a fraction of the cost.
      return { opacity: 0, y, scale: 0.985 };
    case "scale":
      return { opacity: 0, scale: 0.94, y: y * 0.5 };
    case "clip":
      return { opacity: 0.4, clipPath: "inset(0 0 100% 0)", y: y * 0.4 };
    case "left":
      return { opacity: 0, x: -32 };
    case "right":
      return { opacity: 0, x: 32 };
    default:
      return { opacity: 0, y };
  }
}

function targetFor(variant: RevealVariant): TargetAndTransition {
  switch (variant) {
    case "blur":
      return { opacity: 1, y: 0, scale: 1 };
    case "scale":
      return { opacity: 1, scale: 1, y: 0 };
    case "clip":
      return { opacity: 1, clipPath: "inset(0 0 0% 0)", y: 0 };
    case "left":
    case "right":
      return { opacity: 1, x: 0 };
    default:
      return { opacity: 1, y: 0 };
  }
}

type Props = {
  children: ReactNode;
  delay?: number;
  y?: number;
  /** Entrance character: rise, blur-in, scale, clip-wipe, or slide from a side. */
  variant?: RevealVariant;
  /** Fraction of the element that must be visible before triggering (0–1). */
  amount?: number;
  duration?: number;
  className?: string;
  as?: "div" | "section" | "article" | "h2" | "h3" | "p" | "li" | "span";
};

export function Reveal({
  children,
  delay = 0,
  y = 28,
  variant = "up",
  amount = 0.25,
  duration = 0.9,
  className,
  as = "div",
}: Props) {
  const reduced = useReducedMotion();
  const MotionTag = motion[as] as typeof motion.div;
  return (
    <MotionTag
      initial={reduced ? false : initialFor(variant, y)}
      whileInView={reduced ? undefined : targetFor(variant)}
      viewport={{ once: true, amount, margin: "0px 0px -6% 0px" }}
      transition={{ duration, ease: EASE, delay }}
      className={className}
    >
      {children}
    </MotionTag>
  );
}

/* ---- Stagger group: <Stagger> orchestrates <StaggerItem> children ---- */

const containerVariants: Variants = {
  hidden: {},
  show: (stagger: number) => ({
    transition: { staggerChildren: stagger, delayChildren: 0.05 },
  }),
};

const itemVariants: Variants = {
  hidden: { opacity: 0, y: 26 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.8, ease: EASE },
  },
};

type StaggerProps = {
  children: ReactNode;
  className?: string;
  /** Seconds between children. */
  stagger?: number;
  as?: "div" | "ul" | "section";
};

export function Stagger({ children, className, stagger = 0.08, as = "div" }: StaggerProps) {
  const reduced = useReducedMotion();
  const MotionTag = motion[as] as typeof motion.div;
  return (
    <MotionTag
      className={className}
      initial={reduced ? false : "hidden"}
      whileInView="show"
      viewport={{ once: true, amount: 0.15 }}
      variants={containerVariants}
      custom={stagger}
    >
      {children}
    </MotionTag>
  );
}

type StaggerItemProps = {
  children: ReactNode;
  className?: string;
  as?: "div" | "li" | "span" | "article";
};

export function StaggerItem({ children, className, as = "div" }: StaggerItemProps) {
  const MotionTag = motion[as] as typeof motion.div;
  return (
    <MotionTag className={className} variants={itemVariants}>
      {children}
    </MotionTag>
  );
}
