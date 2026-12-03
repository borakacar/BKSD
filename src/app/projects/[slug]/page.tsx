import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Sections } from "@/components/cms/sections";
import { SectionBreak } from "@/components/layout/section-break";
import { ProjectHero } from "@/components/projects/project-hero";
import { ProjectSlider } from "@/components/projects/project-slider";
import { getProject, getProjectCards } from "@/lib/content";
import { pageMetadata } from "@/lib/metadata";

// Every project is prerendered, so no streaming placeholder is needed.
export const instant = false;

export async function generateStaticParams() {
  return (await getProjectCards()).map(({ slug }) => ({ slug }));
}

export async function generateMetadata({
  params,
}: PageProps<"/projects/[slug]">): Promise<Metadata> {
  const project = await getProject((await params).slug);
  if (!project) return {};

  const location = project.facts.find((fact) => fact.label === "Location");

  return pageMetadata({
    seo: project.seo,
    path: `/projects/${project.slug}`,
    title: project.title,
    description: `${project.title}: ${project.structuralSystem.toLowerCase()} structural design${location ? ` in ${location.value}` : ""}.`,
    image: project.heroImage.url,
  });
}

export default async function ProjectPage({
  params,
}: PageProps<"/projects/[slug]">) {
  const project = await getProject((await params).slug);
  if (!project) notFound();

  return (
    <article>
      <ProjectHero project={project} />
      <Sections sections={project.content} label={project.title} hasIntro />
      <SectionBreak />
      <ProjectSlider
        heading="More projects"
        projects={await getProjectCards()}
      />
      <SectionBreak />
    </article>
  );
}
