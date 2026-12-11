"use client";

import { motion, useReducedMotion } from "motion/react";
import type { ReactNode } from "react";

export function SectionLabel({
  index,
  children,
  className = "",
}: {
  index?: string;
  children: ReactNode;
  className?: string;
}) {
  const reduced = useReducedMotion();
  return (
    <p
      className={`flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.28em] text-muted-foreground ${className}`}
    >
      {index ? <span className="text-foreground/50">{index}</span> : null}
      <motion.span
        aria-hidden
        initial={reduced ? false : { scaleX: 0 }}
        whileInView={{ scaleX: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1], delay: 0.15 }}
        className="h-px w-10 origin-left bg-foreground/40"
      />
      <span>{children}</span>
    </p>
  );
}
