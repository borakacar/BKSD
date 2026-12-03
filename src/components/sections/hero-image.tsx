"use client";

import Image from "next/image";
import { useState } from "react";
import { cn } from "@/lib/utils";

type HeroImageProps = {
  src: string;
  hoverSrc: string;
  alt: string;
  width: number;
  height: number;
};

/** Click or tap shows the colour version, as on the original site. */
export function HeroImage({
  src,
  hoverSrc,
  alt,
  width,
  height,
}: HeroImageProps) {
  const [colour, setColour] = useState(false);
  const sizes = "(min-width: 40rem) 33vw, 100vw";

  return (
    <button
      type="button"
      aria-pressed={colour}
      aria-label={`${alt}: show colour version`}
      onClick={() => setColour((value) => !value)}
      onPointerLeave={(event) => {
        if (event.pointerType === "mouse") setColour(false);
      }}
      className="relative block w-full cursor-pointer overflow-hidden rounded-lg"
    >
      <Image
        src={src}
        alt={alt}
        width={width}
        height={height}
        sizes={sizes}
        quality={90}
        loading="eager"
        className="h-auto w-full"
      />
      <Image
        src={hoverSrc}
        alt=""
        fill
        sizes={sizes}
        quality={90}
        className={cn(
          "object-cover transition-opacity duration-1000",
          colour ? "opacity-100" : "opacity-0",
        )}
      />
    </button>
  );
}
