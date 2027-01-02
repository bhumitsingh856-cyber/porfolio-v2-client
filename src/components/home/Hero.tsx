"use client";
import { ArrowDown, ArrowUpRight, Globe } from "lucide-react";
import { useState } from "react";
import { NeuralKnot } from "./NeuralKnot";
import { Magnetic } from "@/components/primitives/Magnetic";
import styles from "./Hero.module.css";

export function Hero() {
  const [secret, toggle] = useState(false);
  return (
    <section className={styles.hero + " grain"}>
      <div className={styles.stage}>
        <div className={styles.copy}>
          <p className={styles.available}>Available for work</p>
          <h1
            aria-label="Bhumit Singh"
            onPointerMove={(e) => {
              if (
                e.pointerType !== "mouse" ||
                matchMedia("(prefers-reduced-motion: reduce)").matches
              )
                return;
              const x = e.clientX,
                y = e.clientY;
              e.currentTarget.querySelectorAll("b").forEach((el) => {
                const r = el.getBoundingClientRect();
                const proximity = Math.max(
                  0,
                  1 -
                    Math.hypot(
                      r.left + r.width / 2 - x,
                      r.top + r.height / 2 - y,
                    ) /
                      155,
                );
                el.style.transform = "translateY(" + -0.07 * proximity + "em)";
              });
            }}
            onPointerLeave={(e) =>
              e.currentTarget
                .querySelectorAll("b")
                .forEach((el) => (el.style.transform = ""))
            }
          >
            {Array.from("Bhumit").map((x, i) => (
              <b key={i}>{x}</b>
            ))}
            <br />
            {Array.from("Singh").map((x, i) => (
              <b key={i}>{x}</b>
            ))}
            <span>.</span>
          </h1>
          <p className={styles.intro}>
            I build AI applications, train machine learning models and design
            web interfaces.
          </p>
          <div className={styles.actions}>
            <Magnetic>
              <a href="#work">
                View work <ArrowDown size={19} />
              </a>
            </Magnetic>
            <Magnetic>
              <a href="/Bhumit-Singh.pdf" download>
                Résumé <ArrowUpRight size={19} />
              </a>
            </Magnetic>
          </div>
        </div>
        <figure className={styles.figure}>
          <div className={styles.art}>
            <NeuralKnot />
            <i />
            <i />
            <i />
            <i />
          </div>
          <figcaption>
            <button aria-pressed={secret} onClick={() => toggle(!secret)}>
              {secret ? "Fig. 02 / Knot found. 404." : "Fig. 01 / Neural knot"}
            </button>
          </figcaption>
        </figure>
      </div>
      <div className={styles.bottom}>
        <span>
          <Globe size={17} /> Indore, India
        </span>
        <a href="#work">
          Scroll to explore <ArrowDown size={16} />
        </a>
      </div>
    </section>
  );
}
