"use client";
import { useRef, useState, useEffect, type CSSProperties } from "react";
import { projects, type Project } from "@/lib/projects";
import { ProjectLink as Link } from "@/components/primitives/Transition";
import models from "@/lib/ml.json";

import { tint } from "@/lib/tint";
export { tint };
export function ProjectLinks({ p }: { p: Project }) {
  return (
    <div className="flex flex-wrap items-center gap-5 py-4">
      <a
        className="pill"
        href={p.links.live}
        target="_blank"
        rel="noreferrer"
        data-cursor="Open"
      >
        Live demo ↗
      </a>
      <a
        className="story-link"
        href={p.links.github}
        target="_blank"
        rel="noreferrer"
      >
        GitHub ↗
      </a>
    </div>
  );
}
export function Browser({ p }: { p: Project }) {
  const [slide, change] = useState(0);
  const [hover, enter] = useState(false);
  useEffect(() => {
    if (!hover || matchMedia("(prefers-reduced-motion:reduce)").matches) return;
    const timer = setInterval(() => change((n) => (n + 1) % 4), 1800);
    return () => clearInterval(timer);
  }, [hover]);
  return (
    <Link
      className="browser"
      data-cursor="View"
      href={"/work/" + p.slug}
      onMouseEnter={() => enter(true)}
      onMouseLeave={() => {
        enter(false);
        change(0);
      }}
      aria-label={"Explore " + p.name}
    >
      <span>
        ● ● ● <span>{p.links.live?.split("/")[2]}</span>
      </span>
      <div>
        {[p.image.trim(), p.frame1, p.frame2, p.frame3].map((src, i) => (
          <img
            key={src}
            alt=""
            src={src}
            loading="lazy"
            style={{ opacity: slide === i ? 1 : 0 }}
          />
        ))}
      </div>
    </Link>
  );
}

function useProjectStack() {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const deck = ref.current!;
    const cards = Array.from(
      deck.querySelectorAll<HTMLElement>(".project-card"),
    );
    const enabled = matchMedia(
      "(min-width:960px) and (min-height:720px) and (prefers-reduced-motion:no-preference)",
    );
    let frame = 0;
    const ease = (v: number) => {
      const t = Math.min(1, Math.max(0, v));
      return t * t * (3 - 2 * t);
    };
    function update() {
      frame = 0;
      const box = deck.getBoundingClientRect();
      if (!enabled.matches || box.bottom < 0 || box.top > innerHeight) return;
      // Read the next card's leading edge before applying any transforms.
      const tops = cards.map((card) => card.getBoundingClientRect().top);
      cards.forEach((card, i) => {
        const covered = tops
          .slice(i + 1)
          .reduce(
            (sum, top) => sum + ease((innerHeight - top) / (innerHeight - 130)),
            0,
          );
        card.style.setProperty("--scale", String(1 - covered * 0.033));
        card.style.setProperty("--shade", String(covered * 0.075));
      });
    }
    function schedule() {
      if (!frame) frame = requestAnimationFrame(update);
    }
    const observer = new ResizeObserver(schedule);
    observer.observe(deck);
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    enabled.addEventListener("change", schedule);
    schedule();
    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
      enabled.removeEventListener("change", schedule);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
    };
  }, []);
  return ref;
}
export function FeaturedWork() {
  const stack = useProjectStack();
  const picks = [
    projects.find((p) => p.slug === "agent-atlas")!,
    projects.find((p) => p.slug === "gen-ui")!,
    models[0],
  ];
  return (
    <section className="wrap picked" id="work">
      <div className="bar flex-wrap">
        <h2 className="headline">Selected work.</h2>
        <Link href="/work" className="story-link">
          All projects ↗
        </Link>
      </div>
      <div className="deck" ref={stack}>
        {picks.map((p, i) => (
          <article
            data-study={p.slug}
            key={p.slug}
            className="project-card wash lift"
            style={
              {
                ...("github" in p ? { "--tint": p.tint } : tint(p)),
                "--order": i,
              } as CSSProperties & { "--order": number }
            }
          >
            <div className="bar">
              <span className="eyebrow">0{i + 1} / 03</span>
              <span className="eyebrow">
                {"github" in p ? "Machine learning" : "AI application"}
              </span>
            </div>
            <div className="split">
              {"github" in p ? (
                <Link
                  className="lab-preview"
                  href={"/work/" + p.slug}
                  data-cursor="View"
                >
                  <span className="eyebrow">Logistic regression</span>
                  <strong>{p.result}</strong>
                  <span>Accuracy on the {p.test} test split</span>
                  <div className="test-strip" aria-hidden="true" />
                  <span className="eyebrow">
                    Email → TF-IDF → Spam or legitimate
                  </span>
                </Link>
              ) : (
                <Browser p={p} />
              )}
              <div>
                <h3 className="headline">
                  <Link href={"/work/" + p.slug}>{p.name}</Link>
                </h3>
                <p className="lead">
                  {"github" in p
                    ? "I trained a classifier to flag spam using the words in an email."
                    : p.tagline}
                </p>
                <p className="my-5 text-sm">{p.tech.slice(0, 4).join(" · ")}</p>
                {"github" in p ? (
                  <div className="flex flex-wrap gap-4 items-center py-4">
                    <a
                      className="pill"
                      href={p.live}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      {p.liveLabel} ↗
                    </a>
                    <Link className="story-link" href={"/work/" + p.slug}>
                      View study →
                    </Link>
                    <a
                      href={p.github}
                      className="story-link"
                      target="_blank"
                      rel="noreferrer"
                    >
                      GitHub ↗
                    </a>
                  </div>
                ) : (
                  <>
                    <ProjectLinks p={p} />
                    <Link className="story-link" href={"/work/" + p.slug}>
                      Read case study →
                    </Link>
                  </>
                )}
              </div>
            </div>
          </article>
        ))}
      </div>
      <div className="bar flex-wrap">
        <Link className="story-link" href="/work#ai">
          AI projects ↗
        </Link>
        <Link className="story-link" href="/work#machine-learning">
          Machine learning ↗
        </Link>
        <Link className="story-link" href="/work#deep-learning">
          Deep learning ↗
        </Link>
      </div>
    </section>
  );
}
