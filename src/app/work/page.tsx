import Link from "next/link";
import { projects } from "@/lib/projects";
import { Reveal, Stagger, StaggerItem } from "@/components/primitives/Reveal";
import { AnimatedText } from "@/components/primitives/AnimatedText";
import { SectionLabel } from "@/components/primitives/SectionLabel";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Work — Bhumit Singh",
  description:
    "Selected projects by Bhumit Singh — multi-agent research systems, AI chat platforms, social apps and AI-powered tooling.",
  openGraph: {
    title: "Work — Bhumit Singh",
    description: "Selected projects and case studies.",
  },
};

export default function WorkPage() {
  return (
    <section className="bg-background">
      <div className="mx-auto max-w-[1600px] px-6 pt-40 pb-28 md:px-10 md:pt-48 md:pb-40">
        <Reveal>
          <SectionLabel index="(W)">Work · 2025 — Present</SectionLabel>
        </Reveal>
        <h1 className="text-display mt-6 text-[clamp(3rem,10vw,9rem)] font-semibold">
          <AnimatedText text="Selected work." delay={0.1} />
        </h1>

        <Stagger as="ul" stagger={0.07} className="mt-20 border-t hairline">
          {projects.map((p, i) => (
            <StaggerItem key={p.slug} as="li" className="border-b hairline">
              <Link
                href={`/work/${p.slug}`}
                data-cursor="View"
                className="group relative grid gap-4 overflow-hidden py-8 transition-colors duration-500 md:grid-cols-12 md:items-baseline md:gap-6 md:py-12"
              >
                {/* fill sweep behind the row on hover */}
                <span aria-hidden className="absolute inset-0 origin-bottom scale-y-0 bg-foreground/[0.04] transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-y-100" />
                <span className="relative font-mono text-[11px] uppercase tracking-[0.28em] text-muted-foreground md:col-span-1">
                  ({String(i + 1).padStart(2, "0")})
                </span>
                <span className="text-display relative text-[clamp(2rem,6vw,5rem)] font-medium leading-[0.95] transition-transform duration-500 ease-out group-hover:translate-x-3 md:col-span-6">
                  {p.name}
                </span>
                <span className="relative text-sm text-muted-foreground md:col-span-3">
                  {p.role}
                </span>
                <span className="relative inline-flex items-center justify-end gap-2 text-sm md:col-span-2">
                  <span className="font-mono text-[11px] uppercase tracking-[0.28em] text-muted-foreground">
                    {p.year}
                  </span>
                  <span
                    aria-hidden
                    className="grid h-9 w-9 place-items-center rounded-full border hairline transition-all duration-500 group-hover:rotate-45 group-hover:bg-foreground group-hover:text-paper"
                  >
                    ↗
                  </span>
                </span>
              </Link>
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </section>
  );
}