"use client";

/**
 * next/image loader for backend photos. The backend stores every photo as `<stem>_400.webp`, `_800.webp` and
 * `_1600.webp`; we return the smallest rendition at least as wide as requested. Anything else (local /public
 * files, absolute URLs without a rendition suffix) is returned unchanged.
 */
const RENDITION = /^(.*)_(400|800|1600)\.webp$/;

export default function imageLoader({ src, width }: { src: string; width: number; quality?: number }): string {
  const m = RENDITION.exec(src);
  if (!m) return src;
  const w = width <= 400 ? 400 : width <= 800 ? 800 : 1600;
  return `${m[1]}_${w}.webp`;
}
