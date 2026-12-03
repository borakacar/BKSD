"use client";

import { ChevronRightIcon } from "lucide-react";
import { useState } from "react";
import { ProjectFeature } from "@/components/projects/project-feature";
import { Button } from "@/components/ui/button";
import type { FeaturedProject } from "@/lib/content";
import { cn } from "@/lib/utils";

export function FeaturedProjects({
  heading,
  projects,
  pageSize,
}: {
  heading: string;
  projects: FeaturedProject[];
  pageSize: number;
}) {
  const [visible, setVisible] = useState(pageSize);

  return (
    <section aria-labelledby="featured-projects">
      <h2 id="featured-projects" className="sr-only">
        {heading}
      </h2>
      {/* Every project is in the HTML so search engines can follow it. */}
      <ul className="flex flex-col gap-24 lg:gap-40">
        {projects.map((project, index) => (
          <li
            key={project.slug}
            hidden={index >= visible}
            // Rows revealed by "load more" rise in one after another.
            className={cn(
              index >= pageSize &&
                "motion-safe:transition-[opacity,translate] motion-safe:duration-1000 motion-safe:ease-out motion-safe:starting:translate-y-12 motion-safe:starting:opacity-0",
            )}
            style={{
              transitionDelay: `${Math.max(index - pageSize, 0) % pageSize * 150}ms`,
            }}
          >
            <ProjectFeature project={project} reversed={index % 2 === 1} />
          </li>
        ))}
      </ul>

      {visible < projects.length && (
        <div className="mt-20 flex justify-center">
          <Button
            variant="ghost"
            size="lg"
            className="text-muted-foreground"
            onClick={() => setVisible((count) => count + pageSize)}
          >
            load more
            <ChevronRightIcon aria-hidden />
          </Button>
        </div>
      )}
    </section>
  );
}
