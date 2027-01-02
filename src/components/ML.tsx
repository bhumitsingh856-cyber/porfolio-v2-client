import { ProjectLink as Link } from "@/components/primitives/Transition";
import type { CSSProperties } from "react";
import { Mail, Clapperboard, ScatterChart } from "lucide-react";
import models from "@/lib/ml.json";

const icons = [Mail, Clapperboard, ScatterChart];
function color(tint: string) {
  return { "--tint": tint } as CSSProperties;
}
function DemoLink({ item }: { item: (typeof models)[number] }) {
  return (
    <a
      className="pill"
      href={item.live}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={item.liveLabel + " for " + item.name}
    >
      {item.liveLabel} ↗
    </a>
  );
}
export function MachineLearning() {
  return (
    <section id="machine-learning" className="ml-section">
      <div className="wrap">
        <p className="eyebrow">02 / Model studies</p>
        <h2 className="headline">Machine learning.</h2>
        <div className="model-grid">
          {models.map((item, i) => {
            const Icon = icons[i];
            return (
              <article
                data-study={item.slug}
                key={item.slug}
                style={color(item.tint)}
                className="model-card wash lift relative"
              >
                <div className="bar">
                  <Icon size={26} />
                  <span className="eyebrow">{item.task}</span>
                </div>
                <h3>
                  <Link
                    href={"/work/" + item.slug}
                    className="after:absolute after:inset-0"
                    data-cursor="View"
                  >
                    {item.name}
                  </Link>
                </h3>
                <p>{item.model}</p>
                <div className="result">
                  <strong>{item.result}</strong>
                  <span>{item.metric}</span>
                </div>
                <div className="bar border-t flex-wrap">
                  <span>View study →</span>
                  <div className="relative">
                    <DemoLink item={item} />
                  </div>
                </div>
              </article>
            );
          })}
        </div>
        <p className="mt-5 text-sm text-muted-foreground">
          Results come from each notebook’s held-out test set. The classifiers
          report accuracy and the regression model reports R².
        </p>
      </div>
    </section>
  );
}

export function ModelStudy({ item }: { item: (typeof models)[number] }) {
  const next = models[(models.indexOf(item) + 1) % models.length];
  return (
    <article className="model-study" style={color(item.tint)}>
      <header className="wash pt-32 pb-16">
        <div className="wrap">
          <Link href="/work#machine-learning" className="story-link">
            ← Machine learning
          </Link>
          <h1 className="headline">{item.name}</h1>
          <p className="lead">{item.summary}</p>
          <div className="flex flex-wrap gap-4 mt-8">
            <DemoLink item={item} />
            <a
              className="pill"
              href={
                item.github + "/blob/HEAD/preprocessing/" + item.book + ".ipynb"
              }
              target="_blank"
              rel="noreferrer"
            >
              Training notebook ↗
            </a>
            <a
              className="pill"
              href={item.github}
              target="_blank"
              rel="noreferrer"
            >
              GitHub ↗
            </a>
          </div>
        </div>
      </header>
      <div className="wrap py-16">
        <div className="columns">
          <div>
            <p className="eyebrow">{item.metric}</p>
            <p className="headline">{item.result}</p>
          </div>
          <div>
            <p className="lead">
              I held out {item.test} of the data for testing.
            </p>
            <p className="mt-4">
              {item.metric === "Test R²"
                ? "R² measures how much variation in the test scores the model explains."
                : "Accuracy is the share of examples the model classified correctly."}{" "}
              The notebook uses a fixed random seed of 42.
            </p>
            <p className="mt-5">{item.tech.join(" · ")}</p>
          </div>
        </div>
        <ol className="flow">
          {[item.input, item.model, item.output].map((s) => (
            <li key={s}>{s}</li>
          ))}
        </ol>
        <Link className="story-link" href={"/work/" + next.slug}>
          Next study · {next.name} →
        </Link>
      </div>
    </article>
  );
}
