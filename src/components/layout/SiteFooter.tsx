"use client";
import { useState } from "react";
import { profile } from "@/lib/profile";
import Link from "next/link";
export function SiteFooter() {
  const [status, change] = useState("Copy email");
  async function copy() {
    try {
      await navigator.clipboard.writeText(profile.email);
      change("Copied ✓");
    } catch {
      change(profile.email);
    }
    setTimeout(() => change("Copy email"), 3000);
  }
  return (
    <footer className="finale print:hidden">
      <div className="wrap">
        <p className="eyebrow">Have something in mind?</p>
        <Link className="build" href="/contact">
          Let’s build
          <br />
          something.<span>↗</span>
        </Link>
        <div className="flex flex-wrap gap-4 py-8">
          <a className="pill" href={"mailto:" + profile.email}>
            Get in touch ↗
          </a>
          <button className="pill" onClick={copy} aria-live="polite">
            <span key={status} className="enter">
              {status}
            </span>
          </button>
        </div>
        <div className="bar flex-wrap border-t">
          <div className="flex flex-wrap gap-5">
            {["GitHub", "LinkedIn", "Instagram"].map((x, i) => (
              <a
                key={x}
                className="story-link"
                href={[profile.github, profile.linkedin, profile.instagram][i]}
              >
                {x}
              </a>
            ))}
          </div>
          <button
            onClick={() =>
              window.scrollTo({
                top: 0,
                behavior: matchMedia("(prefers-reduced-motion:reduce)").matches
                  ? "instant"
                  : "smooth",
              })
            }
          >
            ↑ Top
          </button>
        </div>
        <div className="bar flex-wrap text-sm">
          <span>Indore, India</span>
          <span>© Bhumit Singh</span>
        </div>
      </div>
    </footer>
  );
}
