import { profile } from "@/lib/profile";
import { Reveal } from "@/components/primitives/Reveal";
import { SkillAccordion } from "@/components/skills/SkillAccordion";
import { Parallax } from "@/components/primitives/Parallax";
import { SectionLabel } from "@/components/primitives/SectionLabel";
import { ImagePlaceholder } from "@/components/primitives/ImagePlaceholder";

export default function AboutPage() {
  return (
    <section className="bg-background">
      <div className="mx-auto max-w-[1600px] px-6 pt-40 pb-28 md:px-10 md:pt-48 md:pb-40">
        <div className="grid gap-12 md:grid-cols-12">
          <div className="md:col-span-7">
            <Reveal>
              <SectionLabel index="(A)">About</SectionLabel>
            </Reveal>
            <Reveal delay={0.05}>
              <h1 className="text-display mt-6 text-[clamp(2.5rem,8vw,7rem)] font-semibold leading-[0.95]">
                Engineer.
                <br />
                <span className="italic text-muted-foreground">Curious.</span>
                <br />
                Shipping.
              </h1>
            </Reveal>
          </div>
          <div className="md:col-span-4 md:col-start-9">
            <Reveal variant="scale">
              <Parallax speed={36}>
                <ImagePlaceholder label={profile.initials} ratio="3 / 4" />
              </Parallax>
            </Reveal>
          </div>
        </div>

        <div className="mt-24 grid gap-12 md:grid-cols-12">
          <div className="md:col-span-4">
            <SectionLabel>Bio</SectionLabel>
          </div>
          <div className="space-y-6 md:col-span-7">
            <p className="text-lg leading-relaxed text-foreground md:text-xl">{profile.about}</p>
            {profile.bio.map((p, i) => (
              <Reveal key={i} delay={i * 0.05}>
                <p className="text-lg leading-relaxed text-foreground md:text-xl">
                  {p}
                </p>
              </Reveal>
            ))}
          </div>
        </div>

        <div className="mt-24 grid gap-12 md:grid-cols-12">
          <div className="md:col-span-4">
            <SectionLabel>Education</SectionLabel>
          </div>
          <ol className="md:col-span-7">
            {profile.education.map((e, i) => (
              <Reveal
                key={i}
                delay={i * 0.05}
                as="li"
                className="group grid gap-2 border-t hairline py-6 transition-all duration-500 hover:pl-3 md:grid-cols-12"
              >
                <span className="font-mono text-[11px] uppercase tracking-[0.25em] text-muted-foreground md:col-span-3">
                  {e.period}
                </span>
                <div className="md:col-span-7">
                  <p className="text-display text-xl font-medium transition-transform duration-500 group-hover:translate-x-1">{e.title}</p>
                  <p className="text-sm text-muted-foreground">{e.org}</p>
                </div>
                <span className="font-mono text-sm md:col-span-2 md:text-right">
                  {e.meta}
                </span>
              </Reveal>
            ))}
          </ol>
        </div>

        <div className="mt-24 grid gap-12 md:grid-cols-12">
          <div className="md:col-span-4">
            <div className="md:sticky md:top-32">
              <SectionLabel>Skills</SectionLabel>
              <Reveal delay={0.08}>
                <p className="mt-5 max-w-xs text-sm leading-relaxed text-muted-foreground">
                  Six stacks, one toolbox. Open a row to see what lives inside
                  — click again to fold it away.
                </p>
              </Reveal>
            </div>
          </div>
          <div className="md:col-span-8">
            <SkillAccordion />
          </div>
        </div>
      </div>
    </section>
  );
}
