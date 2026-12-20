import Image from "next/image";

import type { Img } from "@/lib/types";

/** A backend photo inside a fixed-ratio box (the parent sets aspect-ratio and position: relative). */
export function ShoeImage({
  img,
  alt,
  sizes,
  priority,
  className,
}: {
  img: Pick<Img, "w400" | "w800" | "w1600" | "alt"> | null;
  alt: string;
  sizes: string;
  priority?: boolean;
  className?: string;
}) {
  if (!img) return null;
  const src = img.w800 || img.w400 || img.w1600;
  if (!src) return null;
  return (
    <Image
      src={src}
      alt={img.alt || alt}
      fill
      sizes={sizes}
      priority={priority}
      className={className}
      fetchPriority={priority ? "high" : undefined}
    />
  );
}
