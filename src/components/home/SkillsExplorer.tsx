"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { ArrowLeft, ArrowRight, Search, Shuffle, X } from "lucide-react";
import { profile } from "@/lib/profile";
import { Reveal } from "@/components/primitives/Reveal";
import { Magnetic } from "@/components/primitives/Magnetic";

const categories = Object.entries(profile.skills) as [string, string[]][];
const totalSkills = categories.reduce((n, [, xs]) => n + xs.length, 0);

/* Flat lookup: every skill with the category it belongs to. */
const allSkills = categories.flatMap(([cat, xs]) =>
  xs.map((name) => ({ name, cat })),
);

const categoryBlurbs: Record<string, string> = {
  Languages: "The core tongues everything else is written in.",
  Frontend: "Interfaces people actually enjoy touching.",
  Backend: "The services, stores and plumbing behind the UI.",
  AI: "Agents, retrieval and LLM systems — the layer most of my work lives in.",
  ML: "From notebooks to models: the data science toolkit.",
  Tools: "The everyday arsenal that ships products.",
};

const skillBlurbs: Record<string, string> = {
  Python: "My default language for AI systems — from agent orchestration to data pipelines.",
  TypeScript: "Type-safe frontend and backend code; the backbone of my Next.js work.",
  JavaScript: "The runtime underneath the browser apps I ship — and Node services.",
  Java: "Foundations from coursework — OOP, data structures, and JVM fundamentals.",
  React: "Component-driven UIs with hooks, Suspense and motion layered on top.",
  "Next.js": "App Router, server components and full-stack routes — most of my shipped products run on it.",
  "Tailwind CSS": "Utility-first styling that keeps interfaces consistent without the CSS sprawl.",
  "Shadcn UI": "Accessible, copy-in components styled with Tailwind — my default UI kit.",
  "Node.js": "JavaScript on the server for APIs and real-time services.",
  Express: "Minimal, battle-tested HTTP servers for my backends.",
  FastAPI: "Python APIs with automatic docs — pairs with my AI services.",
  MongoDB: "Document store for flexible schemas in app backends.",
  PostgreSQL: "Relational reliability for structured product data.",
  SQL: "Querying, modelling and joining data across every backend I build.",
  LangChain: "Chains and retrievers that glue LLMs to real data.",
  LangGraph: "Stateful multi-agent workflows — the core of my research systems.",
  RAG: "Retrieval-augmented generation over private documents, with citations.",
  LLMs: "Model selection, prompting and evaluation across providers.",
  MCP: "Model Context Protocol integrations connecting agents to tools.",
  Numpy: "Vectorised arrays — the substrate for all ML experimentation.",
  Pandas: "Dataframes for wrangling messy datasets into shape.",
  Matplotlib: "Plots that explain model behaviour, not decorate it.",
  Seaborn: "Statistical visualisations for EDA and results.",
  "Scikit-Learn": "Classical ML models — regression, classification, clustering.",
  Clerk: "Auth and user management without rolling my own.",
  Cloudinary: "Image and media handling and delivery for products.",
  LangSmith: "Tracing and evaluating LLM behaviour in production.",
  Git: "Version control as a daily habit, branching included.",
};

const EASE = [0.22, 1, 0.36, 1] as const;

const chipContainer = {
  hidden: {},
  show: { transition: { staggerChildren: 0.04, delayChildren: 0.05 } },
  exit: { transition: { staggerChildren: 0.015, staggerDirection: -1 } },
};

const chipItem = {
  hidden: { opacity: 0, y: 14 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: EASE },
  },
  exit: { opacity: 0, y: -8, transition: { duration: 0.15 } },
};

/**
 * Interactive toolbox: category rail → skill detail card → chip grid.
 * Clicking a chip loads its detail; prev/next cycles within the stack;
 * search filters every skill across categories; shuffle jumps to a random
 * one. Auto-advances categories when idle (pauses on hover/focus).
 */
