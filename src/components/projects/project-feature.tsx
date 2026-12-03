import Link from "next/link";
import { CmsImage } from "@/components/cms/cms-image";
import type { FeaturedProject } from "@/lib/content";
import { cn } from "@/lib/utils";

// The current photos are about 600px wide, so they are not shown much larger.
const sizes = "(min-width: 45rem) 680px, 100vw";

export function ProjectFeature({
  project,
  reversed,
}: {
  project: FeaturedProject;
  reversed: boolean;
}) {
  const { width, height } = project.featuredImage;

  return (
    // One link per project: a single, descriptive anchor for SEO and keyboards.
    <Link
      href={`/projects/${project.slug}`}
      className={cn(
        "group flex flex-col items-center justify-center gap-6 px-gutter lg:flex-row lg:gap-16",
        reversed && "lg:flex-row-reverse",
      )}
    >
      {/* The photo's own proportions, so nothing is cropped. */}
      <div
        className="relative w-full max-w-[42.5rem] overflow-hidden rounded-lg"
        style={{ aspectRatio: width && height ? `${width} / ${height}` : "5 / 4" }}
      >
        <CmsImage
          asset={project.featuredImage}
          alt={`${project.title} project`}
          fill
          sizes={sizes}
          className="object-cover transition-transform duration-700 motion-safe:group-hover:scale-[1.03]"
        />
        {project.thumbnailColour && (
          <CmsImage
            asset={project.thumbnailColour}
            aria-hidden
            fill
            sizes={sizes}
            className="object-cover opacity-0 transition-[opacity,scale] duration-700 group-hover:opacity-100 group-focus-visible:opacity-100 motion-safe:group-hover:scale-[1.03]"
          />
        )}
      </div>

      <div className="flex flex-col items-center text-center lg:w-80 lg:shrink-0 lg:items-start lg:text-left">
        <h3 className="text-feature">{project.title}</h3>
        <p className="mt-2 text-xl text-brand">{project.structuralSystem}</p>
        <span aria-hidden className="mt-4 flex items-center gap-3">
          <span className="relative h-px w-36 bg-input">
            <span className="absolute inset-y-0 left-0 w-1/2 bg-brand transition-transform duration-500 group-hover:translate-x-full group-focus-visible:translate-x-full" />
          </span>
          <span className="text-caption text-muted-foreground transition-colors group-hover:text-foreground">
            details
          </span>
        </span>
      </div>
    </Link>
  );
}
