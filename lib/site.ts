export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000").replace(/\/$/, "");

/** Absolute URL for OG images and JSON-LD (backend media URLs are site-relative in dev). */
export function absolute(url: string): string {
  return /^https?:\/\//.test(url) ? url : `${SITE_URL}${url.startsWith("/") ? "" : "/"}${url}`;
}

export function productHref(slug: string, colourSlug?: string | null): string {
  return `/shoes/${slug}${colourSlug ? `-${colourSlug}` : ""}`;
}

export const POLICY_LINKS = [
  { href: "/size-guide", label: "Size guide" },
  { href: "/exchange-returns", label: "Exchange & returns" },
  { href: "/track", label: "Track your order" },
  { href: "/privacy", label: "Privacy" },
  { href: "/terms", label: "Terms" },
];

export const SHOP_LINKS = [
  { href: "/shoes", label: "All shoes" },
  { href: "/shoes?new=1", label: "New arrivals" },
  { href: "/shoes?sale=1", label: "Sale" },
  { href: "/pre-order", label: "Pre-order" },
  { href: "/about", label: "About us" },
  { href: "/contact", label: "Contact" },
];
