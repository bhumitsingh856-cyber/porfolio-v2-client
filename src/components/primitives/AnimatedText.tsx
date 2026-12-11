"use client";

import { motion, useReducedMotion } from "motion/react";
import type { ReactNode } from "react";

type Props = {
  text: string;
  className?: string;
  wordClassName?: string;
  delay?: number;
  stagger?: number;
  as?: "h1" | "h2" | "h3" | "p" | "span";
};

/**
 * Word-by-word masked reveal: each word rises out of an overflow-hidden
 * mask with a stagger when it enters the viewport. Accepts plain text —
 * for mixed inline styling use <Reveal> around custom markup instead.
 */
export function AnimatedText({
  text,
  className,
  wordClassName,
  delay = 0,
  stagger = 0.045,
  as = "span",
}: Props) {
  const reduced = useReducedMotion();
  const Tag = motion[as] as typeof motion.span;
  const words = text.split(/\s+/).filter(Boolean);

  if (reduced) {
    const Plain = as as "span";
    return <Plain className={className}>{text}</Plain>;
  }

  return (
    <Tag
      className={className}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, margin: "-8% 0px -8% 0px" }}
      variants={{
        hidden: {},
        show: { transition: { staggerChildren: stagger, delayChildren: delay } },
      }}
      aria-label={text}
    >
      {words.map((word, i) => (
        <span key={i} aria-hidden className="inline-block overflow-hidden pb-[0.08em] -mb-[0.08em] align-bottom">
          <motion.span
            className={`inline-block will-change-transform ${wordClassName ?? ""}`}
            variants={{
              hidden: { y: "115%", rotate: 3 },
              show: { y: "0%", rotate: 0, transition: { duration: 0.85, ease: [0.22, 1, 0.36, 1] } },
            }}
          >
            {word}
            {i < words.length - 1 ? "\u00A0" : ""}
          </motion.span>
        </span>
      ))}
    </Tag>
  );
}

/** ReactNode passthrough kept for callers that pass rich children. */
export function AnimatedWords({ children }: { children: ReactNode }) {
  return <>{children}</>;
}
