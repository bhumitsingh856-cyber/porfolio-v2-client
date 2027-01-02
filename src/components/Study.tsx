"use client";
import { useRef, useState } from "react";
import { ProjectLink as Link } from "@/components/primitives/Transition";
import { projects } from "@/lib/projects";
import { ProjectLinks, tint } from "./home/FeaturedWork";

const flows = [
  [
    "Research question",
    "LangGraph planner",
    "Parallel researchers",
    "Section writers",
    "Report & RAG chat",
  ],
  ["Prompt", "LangChain", "React files", "Sandpack preview", "Edit or export"],
  [
    "Web or chat",
    "FastAPI",
    "LangGraph",
    "Student tools or Pinecone",
    "Student response",
  ],
  [
    "PDF or DOCX",
    "Text extraction",
    "Pinecone",
    "LangChain retrieval",
    "Chat response",
  ],
  [
    "React client",
    "JWT sign-in",
    "Express & Socket.IO",
    "MongoDB",
    "Chat history",
  ],
];
const captions = [
  ["Research workspace", "Agent workflow", "Report Q&A"],
  ["Project editor", "Generated interface", "Dashboard preview"],
  ["Campus workspace", "Student conversation", "Assistant response"],
  ["Chat workspace", "Image tools", "Generation results"],
  ["User profile", "Feed", "Orbit AI"],
];
export function Study({ index }: { index: number }) {
  const p = projects[index],
    next = projects[(index + 1) % projects.length];
  const [n, set] = useState(0);
  const [zoom, setZoom] = useState(false);
  const modal = useRef<HTMLDialogElement>(null);
  const start = useRef(0);
  const frames = [p.frame1, p.frame2, p.frame3];
  function step(delta: number) {
    set((i) => (i + delta + 3) % 3);
    setZoom(false);
  }
  const controls = (
    <div className="bar">
      <button
        className="round"
        aria-label="Previous screen"
        onClick={() => step(-1)}
      >
        ←
      </button>
      <span aria-live="polite">
        0{n + 1} / 03 · {captions[index][n]}
      </span>
      <button
        className="round"
        aria-label="Next screen"
        onClick={() => step(1)}
      >
        →
      </button>
    </div>
  );
  return (
    <article className="study" style={tint(p)}>
      <header className="wash pt-32 pb-14">
        <div className="wrap">
          <Link href="/work" className="story-link">
            ← All work
          </Link>
          <h1 className="headline">{p.name}</h1>
          <div className="bar flex-wrap">
            <p className="lead">{p.tagline}</p>
            <ProjectLinks p={p} />
          </div>
          <img
            className="cinema"

            src={p.image.trim()}
            alt={p.name + " cover"}
          />
        </div>
      </header>
      <nav className="study-nav" aria-label="Case study">
        {["Overview", "Walkthrough", "Architecture", "Stack"].map((x) => (
          <a className="story-link" href={"#" + x} key={x}>
            {x}
          </a>
        ))}
      </nav>
      <div className="wrap">
        <section id="Overview" className="study-overview">
          <div>
            <h2 className="eyebrow">
              Overview <span aria-hidden="true"> / </span> {p.year}
            </h2>
            <p className="study-intro">{p.summary}</p>
          </div>
          <div>
            <h3 className="eyebrow" id="feature-heading">
              Key features
            </h3>
            <ul
              data-lenis-prevent
              tabIndex={0}
              aria-labelledby="feature-heading"
            >
              {p.features.map((feature, i) => (
                <li key={feature}>
                  <span className="eyebrow" aria-hidden="true">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  {feature}
                </li>
              ))}
            </ul>
          </div>
        </section>
        <section id="Walkthrough">
          <h2 className="headline">Walkthrough</h2>
          <button
            className="screen"
            data-cursor="Zoom"
            onClick={() => {
              setZoom(false);
              modal.current?.showModal();
            }}
          >
            <img
              key={n}
              className="enter"
              src={frames[n]}
              alt={"Enlarge " + captions[index][n]}
            />
          </button>
          {controls}
          <div className="grid grid-cols-3 gap-3">
            {frames.map((src, i) => (
              <button
                className="thumb"
                key={src}
                aria-pressed={i === n}
                onClick={() => set(i)}
              >
                <img src={src} alt={captions[index][i]} />
              </button>
            ))}
          </div>
        </section>
        <dialog
          ref={modal}
          data-lenis-prevent
          onKeyDown={(e) => {
            if (e.key === "ArrowRight") step(1);
            if (e.key === "ArrowLeft") step(-1);
          }}
        >
          <div className="bar">
            <button className="pill" onClick={() => setZoom(!zoom)}>
              {zoom ? "Fit" : "Zoom in"}
            </button>
            <button className="pill" onClick={() => modal.current?.close()}>
              Close ×
            </button>
          </div>
          <div
            className="viewer"
            data-cursor={zoom ? "Zoom out" : "Drag"}
            style={{ touchAction: zoom ? "auto" : "pan-y" }}
            onPointerDown={(e) => {
              start.current = e.clientX;
              e.currentTarget.setPointerCapture(e.pointerId);
            }}
            onPointerUp={(e) => {
              const d = e.clientX - start.current;
              if (!zoom && Math.abs(d) > 45) step(d > 0 ? -1 : 1);
              else if (Math.abs(d) < 8) setZoom(!zoom);
            }}
          >
            <img
              draggable={false}
              className={zoom ? "large" : ""}
              src={frames[n]}
              alt={captions[index][n]}
            />
          </div>
          {controls}
        </dialog>
        <section id="Architecture">
          <h2 className="headline">Architecture</h2>
          <ol className="flow">
            {flows[index].map((x) => (
              <li key={x}>{x}</li>
            ))}
          </ol>
          {p.architecture?.map((a) => (
            <div className="line columns" key={a.label}>
              <strong>{a.label}</strong>
              <div>
                {a.items.map((item) => (
                  <p key={item}>{item}</p>
                ))}
              </div>
            </div>
          ))}
        </section>
        <section id="Stack" className="columns">
          <h2 className="eyebrow">Technology</h2>
          <p className="lead">{p.tech.join(" · ")}</p>
        </section>
        <Link
          className="story-link mb-6"
          href={
            "/work/" +
            projects[(index + projects.length - 1) % projects.length].slug
          }
        >
          ← Previous project
        </Link>
      </div>
      <Link
        data-study={next.slug}
        href={"/work/" + next.slug}
        className="wash block py-16"
        style={tint(next)}
        data-cursor="Next"
      >
        <div className="wrap columns">
          <div>
            <span className="eyebrow">Next project</span>
            <h2 className="headline">{next.name} ↗</h2>
          </div>
          <img
            className="cinema"

            src={next.image.trim()}
            alt=""
          />
        </div>
      </Link>
    </article>
  );
}
