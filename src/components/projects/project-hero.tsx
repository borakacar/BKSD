import { CmsImage } from "@/components/cms/cms-image";
import { IntroWords } from "@/components/motion/intro-words";
import { SplineScene } from "@/components/projects/spline-scene";
import { PageHeading } from "@/components/typography/page-heading";
import type { Project } from "@/lib/content";

export function ProjectHero({ project }: { project: Project }) {
  return (
    <section className="relative px-4 pt-10 lg:px-10 lg:pt-20">
      <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-20">
        <div>
          <PageHeading className="text-feature">
            <IntroWords text={project.title} />
          </PageHeading>
          <p className="mt-6 text-lg text-brand">{project.structuralSystem}</p>
          <dl className="mt-4">
            {project.facts.map((fact) => (
              <div key={fact.label} className="grid grid-cols-2 border-t py-4">
                <dt className="text-muted-foreground">{fact.label}</dt>
                <dd>{fact.value}</dd>
              </div>
            ))}
          </dl>
        </div>
        <div className="relative aspect-5/4 overflow-hidden rounded-lg">
          <CmsImage
            asset={project.heroImage}
            alt={`${project.title}, exterior view`}
            fill
            preload
            sizes="(min-width: 62rem) 50vw, 100vw"
            className="object-cover"
          />
        </div>
      </div>
      {project.splineScene && <SplineScene scene={project.splineScene} />}
    </section>
  );
}
