"use client";

import Link from "next/link";
import { motion, useReducedMotion, useScroll, useTransform, type MotionValue } from "motion/react";
import { useRef } from "react";
import { Reveal } from "@/components/primitives/Reveal";
import { SkillsExplorer } from "@/components/home/SkillsExplorer";
import { SectionLabel } from "@/components/primitives/SectionLabel";
import { profile } from "@/lib/profile";

/* A single word whose opacity is scrubbed by paragraph scroll progress. */
function ScrubWord({
  progress,
  range,
  children,
}: {
  progress: MotionValue<number>;
  range: [number, number];
  children: string;
}) {
  const opacity = useTransform(progress, range, [0.14, 1]);
  return (
    <motion.span style={{ opacity }} className="inline-block">
      {children}&nbsp;
    </motion.span>
  );
}

/** Paragraph that "ink-fills" word by word as you scroll through it. */
function ScrubParagraph({ text, className }: { text: string; className?: string }) {
  const ref = useRef<HTMLParagraphElement>(null);
  const reduced = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start 88%", "end 42%"],
  });
  const words = text.split(/\s+/);

  if (reduced) return <p className={className}>{text}</p>;

  return (
    <p ref={ref} className={className}>
      {words.map((word, i) => {
        const start = i / words.length;
        const end = start + 1 / words.length;
        return (
          <ScrubWord key={i} progress={scrollYProgress} range={[start, end]}>
            {word}
          </ScrubWord>
        );
      })}
    </p>
  );
}

export function AboutPreview() {
  return (
    <section className="relative bg-background">
      <div className="mx-auto max-w-[1600px] px-6 py-28 md:px-10 md:py-40">
        <div className="grid gap-12 md:grid-cols-12">
          <div className="md:col-span-5">
            <Reveal variant="left">
              <SectionLabel index="(03)">About</SectionLabel>
            </Reveal>
            <Reveal delay={0.05} variant="blur">
              <p className="text-display mt-6 text-[clamp(1.75rem,3vw,2.75rem)] font-medium leading-[1.05]">
                Engineer based in Indore. Curious about systems that learn, and
                interfaces that don’t get in the way.
              </p>
            </Reveal>
          </div>
          <div className="space-y-6 md:col-span-6 md:col-start-7">
            {profile.bio.map((p, i) => (
              <ScrubParagraph
                key={i}
                text={p}
                className="text-lg leading-relaxed text-foreground md:text-xl"
              />
            ))}
            <Reveal delay={0.1}>
              <Link
                href="/about"
                className="story-link mt-4 inline-flex items-center gap-2 text-sm font-medium"
              >
                More about me →
              </Link>
            </Reveal>
          </div>
        </div>

        <SkillsExplorer />
      </div>
    </section>
  );
}
