import type { CSSProperties } from "react";
import type { Project } from "./projects";
const accents: Record<string, string> = {
  "agent-atlas": "#568deb",
  "gen-ui": "#ab72db",
  "campus-assistant": "#21ad87",
  "orion-studio-ai": "#dc7564",
  orbit: "#6896a9",
};
export function tint(p: Project) {
  return {
    "--tint": accents[p.slug],
  } as CSSProperties;
}
