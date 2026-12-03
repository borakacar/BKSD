"use client";

import Link from "next/link";
import { CmsImage } from "@/components/cms/cms-image";
import { useEffect, useState } from "react";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
  type CarouselApi,
} from "@/components/ui/carousel";
import { cn } from "@/lib/utils";

import type { ProjectCard } from "@/lib/content";

export function ProjectSlider({
  heading,
  projects: slides,
}: {
  heading: string;
  projects: ProjectCard[];
}) {
  const [api, setApi] = useState<CarouselApi>();
  const [index, setIndex] = useState(0);

  useEffect(() => {
    if (!api) return;
    const update = () => setIndex(api.selectedScrollSnap());
    api.on("select", update);
    return () => {
      api.off("select", update);
    };
  }, [api]);

  const active = slides[index];
  if (!active) return null;

  return (
    <section aria-label={heading} className="overflow-hidden">
      <h2 className="sr-only">{heading}</h2>
      <Carousel setApi={setApi} opts={{ loop: true, align: "center" }}>
        <CarouselContent className="-ml-3 py-10">
          {slides.map((slide, i) => (
            <CarouselItem
              key={slide.slug}
              className="basis-[92%] pl-3 sm:basis-3/4 lg:basis-1/3"
            >
              <Link
                href={`/projects/${slide.slug}`}
                aria-label={slide.title}
                className={cn(
                  "relative block aspect-5/6 overflow-hidden rounded-lg transition-opacity duration-700",
                  i % 2 === 0 ? "lg:-translate-y-5" : "lg:translate-y-5",
                  i !== index && "opacity-30",
                )}
              >
                <CmsImage
                  asset={slide.sliderImage}
                  aria-hidden
                  fill
                  sizes="(min-width: 62rem) 33vw, 92vw"
                  className="object-cover"
                />
              </Link>
            </CarouselItem>
          ))}
        </CarouselContent>

        <div className="mt-4 flex items-center justify-center gap-4 px-4">
          <CarouselPrevious className="static translate-y-0" />
          <p aria-live="polite" className="w-full max-w-md text-center">
            <Link
              href={`/projects/${active.slug}`}
              className="block text-subtitle text-muted-foreground hover:text-foreground"
            >
              {active.title}
            </Link>
            <span className="text-label text-muted-foreground">
              {active.year}
            </span>
          </p>
          <CarouselNext className="static translate-y-0" />
        </div>
      </Carousel>

      <div aria-hidden className="mx-auto mt-8 flex max-w-md gap-1 px-4">
        {slides.map((slide, i) => (
          <span
            key={slide.slug}
            className={cn("h-px flex-1", i === index ? "bg-brand" : "bg-input")}
          />
        ))}
      </div>
    </section>
  );
}
