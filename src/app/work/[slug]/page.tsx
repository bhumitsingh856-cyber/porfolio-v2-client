import deepModels from "@/lib/dl.json";
import { DeepStudy } from "@/components/DeepLearning";
import models from "@/lib/ml.json";
import { ModelStudy } from "@/components/ML";
import { projects, getProject } from "@/lib/projects";
import { notFound } from "next/navigation";
import { Study } from "@/components/Study";

export default async function ProjectPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const deep = deepModels.find((item) => item.slug === slug);
  if (deep) return <DeepStudy item={deep} />;
  const model = models.find((item) => item.slug === slug);
  if (model) return <ModelStudy item={model} />;
  const project = getProject(slug);
  if (!project) notFound();
  return <Study index={projects.indexOf(project)} />;
}
