import { ProjectLink as Link } from "@/components/primitives/Transition";
import models from "@/lib/dl.json";
import styles from "./DeepLearning.module.css";

type Model = (typeof models)[number];

export function CurrentStudy() {
  return (
    <>
      I’m studying deep learning and building an{" "}
      <Link
        className="underline underline-offset-4"
        href={"/work/" + models[0].slug}
      >
        AI-generated image classifier
      </Link>{" "}
      in PyTorch.
    </>
  );
}

function Network() {
  return (
    <figure className={styles.network}>
      <figcaption className="eyebrow">CNN / Feature maps</figcaption>
      <svg
        viewBox="0 0 460 224"
        role="img"
        aria-label="A 64 by 64 RGB image passes through three convolution and pooling blocks with 32, 64 and 128 channels."
      >
        <defs>
          <pattern
            id="rgb-grid"
            width="8"
            height="8"
            patternUnits="userSpaceOnUse"
          >
            <path d="M0 8V0H8" stroke="#ffbf99" strokeWidth=".8" fill="none" />
          </pattern>
        </defs>
        <path d="M30 106H418" stroke="#df947f" strokeDasharray="4 5" />
        {[96, 76, 55, 38].map((size, i) => {
          const center = 56 + 115 * i;
          const count = [1, 4, 7, 10][i];
          return (
            <g key={size}>
              {Array.from({ length: count }, (_, j) => {
                const offset = (j - (count - 1) / 2) * 6;
                return (
                  <g
                    key={j}
                    transform={
                      "translate(" +
                      (center + offset) +
                      " 106) skewY(-24) scale(.78 1)"
                    }
                  >
                    <rect
                      x={-size / 2}
                      y={-size / 2}
                      height={size}
                      width={size}
                      rx={2}
                      fill={i === 0 ? "#522e29" : "#382323"}
                      stroke="#ff996f"
                      strokeWidth="1.3"
                    />
                    {j === count - 1 && (
                      <rect
                        x={-size / 2}
                        y={-size / 2}
                        height={size}
                        width={size}
                        fill="url(#rgb-grid)"
                      />
                    )}
                  </g>
                );
              })}
              <text
                x={center}
                y="210"
                textAnchor="middle"
                fill="#ffdfca"
                fontFamily="monospace"
                fontSize="15"
              >
                {["64×64 RGB", "32×32×32", "16×16×64", "8×8×128"][i]}
              </text>
            </g>
          );
        })}
      </svg>
    </figure>
  );
}

function Actions({ item, detail = false }: { item: Model; detail?: boolean }) {
  return (
    <div className="flex flex-wrap items-center gap-5 mt-7">
      {detail ? (
        <a
          className="pill"
          href={item.notebook}
          target="_blank"
          rel="noreferrer"
        >
          Training notebook ↗
        </a>
      ) : (
        <Link className="pill" href={"/work/" + item.slug}>
          View study →
        </Link>
      )}
      <a
        className="story-link"
        href={item.github}
        target="_blank"
        rel="noreferrer"
      >
        GitHub ↗
      </a>
    </div>
  );
}

export function DeepLearning() {
  return (
    <section id="deep-learning" className="wrap line pb-16">
      <p className="eyebrow">03 / Computer vision</p>
      <h2 className="headline">Deep learning.</h2>
      {models.map((item) => (
        <article
          data-study={item.slug}
          className={"wash project-card lift " + styles.study}
          key={item.slug}
        >
          <div className={styles.grid}>
            <Link
              href={"/work/" + item.slug}
              data-cursor="View"
              aria-label={"View " + item.name}
            >
              <Network />
            </Link>
            <div>
              <p className="eyebrow">{item.status} · PyTorch</p>
              <h3 className="headline">
                <Link href={"/work/" + item.slug}>{item.name}</Link>
              </h3>
              <p className="lead">{item.summary}</p>
              <Actions item={item} />
            </div>
          </div>
        </article>
      ))}
    </section>
  );
}

export function DeepStudy({ item }: { item: Model }) {
  return (
    <article className={styles.study}>
      <header className="wash pt-32 pb-16">
        <div className="wrap">
          <Link className="story-link" href="/work#deep-learning">
            ← Deep learning
          </Link>
          <h1 className="headline">{item.name}</h1>
          <p className="eyebrow mb-6">
            {item.status} · {item.category}
          </p>
          <p className="lead">{item.summary}</p>
          <Actions item={item} detail />
        </div>
      </header>
      <div className="wrap py-16">
        <div className={styles.grid}>
          <Network />
          <div>
            <h2 className="text-3xl font-semibold">Inside the model</h2>
            <p className="my-4">
              Each convolutional block uses batch normalization, ReLU and max
              pooling. Pooling halves the width and height while the number of
              channels increases.
            </p>
            <p>
              After adaptive pooling, two linear layers produce scores for the
              two classes. The training notebook uses cross-entropy loss and the
              AdamW optimizer.
            </p>
            <a
              className="story-link mt-5 inline-block"
              href={item.source}
              target="_blank"
              rel="noreferrer"
            >
              Model code ↗
            </a>
          </div>
        </div>
        <ol className="flow">
          {item.workflow.map((step) => (
            <li key={step}>{step}</li>
          ))}
        </ol>
        <div className="columns line">
          <h2 className="eyebrow">Prediction output</h2>
          <div>
            <p className="lead">
              The API returns the predicted class, confidence and probabilities
              for both classes. A confidence score describes one prediction. It
              can’t establish an image’s origin.
            </p>
            <p className="my-5">{item.tech.join(" · ")}</p>
            <a
              className="story-link"
              href={item.api}
              target="_blank"
              rel="noreferrer"
            >
              FastAPI code ↗
            </a>
          </div>
        </div>
      </div>
    </article>
  );
}
