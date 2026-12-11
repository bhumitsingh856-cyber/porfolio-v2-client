"use client"
import Link from "next/link";
import { Reveal, Stagger, StaggerItem } from "@/components/primitives/Reveal";
import { SectionLabel } from "@/components/primitives/SectionLabel";
import { profile } from "@/lib/profile";

export function Certificates() {
  return (
    <section id="certificates" className="relative bg-background">
      <div className="mx-auto max-w-[1600px] px-6 py-28 md:px-10 md:py-40">
        <Reveal variant="blur">
          <div className="mb-12 flex items-end justify-between gap-6 md:mb-20">
            <div>
              <SectionLabel index="(04)">Certificates & Badges</SectionLabel>
              <h2 className="text-display mt-4 text-[clamp(2.25rem,6vw,5rem)] font-medium">
                Credentials
                <span className="text-muted-foreground"> — receipts of the craft.</span>
              </h2>
            </div>
            <Link
              href="/certificates"
              className="story-link hidden shrink-0 text-sm font-medium md:inline-flex"
            >
              All credentials →
            </Link>
          </div>
        </Reveal>

        <Stagger
          as="ul"
          stagger={0.07}
          className="grid gap-px overflow-hidden rounded-md border hairline bg-border md:grid-cols-2 lg:grid-cols-3"
        >
          {profile.certificates.map((c, i) => (
            <StaggerItem key={c.name} as="li" className="h-full">
              <a
                href={c.url}
                target="_blank"
                rel="noreferrer noopener"
                data-cursor="Verify"
                className="group relative flex h-full flex-col overflow-hidden bg-background transition-[transform,background-color] duration-500 ease-out hover:-translate-y-1 hover:bg-foreground/[0.025]"
              >
                {/* badge art */}
                <div className="relative h-36 overflow-hidden bg-muted">
                  <img
                    src={c.image}
                    alt={`${c.name} badge`}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-[800ms] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.08]"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-background/70 via-transparent to-transparent" />
                  <span className="absolute top-4 left-4 grid h-9 w-9 place-items-center rounded-full border border-paper/50 bg-foreground/40 font-mono text-[10px] tracking-[0.15em] text-paper transition-transform duration-500 group-hover:rotate-[360deg]">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <span className="absolute right-4 bottom-3 font-mono text-[11px] uppercase tracking-[0.28em] text-foreground/70">
                    {c.year}
                  </span>
                </div>

                <div className="flex flex-1 flex-col justify-between gap-8 p-7 md:p-8">
                  <div>
                    <h3 className="font-display text-[clamp(1.125rem,1.4vw,1.5rem)] font-medium leading-tight transition-transform duration-500 ease-out group-hover:translate-x-1">
                      {c.name}
                    </h3>
                    <p className="mt-2.5 text-sm text-muted-foreground">{c.issuer}</p>
                  </div>
                  <div className="flex items-center justify-between gap-4">
                    <span className="font-mono text-[10px] uppercase tracking-[0.25em] text-foreground/40">
                      ID · {c.credentialId || "—"}
                    </span>
                    <span className="inline-flex translate-y-1 items-center gap-1 text-sm font-medium opacity-0 transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100">
                      Verify →
                    </span>
                  </div>
                </div>
                {/* top accent sweep */}
                <span className="absolute inset-x-0 top-0 h-0.5 origin-left scale-x-0 bg-foreground transition-transform duration-500 ease-out group-hover:scale-x-100" />
              </a>
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </section>
  );
}
