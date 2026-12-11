"use client";
import Link from "next/link";
import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import { useRef } from "react";
import { projects } from "@/lib/projects";
import { Reveal } from "@/components/primitives/Reveal";
import { Magnetic } from "@/components/primitives/Magnetic";
import { SectionLabel } from "@/components/primitives/SectionLabel";

function ProjectRow({
  index,
  project,
}: {
  index: number;
  project: (typeof projects)[number];
}) {
  const ref = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  /* Inner-image parallax: the photo itself drifts inside its frame. */
  const imgY = useTransform(scrollYProgress, [0, 1], ["-9%", "9%"]);
  /* Oversized index numeral drifts behind the row at a different speed. */
  const numY = useTransform(scrollYProgress, [0, 1], [46, -46]);
  const flip = index % 2 === 1;

  return (
    <article
      ref={ref}
      className="group relative grid gap-8 border-t hairline py-10 md:grid-cols-12 md:gap-10 md:py-16"
    >
      <motion.span
        aria-hidden
        style={{
          y: reduced ? undefined : numY,
          WebkitTextStroke: "1px rgba(22, 22, 22, 0.15)",
          color: "transparent",
        }}
        className={`pointer-events-none absolute -top-2 z-0 hidden select-none font-display text-[9rem] font-bold leading-none lg:block ${
          flip ? "right-0" : "left-0"
        }`}
      >
        {String(index + 1).padStart(2, "0")}
      </motion.span>

      <Reveal
        variant={flip ? "right" : "left"}
        className={`relative z-10 md:col-span-7 ${flip ? "md:order-2 md:col-start-6" : ""}`}
      >
        <Link href={`/work/${project.slug}`} data-cursor="View" className="block">
          <div className="relative aspect-[16/10] overflow-hidden rounded-md border hairline bg-muted">
            <motion.div
              style={{ y: reduced ? undefined : imgY }}
              className="absolute inset-0 scale-[1.18] will-change-transform"
            >
              <img
                src={project.image}
                alt={`${project.name} preview`}
                loading="lazy"
                decoding="async"
                className="h-full w-full object-cover transition-transform duration-[900ms] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.04]"
              />
            </motion.div>
            <div className="absolute inset-0 bg-gradient-to-t from-foreground/30 via-transparent to-transparent opacity-70 transition-opacity duration-500 group-hover:opacity-100" />
            <div
              aria-hidden
              className="shine-sweep pointer-events-none absolute inset-y-0 w-1/3 bg-gradient-to-r from-transparent via-white/25 to-transparent"
            />
            <span className="absolute right-4 bottom-4 grid h-11 w-11 translate-y-2 place-items-center rounded-full bg-paper text-foreground text-lg opacity-0 shadow-lg transition-all duration-400 ease-out group-hover:translate-y-0 group-hover:opacity-100">
              ↗
            </span>
            <span className="absolute left-4 top-4 rounded-full border border-paper/40 bg-foreground/45 px-3 py-1 font-mono text-[10px] uppercase tracking-[0.25em] text-paper">
              {project.year}
            </span>
          </div>
        </Link>
      </Reveal>

      <div
        className={`relative z-10 flex flex-col justify-between gap-6 md:col-span-4 ${flip ? "md:order-1 md:col-start-2" : "md:col-start-9"}`}
      >
        <Reveal variant={flip ? "left" : "right"} delay={0.08}>
          <p className="font-mono text-[11px] uppercase tracking-[0.28em] text-muted-foreground">
            <span className="text-foreground/50">
              ({String(index + 1).padStart(2, "0")})
            </span>{" "}
            — {project.year}
          </p>
          <Link href={`/work/${project.slug}`} className="block">
            <h3 className="text-display mt-3 text-[clamp(2rem,4vw,3.5rem)] font-medium transition-transform duration-500 ease-out group-hover:translate-x-1.5">
              {project.name}
            </h3>
          </Link>
          <p className="mt-3 max-w-md text-muted-foreground">{project.tagline}</p>
        </Reveal>
        <Reveal variant={flip ? "left" : "right"} delay={0.16}>
          <div className="flex flex-wrap items-center gap-2">
            {project.tech.slice(0, 4).map((t, ti) => (
              <motion.span
                key={t}
                initial={reduced ? false : { opacity: 0, y: 8 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.2 + ti * 0.05, duration: 0.4 }}
                className="cursor-default rounded-full border hairline px-3 py-1 text-[11px] uppercase tracking-wider text-muted-foreground transition-colors duration-300 hover:border-foreground hover:bg-foreground hover:text-paper"
              >
                {t}
              </motion.span>
            ))}
            <Magnetic strength={0.3} className="ml-auto">
              <Link
                href={`/work/${project.slug}`}
                className="story-link inline-flex items-center gap-2 text-sm font-medium"
              >
                View case →
              </Link>
            </Magnetic>
          </div>
        </Reveal>
      </div>
    </article>
  );
}

export function FeaturedWork() {
  return (
    <section id="work" className="relative bg-background">
      <div className="mx-auto max-w-[1600px] px-6 py-28 md:px-10 md:py-40">
        <Reveal variant="blur">
          <div className="mb-12 flex items-end justify-between gap-6 md:mb-20">
            <div>
              <SectionLabel index="(02)">Selected Work</SectionLabel>
              <h2 className="text-display mt-4 text-[clamp(2.25rem,6vw,5rem)] font-medium">
                Things I built
                <span className="text-muted-foreground"> — end to end.</span>
              </h2>
            </div>
            <Link
              href="/work"
              className="story-link hidden shrink-0 text-sm font-medium md:inline-flex"
            >
              All projects →
            </Link>
          </div>
        </Reveal>

        <div>
          {projects.map((p, i) => (
            <ProjectRow key={p.slug} index={i} project={p} />
          ))}
        </div>

        <div className="mt-10 flex md:hidden">
          <Link href="/work" className="story-link text-sm font-medium">
            All projects →
          </Link>
        </div>
      </div>
    </section>
  );
}
