import { CmsButtons } from "@/components/cms/cms-buttons";
import { CmsImage } from "@/components/cms/cms-image";
import { ContactForm } from "@/components/cms/contact-form";
import { Highlight } from "@/components/cms/highlight";
import { SectionBreak } from "@/components/layout/section-break";
import { ScrollWords } from "@/components/motion/scroll-words";
import { FeaturedProjects } from "@/components/projects/featured-projects";
import { ProjectFilterGrid } from "@/components/projects/project-filter-grid";
import { ProjectSlider } from "@/components/projects/project-slider";
import { HeroImage } from "@/components/sections/hero-image";
import { ServiceList } from "@/components/sections/service-list";
import {
  getMaterialNames,
  getProjectCards,
  type Section,
  type SplitColumn,
} from "@/lib/content";
import { cn } from "@/lib/utils";

const half = "(min-width: 62rem) 50vw, 100vw";
const paragraphs = (text: string) => text.split(/\n\s*\n/).filter(Boolean);

type Of<Name extends Section["__typename"]> = Extract<
  Section,
  { __typename: Name }
>;

function Column({ column, label }: { column: SplitColumn; label: string }) {
  const { image, heading, subheading, body, buttons } = column;
  // The first title is always an h2, so the outline never skips a level.
  const title = heading ?? subheading;

  return (
    <div>
      {image && (
        <CmsImage
          asset={image}
          alt={`${label} drawing or detail`}
          sizes={half}
          className="h-auto w-full rounded-lg"
        />
      )}
      {(title || body || buttons.length > 0) && (
        <div className="mx-auto max-w-xl py-4 lg:px-10">
          {title && <h2 className="text-subtitle">{title}</h2>}
          {heading && subheading && (
            <h3 className="mt-2 text-lg text-brand">{subheading}</h3>
          )}
          {body &&
            paragraphs(body).map((paragraph) => (
              <p key={paragraph} className="mt-4 text-muted-foreground">
                {paragraph}
              </p>
            ))}
          <CmsButtons buttons={buttons} className="justify-start" />
        </div>
      )}
    </div>
  );
}

function Collage({
  section,
  label,
}: {
  section: Of<"CollageBlockRecord">;
  label: string;
}) {
  const [first, second, third] = section.collageImages;
  const alt = `${label} construction view`;
  if (!third) return null;

  return (
    <div
      className={cn(
        "flex flex-col gap-10 px-4 lg:flex-row lg:items-center lg:px-10",
        section.reversed && "lg:flex-row-reverse",
      )}
    >
      <div className="flex flex-col gap-10 lg:w-[56%]">
        <CmsImage
          asset={first}
          alt={alt}
          sizes={half}
          className="h-auto w-full self-center rounded-lg lg:w-4/5"
        />
        <div className="flex flex-col gap-8 sm:flex-row sm:items-center">
          <CmsImage
            asset={second}
            alt={alt}
            sizes="(min-width: 62rem) 22vw, 100vw"
            className="h-auto w-full rounded-lg sm:w-2/5"
          />
          <p className="flex-1 text-muted-foreground">{section.text}</p>
        </div>
      </div>
      <div className="lg:flex-1 lg:px-10">
        <CmsImage
          asset={third}
          alt={alt}
          sizes={half}
          className="h-auto w-full rounded-lg"
        />
      </div>
    </div>
  );
}

async function Grid({ showFilter }: { showFilter: boolean }) {
  const [projects, materials] = await Promise.all([
    getProjectCards(),
    getMaterialNames(),
  ]);
  return (
    <ProjectFilterGrid
      projects={projects}
      materials={showFilter ? materials : []}
    />
  );
}

async function Slider({ heading }: { heading: string }) {
  return (
    <ProjectSlider heading={heading} projects={await getProjectCards()} />
  );
}

