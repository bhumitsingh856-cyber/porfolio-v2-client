"use client";
import Link from "next/link";
import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import { profile } from "@/lib/profile";
import { Reveal } from "@/components/primitives/Reveal";
import { Magnetic } from "@/components/primitives/Magnetic";
import { Parallax } from "@/components/primitives/Parallax";

export function SiteFooter() {
  const ref = useRef<HTMLElement>(null);
  const reduced = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end end"],
  });
  /* Giant word rises into place and settles as the footer enters view. */
  const giantY = useTransform(scrollYProgress, [0, 1], [110, 0]);
  const giantOpacity = useTransform(scrollYProgress, [0, 0.6], [0.25, 1]);

  return (
    <footer ref={ref} className="relative overflow-hidden border-t hairline bg-background">
      <div className="mx-auto max-w-[1600px] px-6 pt-24 pb-10 md:px-10">
        <div className="grid gap-16 md:grid-cols-12">
          <div className="md:col-span-7">
            <Reveal variant="left">
              <p className="font-mono text-[11px] uppercase tracking-[0.25em] text-muted-foreground">
                (Let’s build something)
              </p>
            </Reveal>
            <Reveal variant="blur" delay={0.08}>
              <h2 className="text-display mt-6 text-[clamp(2.5rem,8vw,7rem)] font-medium">
                Have an idea?
                <br />
                <Magnetic strength={0.25}>
                  <Link
                    href={`https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(profile.email)}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group inline-flex items-baseline gap-2 italic underline decoration-[0.06em] underline-offset-[0.12em] transition-opacity hover:[text-decoration:none]"
                  >
                    <span className="transition-transform duration-500 ease-out group-hover:-translate-y-1">Say hello</span>
                    <span aria-hidden className="text-[0.55em] not-italic transition-transform duration-500 ease-out group-hover:translate-x-1 group-hover:-translate-y-1">
                      ↗
                    </span>
                  </Link>
                </Magnetic>
              </h2>
            </Reveal>
          </div>
          <div className="grid gap-10 md:col-span-5 md:grid-cols-2">
            <Reveal variant="up" delay={0.1}>
              <p className="font-mono text-[11px] uppercase tracking-[0.25em] text-muted-foreground">
                Contact
              </p>
              <ul className="mt-4 space-y-2 text-sm">
                <li>
                  <a href={`mailto:${profile.email}`} className="story-link">
                    {profile.email}
                  </a>
                </li>
                <li className="text-muted-foreground">{profile.phone}</li>
                <li className="text-muted-foreground">{profile.location}</li>
              </ul>
            </Reveal>
            <Reveal variant="up" delay={0.18}>
              <p className="font-mono text-[11px] uppercase tracking-[0.25em] text-muted-foreground">
                Elsewhere
              </p>
              <ul className="mt-4 space-y-2 text-sm">
                <li>
                  <a href={profile.github} target="_blank" rel="noreferrer" className="story-link">
                    GitHub ↗
                  </a>
                </li>
                <li>
                  <a href={profile.linkedin} target="_blank" rel="noreferrer" className="story-link">
                    LinkedIn ↗
                  </a>
                </li>
                <li>
                  <Link href="/contact" className="story-link">
                    Contact page →
                  </Link>
                </li>
              </ul>
            </Reveal>
          </div>
        </div>

        <div aria-hidden className="mt-20 overflow-hidden select-none">
          <motion.div
            style={reduced ? undefined : { y: giantY, opacity: giantOpacity }}
            className="text-display text-[clamp(5rem,22vw,22rem)] font-semibold leading-[0.82] tracking-[-0.05em]"
          >
            <Parallax speed={18}>BUILD.</Parallax>
          </motion.div>
        </div>

        <div className="mt-10 flex flex-wrap items-center justify-between gap-4 border-t hairline pt-6 font-mono text-[10px] uppercase tracking-[0.25em] text-muted-foreground">
          <span>© {new Date().getFullYear()} Bhumit Singh</span>
          <span className="inline-flex items-center gap-2">
            <span className="animate-ping-soft h-1.5 w-1.5 rounded-full bg-emerald-500" />
            Indore, India — {profile.location.split(", ")[1]}
          </span>
        </div>
      </div>
    </footer>
  );
}
