import Image, { type ImageProps } from "next/image";
import type { Asset } from "@/lib/content";

type Props = Omit<ImageProps, "src" | "alt" | "width" | "height"> & {
  asset: Asset;
  /** Used when the editor left the asset's alt text empty. */
  alt?: string;
};

/** A DatoCMS asset. With `fill`, it covers its parent. */
export function CmsImage({ asset, alt = "", fill, ...props }: Props) {
  return (
    <Image
      quality={90}
      {...props}
      src={asset.url}
      alt={asset.alt ?? alt}
      unoptimized={asset.mimeType === "image/svg+xml"}
      {...(fill
        ? { fill: true }
        : { width: asset.width ?? 1600, height: asset.height ?? 1000 })}
    />
  );
}
