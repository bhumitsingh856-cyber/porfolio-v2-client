"use client";
import { useState } from "react";
import { profile } from "@/lib/profile";
import { projects } from "@/lib/projects";
import { TechnologyIcon } from "./TechnologyIcon";
import Link from "next/link";

import deepModels from "@/lib/dl.json";
import models from "@/lib/ml.json";
const skillBlurbs: Record<string, string> = {
  Python:
    "My default language for AI systems — from agent orchestration to data pipelines.",
  TypeScript:
    "Type-safe frontend and backend code, the backbone of my Next.js work.",
  JavaScript: "Browser interactions and Node.js services.",
  Java: "Foundations from coursework — OOP, data structures, and JVM fundamentals.",
  React: "Component-driven UIs with hooks, Suspense and motion layered on top.",
  "Next.js":
    "Routing, server components and API endpoints for my web projects.",
  "Tailwind CSS":
    "Utility-first styling that keeps interfaces consistent without the CSS sprawl.",
  "Shadcn UI":
    "Accessible, copy-in components styled with Tailwind — my default UI kit.",
  "Node.js": "JavaScript on the server for APIs and real-time services.",
  Express: "HTTP routes and middleware for Node.js.",
  FastAPI: "Python APIs with automatic docs — pairs with my AI services.",
  MongoDB: "Document store for flexible schemas in app backends.",
  PostgreSQL: "Relational reliability for structured product data.",
  SQL: "Querying, modelling and joining data across every backend I build.",
  LangChain: "Chains and retrievers that glue LLMs to real data.",
  LangGraph:
    "Stateful multi-agent workflows — the core of my research systems.",
  RAG: "Retrieval-augmented generation over private documents, with citations.",
  LLMs: "Model selection, prompting and evaluation across providers.",
  MCP: "Model Context Protocol integrations connecting agents to tools.",
  PyTorch:
    "I use PyTorch to train a convolutional neural network for image classification.",
  Numpy: "Vectorised arrays — the substrate for all ML experimentation.",
  Pandas: "Dataframes for wrangling messy datasets into shape.",
  Matplotlib: "Plots that explain model behaviour, not decorate it.",
  Seaborn: "Statistical visualisations for EDA and results.",
  "Scikit-Learn":
    "Classical ML models — regression, classification, clustering.",
  Clerk: "Auth and user management without rolling my own.",
  Cloudinary: "Image and media handling and delivery for products.",
  LangSmith: "Tracing model calls and reviewing agent workflows.",
  Git: "Version control as a daily habit, branching included.",
};

const groups = Object.entries(profile.skills);

const extra: Record<string, string[]> = {
  "agent-atlas": [
    "Python",
    "TypeScript",
    "React",
    "Tailwind CSS",
    "LangChain",
    "RAG",
    "LLMs",
    "SQL",
    "Shadcn UI",
  ],
  "gen-ui": ["React", "Clerk", "Tailwind CSS", "LLMs"],
  "campus-assistant": [
    "Python",
    "React",
    "LangChain",
    "LLMs",
    "SQL",
    "RAG",
    "Shadcn UI",
  ],
  "orion-studio-ai": ["React", "LangChain", "Tailwind CSS", "RAG", "LLMs"],
  orbit: ["JavaScript", "LLMs"],
};
export function SkillsExplorer() {
  const [group, filter] = useState(3);
  const [selected, choose] = useState("LangGraph");
  const [hover, preview] = useState("");
  const skill = hover || selected;
  const matches = [...projects, ...models, ...deepModels].filter((p) =>
    [...p.tech, ...(extra[p.slug] ?? [])].includes(skill),
  );

  return (
    <section className="tools" id="skills">
      <h2 className="headline">Skills in use.</h2>
      <div className="flex flex-wrap gap-2">
        {groups.map(([label, skills], i) => (
          <button
            className="pill"
            key={label}
            aria-pressed={group === i}
            onClick={() => {
              filter(i);
              choose(skills[0]);
              preview("");
            }}
          >
            {label}
          </button>
        ))}
      </div>
      <div className="columns mt-9">
        <div onMouseLeave={() => preview("")}>
          {groups[group][1].map((name) => (
            <button
              className="skill line"
              aria-label={name}
              key={name}
              onFocus={() => preview(name)}
              onBlur={() => preview("")}
              onMouseEnter={() => preview(name)}
              onClick={() => {
                choose(name);
                preview("");
              }}
              aria-pressed={selected === name}
            >
              <TechnologyIcon name={name} />
              {name}
              <span className="ml-auto">{selected === name ? "●" : "↗"}</span>
            </button>
          ))}
        </div>
        <div>
          <div className="enter" key={skill}>
            <h3 className="text-3xl font-semibold">{skill}</h3>
            <p className="my-4 text-lg">{skillBlurbs[skill]}</p>
            {matches.length ? (
              <div className="branches">
                {matches.map((p) => (
                  <Link href={"/work/" + p.slug} key={p.slug}>
                    {p.name} ↗
                  </Link>
                ))}
              </div>
            ) : (
              <p className="eyebrow">No published project linked</p>
            )}
          </div>
          <details className="mt-6">
            <summary>Explore this category</summary>
            {groups[group][1].map((x) => (
              <p className="mt-3" key={x}>
                <b>{x}</b> · {skillBlurbs[x]}
              </p>
            ))}
          </details>
        </div>
      </div>
    </section>
  );
}
