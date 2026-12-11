"use client";

import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { Plus } from "lucide-react";
import { profile } from "@/lib/profile";
import { Reveal } from "@/components/primitives/Reveal";

const categories = Object.entries(profile.skills) as [string, string[]][];

const blurbs: Record<string, string> = {
  Languages: "The core tongues everything else is written in.",
  Frontend: "Interfaces people actually enjoy touching.",
  Backend: "The services, stores and plumbing behind the UI.",
  AI: "Agents, retrieval and LLM systems — the layer most of my work lives in.",
  ML: "From notebooks to models: the data science toolkit.",
  Tools: "The everyday arsenal that ships products.",
};

/**
 * Expanding category rows for the About page: one stack open at a time,
 * big display type, staggered oversized chips, animated height. The open
 * row's name fills dark; hovering slides it right.
 */
export function SkillAccordion() {
  const [open, setOpen] = useState(0);
  const reduced = useReducedMotion();

  return (
    <div className="border-t hairline">
      {categories.map(([cat, items], i) => {
        const isOpen = open === i;
        return (
          <Reveal key={cat} delay={i * 0.04} variant="up" className="border-b hairline">
            <button
              type="button"
              aria-expanded={isOpen}
              onClick={() => setOpen(isOpen ? -1 : i)}
              className="group relative flex w-full items-center gap-4 overflow-hidden py-5 text-left md:gap-6 md:py-7"
            >
              <span
                aria-hidden
                className={`absolute inset-0 origin-bottom bg-foreground/[0.035] transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                  isOpen ? "scale-y-100" : "scale-y-0 group-hover:scale-y-100"
                }`}
              />
              <span className="relative font-mono text-[11px] tracking-[0.2em] text-muted-foreground">
                ({String(i + 1).padStart(2, "0")})
              </span>
              <span
                className={`text-display relative text-[clamp(1.75rem,4vw,3.25rem)] font-medium leading-none transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                  isOpen ? "translate-x-2" : "group-hover:translate-x-2"
                } ${isOpen ? "" : "text-muted-foreground group-hover:text-foreground"}`}
              >
                {cat}
              </span>
              <span className="relative ml-auto hidden font-mono text-[11px] uppercase tracking-[0.22em] text-muted-foreground sm:block">
                {items.length} tools
              </span>
              <span
                aria-hidden
                className={`relative grid h-9 w-9 shrink-0 place-items-center rounded-full border transition-all duration-500 ${
                  isOpen
                    ? "rotate-45 border-foreground bg-foreground text-paper"
                    : "hairline group-hover:border-foreground"
                }`}
              >
                <Plus className="h-4 w-4" />
              </span>
            </button>

            <AnimatePresence initial={false}>
              {isOpen && (
                <motion.div
                  key="panel"
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{
                    duration: reduced ? 0.15 : 0.55,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className="overflow-hidden"
                >
                  <div className="pb-8 pl-10 md:pl-16">
                    <p className="max-w-md text-sm leading-relaxed text-muted-foreground">
                      {blurbs[cat]}
                    </p>
                    <motion.ul
                      initial="hidden"
                      animate="show"
                      variants={{
                        hidden: {},
                        show: { transition: { staggerChildren: 0.045, delayChildren: 0.08 } },
                      }}
                      className="mt-5 flex flex-wrap gap-2"
                    >
                      {items.map((it, j) => (
                        <motion.li
                          key={it}
                          variants={{
                            hidden: { opacity: 0, y: 14 },
                            show: {
                              opacity: 1,
                              y: 0,
                              transition: { duration: 0.45, ease: [0.22, 1, 0.36, 1] },
                            },
                          }}
                          whileHover={reduced ? undefined : { y: -3 }}
                          className="cursor-default rounded-full border hairline bg-background px-3.5 py-1.5 text-sm font-medium transition-colors duration-300 hover:border-foreground hover:bg-foreground hover:text-paper"
                        >
                          <span className="mr-1.5 font-mono text-[10px] opacity-40">
                            {String(j + 1).padStart(2, "0")}
                          </span>
                          {it}
                        </motion.li>
                      ))}
                    </motion.ul>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </Reveal>
        );
      })}
    </div>
  );
}
