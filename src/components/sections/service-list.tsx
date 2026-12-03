import { CmsButtons } from "@/components/cms/cms-buttons";
import { CmsImage } from "@/components/cms/cms-image";
import type { Section } from "@/lib/content";

export function ServiceList({
  section,
}: {
  section: Extract<Section, { __typename: "ServiceListSectionRecord" }>;
}) {
  const { id, heading, image, services, buttons } = section;

  return (
    <section
      aria-labelledby={`services-${id}`}
      className="grid items-center gap-8 px-4 lg:grid-cols-2 lg:gap-20 lg:px-10"
    >
      <h2 id={`services-${id}`} className="sr-only">
        {heading}
      </h2>
      {image && (
        <div className="relative aspect-9/8 overflow-hidden rounded-lg">
          <CmsImage
            asset={image}
            fill
            sizes="(min-width: 62rem) 50vw, 100vw"
            className="object-cover"
          />
        </div>
      )}
      <div>
        <ol className="border-t">
          {services.map((service, index) => (
            <li key={service.id} className="flex gap-8 border-b py-8">
              <span aria-hidden className="text-label text-muted-foreground">
                {String(index + 1).padStart(2, "0")}
              </span>
              <span className="pt-6">{service.title}</span>
            </li>
          ))}
        </ol>
        <CmsButtons buttons={buttons} className="justify-start" />
      </div>
    </section>
  );
}
