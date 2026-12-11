"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { motion, useMotionValueEvent, useReducedMotion, useScroll } from "motion/react";

const links = [
  { to: "/", label: "Index" },
  { to: "/work", label: "Work" },
  { to: "/about", label: "About" },
  { to: "/certificates", label: "Certificates" },
  { to: "/contact", label: "Contact" },
] as const;

export function SiteHeader() {
  const pathname = usePathname();
  const reduced = useReducedMotion();
  const [time, setTime] = useState("");
  const [hidden, setHidden] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { scrollY } = useScroll();

  /* Hide on scroll down, reappear on scroll up; gain a blurred surface
     once the user is past the hero fold. */
  useMotionValueEvent(scrollY, "change", (latest) => {
    const prev = scrollY.getPrevious() ?? 0;
    setHidden(!reduced && latest > prev && latest > 140);
    setScrolled(latest > 40);
  });

  useEffect(() => {
    const fmt = () => {
      const d = new Date();
      const t = new Intl.DateTimeFormat("en-IN", {
        hour: "2-digit",
        minute: "2-digit",
        timeZone: "Asia/Kolkata",
        hour12: false,
      }).format(d);
      setTime(`${t} IST`);
    };
    fmt();
    const id = setInterval(fmt, 30_000);
    return () => clearInterval(id);
  }, []);

  return (
    <motion.header
      animate={{ y: hidden ? "-110%" : "0%" }}
      transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
      className={`fixed inset-x-0 top-0 z-50 transition-[background-color,backdrop-filter,color,border-color] duration-500 ${
        scrolled
          ? "border-b hairline bg-background/95 text-foreground"
          : "border-b border-transparent text-paper mix-blend-difference"
      }`}
    >
      <motion.div
        initial={reduced ? false : { opacity: 0, y: -16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1], delay: 0.2 }}
        className="mx-auto flex max-w-[1600px] items-center justify-between px-6 py-5 md:px-10"
      >
        <Link
          href="/"
          className="group font-display text-sm font-semibold tracking-tight"
          aria-label="Home"
        >
          Bhumit Singh<span className="opacity-50 transition-opacity group-hover:opacity-100">.</span>
        </Link>
        <nav className="hidden items-center gap-8 text-[13px] font-medium tracking-wide md:flex">
          {links.map((l) => {
            const active =
              l.to === "/" ? pathname === "/" : pathname.startsWith(l.to);
            return (
              <Link
                key={l.to}
                href={l.to}
                className="group relative inline-flex items-center gap-1.5"
              >
                <span className="relative grid h-1 w-1 place-items-center">
                  {active && (
                    <motion.span
                      layoutId="nav-dot"
                      transition={{ type: "spring", stiffness: 500, damping: 32 }}
                      className="absolute h-1 w-1 rounded-full bg-current"
                    />
                  )}
                </span>
                <span className="relative">
                  {l.label}
                  <span className="absolute -bottom-0.5 left-0 h-px w-full origin-right scale-x-0 bg-current transition-transform duration-400 ease-out group-hover:origin-left group-hover:scale-x-100" />
                </span>
              </Link>
            );
          })}
        </nav>
        <div className="hidden font-mono text-[11px] uppercase tracking-[0.2em] opacity-70 md:block">
          Indore · {time}
        </div>
        <nav className="flex items-center gap-5 text-[13px] font-medium md:hidden">
          {links.slice(1).map((l) => (
            <Link key={l.to} href={l.to} className={pathname.startsWith(l.to) ? "opacity-100 underline underline-offset-4" : "opacity-80"}>
              {l.label}
            </Link>
          ))}
        </nav>
      </motion.div>
    </motion.header>
  );
}
