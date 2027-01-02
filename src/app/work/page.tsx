import deepModels from "@/lib/dl.json";
import { DeepLearning } from "@/components/DeepLearning";
import { projects } from "@/lib/projects";
import models from "@/lib/ml.json";
import { MachineLearning } from "@/components/ML";
import { tint } from "@/lib/tint";
import { Browser, ProjectLinks } from "@/components/home/FeaturedWork";
import { ProjectLink as Link } from "@/components/primitives/Transition";

export const metadata = { title: "Work — Bhumit Singh" };
export default function WorkPage() {
  return (
    <>
      <div className="wrap pt-32">
        <p className="eyebrow">
          Archive / {projects.length + models.length + deepModels.length}{" "}
          projects
        </p>
        <h1 className="headline">All work.</h1>
        <nav className="flex flex-wrap gap-3" aria-label="Project categories">
          <a className="pill" href="#ai">
            AI projects
          </a>
          <a className="pill" href="#machine-learning">
            Machine learning
          </a>
          <a className="pill" href="#deep-learning">
            Deep learning
          </a>
        </nav>
        <section id="ai" className="pt-16">
          <p className="eyebrow">01 / Applications</p>
          <h2 className="headline">AI & full-stack.</h2>
          {projects.map((p, i) => (
            <article
              data-study={p.slug}
              className="project-card wash lift"
              key={p.slug}
              style={tint(p)}
            >
              <div className="split">
                <Browser p={p} />
                <div>
                  <span className="eyebrow">
                    0{i + 1} / {p.year}
                  </span>
                  <h3 className="headline">
                    <Link href={"/work/" + p.slug}>{p.name}</Link>
                  </h3>
                  <p className="lead">{p.tagline}</p>
                  <ProjectLinks p={p} />
                  <Link className="story-link" href={"/work/" + p.slug}>
                    Read case study →
                  </Link>
                </div>
              </div>
            </article>
          ))}
        </section>
      </div>
      <MachineLearning />
      <DeepLearning />
    </>
  );
}
