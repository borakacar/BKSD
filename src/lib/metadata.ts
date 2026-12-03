import type { Metadata } from "next";
import type { Seo } from "@/lib/content";

/** SEO fields from DatoCMS win over the fallbacks. */
export function pageMetadata({
  seo,
  path,
  title,
  description,
  image,
}: {
  seo: Seo;
  path: string;
  title?: string;
  description?: string;
  image?: string;
}): Metadata {
  const finalTitle = seo?.title ?? title;
  const finalDescription = seo?.description ?? description;
  const finalImage = seo?.image?.url ?? image;

  return {
    ...(finalTitle && { title: finalTitle }),
    ...(finalDescription && { description: finalDescription }),
    alternates: { canonical: path },
    openGraph: {
      url: path,
      title: finalTitle,
      description: finalDescription,
      ...(finalImage && { images: [finalImage] }),
    },
  };
}
