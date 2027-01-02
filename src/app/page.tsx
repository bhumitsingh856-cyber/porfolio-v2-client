import { CurrentStudy } from "@/components/DeepLearning";
import { Hero } from "@/components/home/Hero";
import { FeaturedWork } from "@/components/home/FeaturedWork";
import { SkillsExplorer } from "@/components/home/SkillsExplorer";
import Link from "next/link";

export default function Index() {
  return (
    <>
      <Hero />
      <FeaturedWork />
      <div className="wrap py-12">
        <SkillsExplorer />
        <section className="columns line my-12">
          <h2 className="eyebrow">Currently / Indore, India</h2>
          <div>
            <p className="lead">
              <CurrentStudy />
            </p>
            <Link className="story-link mt-6 inline-block" href="/about">
              More about me →
            </Link>
          </div>
        </section>
      </div>
    </>
  );
}