function renderSection(section: Section, label: string, afterHero: boolean) {
  switch (section.__typename) {
    case "HeroSectionRecord":
      return (
        <section
          className={cn("px-gutter", afterHero ? "mt-16 xl:-mt-14" : "pt-12")}
        >
          <ul className="flex flex-col gap-4 sm:flex-row sm:items-end sm:gap-6 lg:gap-10">
            {section.heroImages.map(({ id, image, colourImage }) => (
              <li key={id} className="flex-1">
                <HeroImage
                  src={image.url}
                  hoverSrc={colourImage.url}
                  alt={image.alt ?? label}
                  width={image.width ?? 1440}
                  height={image.height ?? 960}
                />
              </li>
            ))}
          </ul>
          <CmsButtons buttons={section.buttons} />
        </section>
      );
    case "SplitBlockRecord":
      return (
        <div className="grid items-center gap-6 px-4 lg:grid-cols-2 lg:gap-0 lg:px-10">
          {section.columns.map((column) => (
            <Column key={column.id} column={column} label={label} />
          ))}
        </div>
      );
    case "FullImageBlockRecord":
      return section.layout === "wide" ? (
        <div className="px-gutter">
          <div className="relative aspect-3/2 overflow-hidden rounded-lg lg:aspect-[3/1]">
            <CmsImage
              asset={section.image}
              fill
              sizes="100vw"
              className="object-cover"
            />
          </div>
        </div>
      ) : (
        <div className="px-4 lg:px-10">
          <CmsImage
            asset={section.image}
            alt={`${label} view`}
            sizes="100vw"
            className="h-auto w-full rounded-lg"
          />
        </div>
      );
    case "CollageBlockRecord":
      return <Collage section={section} label={label} />;
    case "QuoteSectionRecord": {
      const Tag = section.quotationMarks ? "blockquote" : "div";
      return (
        <section className="py-8 lg:py-12">
          <Tag className="mx-auto max-w-4xl px-gutter text-center text-title text-balance text-muted-foreground">
            <p>
              <ScrollWords
                text={
                  section.quotationMarks ? `“${section.text}”` : section.text
                }
              />
            </p>
          </Tag>
          <CmsButtons buttons={section.buttons} />
        </section>
      );
    }
    case "StatementSectionRecord": {
      const large = section.size === "large";
      return (
        <section className="px-gutter">
          <div
            className={cn(
              "mx-auto space-y-8 text-center text-balance",
              large
                ? "max-w-4xl text-feature"
                : "max-w-5xl text-subtitle text-muted-foreground",
            )}
          >
            {paragraphs(section.text).map((paragraph) => (
              <p key={paragraph}>
                <Highlight
                  text={paragraph}
                  phrase={section.highlight}
                  className={
                    large ? "text-brand" : "font-semibold text-foreground"
                  }
                />
              </p>
            ))}
          </div>
          <CmsButtons buttons={section.buttons} />
        </section>
      );
    }
    case "ServiceListSectionRecord":
      return <ServiceList section={section} />;
    case "ButtonGroupSectionRecord":
      return <CmsButtons buttons={section.buttons} className="mt-0 px-gutter" />;
    case "FeaturedProjectsSectionRecord":
      return (
        <>
          <FeaturedProjects
            heading={section.heading}
            projects={section.projects}
            pageSize={section.pageSize ?? 3}
          />
          <CmsButtons buttons={section.buttons} />
        </>
      );
    case "ProjectGridSectionRecord":
      return <Grid showFilter={section.showFilter} />;
    case "ProjectSliderSectionRecord":
      return <Slider heading={section.heading} />;
    case "ContactFormSectionRecord":
      return (
        <div className="px-4 lg:px-14">
          <ContactForm submitLabel={section.submitLabel} />
        </div>
      );
    default:
      return null;
  }
}

/** Renders sections in the editor's order, with the dividers between them. */
export function Sections({
  sections,
  label,
  /** Whether something visible, such as a large heading, comes first. */
  hasIntro = false,
}: {
  sections: Section[];
  label: string;
  hasIntro?: boolean;
}) {
  return sections.map((section, index) => {
    const previous = sections[index - 1]?.__typename;
    const isHero = section.__typename === "HeroSectionRecord";
    // Consecutive two-column rows read as one section.
    const joined =
      section.__typename === "SplitBlockRecord" &&
      previous === "SplitBlockRecord";
    const needsBreak = !isHero && !joined && (index > 0 || hasIntro);

    return (
      <div key={section.id} className={cn(index === 0 && !hasIntro && "pt-12")}>
        {needsBreak && <SectionBreak />}
        {renderSection(section, label, isHero && index === 0 && hasIntro)}
      </div>
    );
  });
}