export function SkillsExplorer() {
  const [active, setActive] = useState(0);
  const [selected, setSelected] = useState(categories[0][1][0]);
  const [query, setQuery] = useState("");
  const [paused, setPaused] = useState(false);
  const reduced = useReducedMotion();

  const [cat, items] = categories[active];
  const searching = query.trim().length > 0;

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return [];
    return allSkills.filter(
      (s) => s.name.toLowerCase().includes(q) || s.cat.toLowerCase().includes(q),
    );
  }, [query]);

  const selectCategory = (i: number) => {
    setActive(i);
    setSelected(categories[i][1][0]);
    setQuery("");
  };

  const pickSkill = (name: string, catName: string) => {
    const idx = categories.findIndex(([c]) => c === catName);
    if (idx >= 0) setActive(idx);
    setSelected(name);
    setQuery("");
  };

  const shuffle = () => {
    const pool = allSkills.filter((s) => s.name !== selected);
    const pick = pool[Math.floor(Math.random() * pool.length)];
    pickSkill(pick.name, pick.cat);
  };

  const step = (dir: 1 | -1) => {
    const i = items.indexOf(selected);
    const next = items[(i + dir + items.length) % items.length];
    setSelected(next);
  };

  /* Idle auto-advance through categories (never while searching). */
  useEffect(() => {
    if (paused || reduced || searching) return;
    const id = setInterval(() => {
      const next = (active + 1) % categories.length;
      setActive(next);
      setSelected(categories[next][1][0]);
    }, 4500);
    return () => clearInterval(id);
  }, [paused, reduced, searching, active, selected]);

  const selectedIndex = items.indexOf(selected);
  const touchStart = useRef<{ x: number; y: number } | null>(null);

  const onCardTouchStart = (e: React.TouchEvent) => {
    const t = e.touches[0];
    touchStart.current = { x: t.clientX, y: t.clientY };
  };

  const onCardTouchEnd = (e: React.TouchEvent) => {
    const start = touchStart.current;
    touchStart.current = null;
    if (!start) return;
    const t = e.changedTouches[0];
    const dx = t.clientX - start.x;
    const dy = t.clientY - start.y;
    if (Math.abs(dx) > 48 && Math.abs(dx) > Math.abs(dy) * 1.5) {
      step(dx < 0 ? 1 : -1);
    }
  };

  return (
    <div
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
      className="mt-24 max-w-full border-t hairline pt-12 md:mt-32"
    >
      <div className="flex flex-wrap items-end justify-between gap-5">
        <Reveal className="min-w-0">
          <h3 className="text-display text-[clamp(1.5rem,3vw,2.5rem)] font-medium">
            The toolbox
          </h3>
          <p className="mt-2 font-mono text-[11px] uppercase tracking-[0.25em] text-muted-foreground">
            {categories.length} stacks · {totalSkills} tools · click any skill
          </p>
        </Reveal>

        <Reveal delay={0.08} className="flex min-w-0 flex-1 items-center gap-2.5 sm:flex-none">
          <label className="group relative flex min-w-0 flex-1 items-center sm:flex-none">
            <Search className="pointer-events-none absolute left-3.5 h-3.5 w-3.5 shrink-0 text-muted-foreground transition-colors group-focus-within:text-foreground" />
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search skills…"
              aria-label="Search skills"
              className="w-full min-w-0 rounded-full border hairline bg-background py-2.5 pr-8 pl-9 text-sm transition-[border-color,width] duration-300 outline-none placeholder:text-muted-foreground/60 focus:border-foreground sm:w-44 sm:focus:w-60 md:w-52"
            />
            {query && (
              <button
                type="button"
                onClick={() => setQuery("")}
                aria-label="Clear search"
                className="absolute right-2 grid h-6 w-6 min-h-6 min-w-6 shrink-0 place-items-center rounded-full text-muted-foreground transition-colors hover:bg-foreground hover:text-paper"
              >
                <X className="h-3 w-3" />
              </button>
            )}
          </label>
          <Magnetic strength={0.25} className="inline-block shrink-0">
            <button
              type="button"
              onClick={shuffle}
              className="inline-flex min-h-11 items-center gap-2 rounded-full border hairline bg-transparent px-3.5 py-2.5 text-sm font-medium text-foreground transition-all duration-300 hover:-translate-y-0.5 hover:border-foreground hover:bg-secondary active:translate-y-0 sm:px-4"
            >
              <Shuffle className="h-3.5 w-3.5 shrink-0" />
              <span className="hidden sm:inline">Shuffle</span>
            </button>
          </Magnetic>
        </Reveal>
      </div>

      <div className="mt-10 grid min-w-0 gap-8 md:grid-cols-12 md:gap-14">
        {/* category rail */}
        <Reveal variant="left" className="min-w-0 md:col-span-4">
          <ul
            className="mask-fade-x -mx-6 flex gap-2 overflow-x-auto px-6 pt-1 pb-3 md:mx-0 md:flex-col md:gap-0 md:overflow-visible md:px-0 md:pt-0 md:pb-0 md:[mask-image:none] [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
            role="tablist"
            aria-label="Skill categories"
          >
            {categories.map(([name, xs], i) => {
              const isActive = i === active && !searching;
              return (
                <li key={name} className="shrink-0 snap-start md:shrink md:snap-align-none">
                  <button
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => selectCategory(i)}
                    className={`group relative flex min-h-11 w-full items-center gap-3 rounded-full border px-4 py-2.5 text-left transition-all duration-400 sm:gap-4 md:rounded-none md:border-0 md:border-b md:border-border md:px-0 md:py-3.5 ${
                      isActive
                        ? "border-foreground bg-secondary text-foreground md:bg-transparent"
                        : "border-border text-muted-foreground hover:border-foreground/40 hover:text-foreground md:hover:border-border"
                    }`}
                  >
                    {/* active accent bar (desktop) */}
                    <span
                      aria-hidden
                      className={`absolute top-1/2 left-0 hidden h-6 w-[3px] -translate-y-1/2 rounded-full bg-foreground transition-all duration-400 md:block ${
                        isActive ? "opacity-100" : "opacity-0"
                      }`}
                    />
                    <span
                      className={`relative hidden font-mono text-[11px] tracking-[0.2em] transition-opacity duration-300 min-[420px]:block ${
                        isActive ? "opacity-100" : "opacity-50 group-hover:opacity-80"
                      }`}
                    >
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <span
                      className={`relative font-display text-base font-medium whitespace-nowrap transition-all duration-400 ease-out md:text-[clamp(1.35rem,2.2vw,2rem)] ${
                        isActive ? "md:translate-x-3" : "group-hover:translate-x-1"
                      }`}
                    >
                      {name}
                    </span>
                    <span
                      className={`relative ml-auto hidden items-center gap-2.5 font-mono text-[11px] md:flex ${
                        isActive ? "opacity-70" : "opacity-50"
                      }`}
                    >
                      {xs.length}
                      <span
                        aria-hidden
                        className={`h-1.5 w-1.5 rounded-full bg-foreground transition-all duration-300 ${
                          isActive ? "scale-100 opacity-100" : "scale-50 opacity-0"
                        }`}
                      />
                    </span>
                  </button>
                </li>
              );
            })}
          </ul>

          {/* auto-advance progress */}
          {!reduced && !searching && (
            <div className="mt-5 hidden h-px w-full overflow-hidden bg-border md:block" aria-hidden>
              <motion.div
                key={`${active}-${paused}-${selected}`}
                initial={{ scaleX: 0 }}
                animate={{ scaleX: paused ? 0.2 : 1 }}
                transition={{ duration: paused ? 0.3 : 4.5, ease: "linear" }}
                className="h-full origin-left bg-foreground/60"
              />
            </div>
          )}
          <p className="mt-5 hidden max-w-xs text-sm leading-relaxed text-muted-foreground md:block">
            {categoryBlurbs[cat]}
          </p>
        </Reveal>

        {/* panel: search results OR detail + chips */}
        <div className="relative min-w-0 md:col-span-8">
          <AnimatePresence mode="wait">
            {searching ? (
              <motion.div
                key="search"
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                transition={{ duration: 0.4, ease: EASE }}
              >
                <p className="font-mono text-[11px] uppercase tracking-[0.25em] text-muted-foreground">
                  {results.length} match{results.length === 1 ? "" : "es"} for “{query.trim()}”
                </p>
                {results.length === 0 ? (
                  <p className="mt-8 max-w-sm text-muted-foreground">
                    Nothing in the toolbox matches that — yet. Try “python”, “react” or “sql”.
                  </p>
                ) : (
                  <ul className="mt-6 divide-y divide-border border-y hairline">
                    {results.map((r) => (
                      <li key={`${r.cat}-${r.name}`}>
                        <button
                          type="button"
                          onClick={() => pickSkill(r.name, r.cat)}
                          className="group flex min-h-11 w-full min-w-0 items-center gap-3 py-3.5 text-left transition-colors sm:gap-4"
                        >
                          <span className="w-16 shrink-0 truncate font-mono text-[10px] uppercase tracking-[0.2em] text-muted-foreground sm:w-20">
                            {r.cat}
                          </span>
                          <span className="min-w-0 flex-1 truncate font-display text-lg font-medium transition-transform duration-300 group-hover:translate-x-1.5 sm:text-xl">
                            {r.name}
                          </span>
                          <span aria-hidden className="ml-auto opacity-0 transition-all duration-300 group-hover:translate-x-1 group-hover:opacity-100">
                            →
                          </span>
                        </button>
                      </li>
                    ))}
                  </ul>
                )}
              </motion.div>
            ) : (
              <motion.div
                key={cat}
                initial="hidden"
                animate="show"
                exit="exit"
                variants={chipContainer}
              >
                {/* detail card */}
                <motion.div
                  variants={chipItem}
                  onTouchStart={onCardTouchStart}
                  onTouchEnd={onCardTouchEnd}
                  className="group relative min-w-0 touch-pan-y overflow-hidden rounded-md border hairline bg-background p-5 transition-shadow duration-500 hover:shadow-[0_18px_50px_-24px_rgba(22,22,22,0.35)] min-[420px]:p-6 md:p-8"
                >
                  <motion.span
                    aria-hidden
                    initial={{ opacity: 0, x: 32 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.7, ease: EASE, delay: 0.1 }}
                    className="pointer-events-none absolute top-3 right-5 hidden select-none font-display text-[5.5rem] font-bold leading-none lg:block"
                    style={{
                      WebkitTextStroke: "1px rgba(22,22,22,0.14)",
                      color: "transparent",
                    }}
                  >
                    {String(selectedIndex + 1).padStart(2, "0")}
                  </motion.span>

                  <AnimatePresence mode="wait">
                    <motion.div
                      key={selected}
                      initial={{ opacity: 0, y: 18 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -14 }}
                      transition={{ duration: 0.45, ease: EASE }}
                    >
                      <p className="font-mono text-[11px] uppercase tracking-[0.25em] text-muted-foreground">
                        {cat} · {String(selectedIndex + 1).padStart(2, "0")} /{" "}
                        {String(items.length).padStart(2, "0")}
                      </p>
                      <h4 className="text-display mt-3 text-[clamp(1.75rem,4.5vw,3.75rem)] font-medium leading-[1.05] break-words">
                        {selected}
                      </h4>
                      <p className="mt-4 max-w-md leading-relaxed text-pretty text-muted-foreground">
                        {skillBlurbs[selected] ?? categoryBlurbs[cat]}
                      </p>
                    </motion.div>
                  </AnimatePresence>

                  <div className="mt-7 flex min-w-0 items-center gap-2.5">
                    <button
                      type="button"
                      onClick={() => step(-1)}
                      aria-label="Previous skill"
                      className="grid h-11 w-11 shrink-0 place-items-center rounded-full border hairline transition-all duration-300 hover:border-foreground hover:bg-foreground hover:text-paper active:scale-90 md:h-9 md:w-9"
                    >
                      <ArrowLeft className="h-4 w-4" />
                    </button>
                    <button
                      type="button"
                      onClick={() => step(1)}
                      aria-label="Next skill"
                      className="grid h-11 w-11 shrink-0 place-items-center rounded-full border hairline transition-all duration-300 hover:border-foreground hover:bg-foreground hover:text-paper active:scale-90 md:h-9 md:w-9"
                    >
                      <ArrowRight className="h-4 w-4" />
                    </button>
                    <span className="ml-2 min-w-0 truncate font-mono text-[10px] uppercase tracking-[0.22em] text-muted-foreground">
                      <span className="sm:hidden">Swipe to browse</span>
                      <span className="hidden sm:inline">Browse the stack</span>
                    </span>
                  </div>
                </motion.div>

                {/* chip grid */}
                <p className="mt-8 font-mono text-[11px] uppercase tracking-[0.25em] text-muted-foreground">
                  In {cat}
                </p>
                <ul className="mt-4 flex flex-wrap gap-2 sm:gap-2.5">
                  {items.map((it, i) => {
                    const isSel = it === selected;
                    return (
                      <motion.li key={it} variants={chipItem} className="min-w-0">
                        <button
                          type="button"
                          onClick={() => setSelected(it)}
                          aria-pressed={isSel}
                          className={`inline-flex min-h-11 cursor-pointer items-center rounded-full border px-3.5 py-2 text-sm font-medium whitespace-nowrap transition-all duration-300 hover:-translate-y-0.5 active:translate-y-0 min-[420px]:px-4 md:min-h-0 ${
                            isSel
                              ? "border-foreground bg-secondary text-foreground shadow-[0_8px_20px_-12px_rgba(22,22,22,0.4)]"
                              : "hairline bg-background text-foreground hover:border-foreground/60 hover:bg-secondary/70"
                          }`}
                        >
                          <span className={`mr-2 hidden font-mono text-[10px] min-[420px]:inline ${isSel ? "opacity-70" : "opacity-40"}`}>
                            {String(i + 1).padStart(2, "0")}
                          </span>
                          {it}
                          {isSel && (
                            <span
                              aria-hidden
                              className="ml-2 inline-block h-1.5 w-1.5 translate-y-[-1px] rounded-full bg-foreground align-middle"
                            />
                          )}
                        </button>
                      </motion.li>
                    );
                  })}
                </ul>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}
