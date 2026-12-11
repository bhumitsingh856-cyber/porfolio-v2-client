"use client"
import { useEffect, useRef, type MouseEvent } from "react";
import {
  motion,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
  useVelocity,
} from "motion/react";
import { Marquee } from "@/components/primitives/Marquee";
import { Magnetic } from "@/components/primitives/Magnetic";
import { profile } from "@/lib/profile";

export function Hero() {
  const reduced = useReducedMotion();
  const wrap = useRef<HTMLDivElement>(null);
  const sectionRef = useRef<HTMLElement>(null);

  /* ---- scroll parallax: title drifts slower than the page, then fades ---- */
  const { scrollY, scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });
  const titleY = useTransform(scrollYProgress, [0, 1], [0, 140]);
  const titleScale = useTransform(scrollYProgress, [0, 1], [1, 0.94]);
  const heroOpacity = useTransform(scrollYProgress, [0, 0.75], [1, 0]);

  /* ---- velocity skew on the marquee strip ---- */
  const velocity = useVelocity(scrollY);
  const skewRaw = useTransform(velocity, [-1200, 1200], [-3.5, 3.5]);
  const skewX = useSpring(skewRaw, { stiffness: 140, damping: 30, mass: 0.4 });

  /* ---- mouse parallax (the two floating chips drift against the cursor) ---- */
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const chipBMX = useSpring(useTransform(mx, (v) => v * 34), { stiffness: 60, damping: 18 });
  const chipBMY = useSpring(useTransform(my, (v) => v * 24), { stiffness: 60, damping: 18 });
  const chipMX = useSpring(useTransform(mx, (v) => v * -22), { stiffness: 60, damping: 18 });
  const chipMY = useSpring(useTransform(my, (v) => v * -16), { stiffness: 60, damping: 18 });

  const onMouseMove = (e: MouseEvent<HTMLElement>) => {
    if (reduced) return;
    mx.set(e.clientX / window.innerWidth - 0.5);
    my.set(e.clientY / window.innerHeight - 0.5);
  };

  useEffect(() => {
    if (reduced) return;
    let cancelled = false;
    (async () => {
      const gsap = (await import("gsap")).default;
      if (cancelled || !wrap.current) return;
      const chars = wrap.current.querySelectorAll<HTMLElement>("[data-char]");
      gsap.fromTo(
        chars,
        { yPercent: 110, rotate: 4 },
        {
          yPercent: 0,
          rotate: 0,
          duration: 1.15,
          ease: "expo.out",
          stagger: 0.028,
          delay: 0.15,
        },
      );
    })();
    return () => {
      cancelled = true;
    };
  }, [reduced]);

  const line1 = "Bhumit";
  const line2 = "Singh.";

  const fadeUp = (delay: number) => ({
    initial: reduced ? false : { opacity: 0, y: 24 },
    animate: reduced ? undefined : { opacity: 1, y: 0 },
    transition: { duration: 0.9, delay, ease: [0.22, 1, 0.36, 1] as const },
  });

  return (
    <section
      ref={sectionRef}
      onMouseMove={onMouseMove}
      className="relative min-h-[100svh] overflow-hidden bg-foreground text-paper"
    >
      <motion.div
        style={{ opacity: reduced ? undefined : heroOpacity }}
        className="relative mx-auto flex min-h-[100svh] max-w-[1600px] flex-col justify-between px-6 pt-32 pb-10 md:px-10 md:pt-40"
      >
        <div className="grid gap-6 md:grid-cols-12">
          <motion.p {...fadeUp(0.35)} className="font-mono text-[11px] uppercase tracking-[0.28em] text-paper/60 md:col-span-3">
            <span className="text-paper/40">(01)</span> — Portfolio ·
          </motion.p>
          <motion.p {...fadeUp(0.5)} className="text-balance text-sm leading-relaxed text-paper/70 md:col-span-5 md:col-start-8">
            {profile.about}
          </motion.p>
        </div>

        <motion.div
          ref={wrap}
          style={reduced ? undefined : { y: titleY, scale: titleScale }}
          className="relative mt-24 origin-left md:mt-0"
        >
          {/* floating chips — mouse parallax on a counter-layer */}
          <motion.div
            aria-hidden
            style={{ x: chipMX, y: chipMY }}
            className="animate-float absolute -top-8 right-[6%] hidden items-center gap-2 rounded-full border border-paper/20 bg-paper/10 px-3.5 py-1.5 font-mono text-[10px] uppercase tracking-[0.22em] text-paper/70 lg:flex"
          >
            <span className="animate-ping-soft h-1.5 w-1.5 rounded-full bg-emerald-400" />
            Open to work
          </motion.div>
          <motion.div
            aria-hidden
            style={{ x: chipBMX, y: chipBMY }}
            className="animate-float-slow absolute bottom-4 right-[30%] hidden rounded-full border border-paper/15 px-3.5 py-1.5 font-mono text-[10px] uppercase tracking-[0.22em] text-paper/50 lg:block"
          >
            AI · Full-stack
          </motion.div>

          <h1 className="text-display select-none text-[clamp(4rem,18vw,16rem)] font-semibold">
            <span className="block overflow-hidden pb-[0.06em] -mb-[0.06em]">
              <span className="inline-flex">
                {line1.split("").map((c, i) => (
                  <span key={i} data-char className="inline-block">
                    {c}
                  </span>
                ))}
              </span>
            </span>
            <span className="block overflow-hidden pb-[0.08em] -mb-[0.08em]">
              <span className="inline-flex items-end">
                <span className="mr-6 inline-block align-baseline font-mono text-[0.4em] uppercase tracking-[0.3em] text-paper/40">
                  {'<<>>'}
                </span>
                {line2.split("").map((c, i) => (
                  <span key={i} data-char className="inline-block">
                    {c}
                  </span>
                ))}
              </span>
            </span>
          </h1>
        </motion.div>

        <div className="mt-16 grid items-end gap-6 md:grid-cols-12">
          <motion.div {...fadeUp(0.95)} className="md:col-span-4">
            <p className="font-mono text-[11px] uppercase tracking-[0.28em] text-paper/40">
              Available for
            </p>
            <p className="mt-2 text-sm text-paper/80">
              Freelance · Internships · Collaborative builds
            </p>
          </motion.div>

          <motion.div {...fadeUp(1.1)} className="md:col-span-2 md:col-start-11 md:justify-self-end">
            <Magnetic strength={0.4}>
              <motion.a
                href="#work"
                animate={reduced ? undefined : { y: [0, 6, 0] }}
                transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
                className="group inline-flex items-center gap-3"
              >
                <span className="font-mono text-[11px] uppercase tracking-[0.28em]">
                  Scroll
                </span>
                <span className="grid h-9 w-9 place-items-center rounded-full border border-paper/30 transition-colors duration-300 group-hover:bg-paper group-hover:text-foreground">
                  ↓
                </span>
              </motion.a>
            </Magnetic>
          </motion.div>
        </div>
      </motion.div>

      <motion.div
        style={reduced ? undefined : { skewX }}
        className="relative border-y border-paper/15 py-5 text-[clamp(1.5rem,4vw,2.5rem)] font-display font-medium"
      >
        <Marquee items={profile.roles} speed={45} />
      </motion.div>
    </section>
  );
}
