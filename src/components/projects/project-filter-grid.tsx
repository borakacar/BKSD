"use client";

import Link from "next/link";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useState } from "react";
import { flushSync } from "react-dom";
import { DotCheckbox } from "@/components/ui/dot-checkbox";
import { Label } from "@/components/ui/label";
import { CmsImage } from "@/components/cms/cms-image";
import type { ProjectCard } from "@/lib/content";

const sizes = "(min-width: 62rem) 33vw, (min-width: 40rem) 50vw, 100vw";

export function ProjectFilterGrid({
  projects,
  materials,
}: {
  projects: ProjectCard[];
  /** Filter options. Empty hides the filter. */
  materials: string[];
}) {
  const [selected, setSelected] = useState<string[]>([]);

  const matches = (card: ProjectCard) =>
    selected.length === 0 ||
    card.materials.some(({ name }) => selected.includes(name));
  const count = projects.filter(matches).length;

  // Cards fade and glide to their new places where the browser supports view
  // transitions; elsewhere, or with reduced motion, they change at once.
  const select = (next: string[]) => {
    const apply = () => {
      flushSync(() => setSelected(next));
      // The page height changed, so scroll-linked animations must re-measure.
      ScrollTrigger.refresh();
    };
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (still || !document.startViewTransition) apply();
    else document.startViewTransition(apply);
  };

  const options = [
    {
      label: "Show All",
      checked: selected.length === 0,
      toggle: () => select([]),
    },
    ...materials.map((material) => ({
      label: material,
      checked: selected.includes(material),
      toggle: () =>
        select(
          selected.includes(material)
            ? selected.filter((item) => item !== material)
            : [...selected, material],
        ),
    })),
  ];

  return (
    <section className="px-gutter">
      <fieldset hidden={materials.length === 0}>
        <legend className="sr-only">Filter projects by material</legend>
        <div className="flex flex-wrap justify-center gap-x-12 gap-y-4">
          {options.map((option) => (
            <Label
              key={option.label}
              className="cursor-pointer py-2 text-label text-muted-foreground hover:text-brand has-data-[state=checked]:text-brand"
            >
              <DotCheckbox
                checked={option.checked}
                onCheckedChange={option.toggle}
              />
              {option.label}
            </Label>
          ))}
        </div>
      </fieldset>
      <p role="status" className="sr-only">
        {count} projects shown
      </p>

      <ul className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3 lg:gap-10">
        {projects.map((card, index) => (
          <li
            key={card.slug}
            hidden={!matches(card)}
            style={{ viewTransitionName: `project-${card.slug}` }}
          >
            <Link
              href={`/projects/${card.slug}`}
              className="group relative block aspect-5/4 overflow-hidden rounded-lg"
            >
              <CmsImage
                aria-hidden
                asset={card.thumbnail}
                fill
                sizes={sizes}
                loading={index < 3 ? "eager" : "lazy"}
                className="object-cover"
              />
              <CmsImage
                aria-hidden
                asset={card.thumbnailColour}
                fill
                sizes={sizes}
                className="object-cover opacity-0 transition-opacity duration-500 group-hover:opacity-100 group-focus-visible:opacity-100"
              />
              {/* Always visible on touch screens, on hover or focus otherwise. */}
              <div className="absolute inset-0 flex flex-col justify-end bg-linear-to-t from-black/80 to-transparent p-5 transition-opacity duration-500 pointer-fine:opacity-0 pointer-fine:group-hover:opacity-100 pointer-fine:group-focus-visible:opacity-100">
                <h2 className="text-subtitle">{card.title}</h2>
                <p className="text-label text-muted-foreground">
                  {card.structuralSystem}
                </p>
              </div>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
