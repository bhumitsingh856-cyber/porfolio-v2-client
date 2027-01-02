import { CurrentStudy } from "@/components/DeepLearning";
import { profile } from "@/lib/profile";
import { projects } from "@/lib/projects";
import { SkillsExplorer } from "@/components/home/SkillsExplorer";
import { Reveal } from "@/components/primitives/Reveal";
import activity from "@/lib/activity.json";

export default function About() {
  return (
    <div className="wrap pt-32 pb-20">
      <p className="eyebrow">About / {profile.location}</p>
      <h1 className="headline">Bhumit Singh.</h1>
      <div className="columns">
        <div>
          <p className="lead">
            I work on machine learning, AI agents and web applications.
          </p>
          <a className="pill my-6" href="/Bhumit-Singh.pdf" download>
            Download résumé ↓
          </a>
        </div>
        <div>
          {profile.bio.map((x) => (
            <p className="mb-4 text-lg" key={x}>
              {x}
            </p>
          ))}
        </div>
      </div>
      <section className="columns line py-12">
        <h2 className="eyebrow">Currently</h2>
        <div className="space-y-4 text-lg">
          <p>
            <CurrentStudy />
          </p>
          <p>
            <b>My setup</b> · Next.js and TypeScript for interfaces, FastAPI and
            LangGraph for agents, PostgreSQL for memory.
          </p>
        </div>
      </section>
      <section id="timeline" className="columns line py-12">
        <h2 className="eyebrow">Education & development</h2>
        <div className="timeline">
          {[
            ...profile.education
              .slice()
              .reverse()
              .map((e) => [e.period, e.title, e.org + " · " + e.meta]),
            ...projects
              .slice()
              .sort((a, b) => Date.parse(a.year) - Date.parse(b.year))
              .map((p) => [p.year, p.name, p.tagline]),
          ].map(([date, name, info]) => (
            <Reveal key={name}>
              <div className="pb-8">
                <span className="eyebrow">{date}</span>
                <h3 className="my-2 text-xl font-semibold">{name}</h3>
                <p>{info}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>
      <section className="line py-8">
        <div className="bar flex-wrap">
          <h2 className="text-xl font-semibold">GitHub contributions</h2>
          <a className="story-link" href={profile.github}>
            GitHub ↗
          </a>
        </div>
        <div
          className="calendar"
          role="img"
          aria-label="Daily GitHub contribution levels from low to high"
        >
          {activity.map(([date, level]) => (
            <i
              key={date}
              title={date + " · Level " + level + "/4"}
              style={{ opacity: 0.08 + Number(level) * 0.23 }}
            />
          ))}
        </div>
        <div className="bar text-xs">
          <span>{activity[0][0]}</span>
          <span>Snapshot through {activity[activity.length - 1][0]}</span>
        </div>
      </section>
      <SkillsExplorer />
    </div>
  );
}
