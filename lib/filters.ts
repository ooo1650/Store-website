/**
 * Listing filters live in the URL (shareable, indexable): /shoes?category=running&brand=nike,adidas&size=42
 * Prices in the URL are whole rupees (price_min / price_max); the API takes paisa.
 */
export const LIST_KEYS = ["brand", "category", "gender", "size", "colour"] as const;
export const FLAG_KEYS = ["new", "sale"] as const;
export const SORTS = [
  { value: "new", label: "Newest" },
  { value: "popular", label: "Most popular" },
  { value: "price_asc", label: "Price: low to high" },
  { value: "price_desc", label: "Price: high to low" },
] as const;

export type Filters = {
  brand: string[];
  category: string[];
  gender: string[];
  size: string[];
  colour: string[];
  new: boolean;
  sale: boolean;
  q: string;
  sort: string;
  priceMin: number | null;
  priceMax: number | null;
};

type Raw = Record<string, string | string[] | undefined>;

const one = (v: string | string[] | undefined) => (Array.isArray(v) ? v[0] : v) ?? "";
const list = (v: string | string[] | undefined) =>
  one(v)
    .split(",")
    .map((x) => x.trim())
    .filter((x) => /^[\w.\-]{1,40}$/.test(x))
    .slice(0, 20);
const rupees = (v: string | string[] | undefined) => {
  const n = Number.parseInt(one(v), 10);
  return Number.isFinite(n) && n >= 0 ? n : null;
};

export function parseFilters(sp: Raw): Filters {
  const sort = one(sp.sort);
  return {
    brand: list(sp.brand),
    category: list(sp.category),
    gender: list(sp.gender),
    size: list(sp.size),
    colour: list(sp.colour),
    new: one(sp.new) === "1",
    sale: one(sp.sale) === "1",
    q: one(sp.q).trim().slice(0, 80),
    sort: SORTS.some((s) => s.value === sort) ? sort : "new",
    priceMin: rupees(sp.price_min),
    priceMax: rupees(sp.price_max),
  };
}

/** URL query for the storefront page. */
export function toUrl(f: Filters): string {
  const p = new URLSearchParams();
  if (f.q) p.set("q", f.q);
  for (const k of LIST_KEYS) if (f[k].length) p.set(k, f[k].join(","));
  for (const k of FLAG_KEYS) if (f[k]) p.set(k, "1");
  if (f.priceMin !== null) p.set("price_min", String(f.priceMin));
  if (f.priceMax !== null) p.set("price_max", String(f.priceMax));
  if (f.sort !== "new") p.set("sort", f.sort);
  const s = p.toString().replace(/%2C/g, ",");
  return s ? `/shoes?${s}` : "/shoes";
}

/** Query for the public API (/api/public/articles/). */
export function toApi(f: Filters): URLSearchParams {
  const p = new URLSearchParams();
  if (f.q) p.set("q", f.q);
  for (const k of LIST_KEYS) if (f[k].length) p.set(k, f[k].join(","));
  for (const k of FLAG_KEYS) if (f[k]) p.set(k, "1");
  if (f.priceMin !== null) p.set("min_price", String(f.priceMin * 100));
  if (f.priceMax !== null) p.set("max_price", String(f.priceMax * 100));
  p.set("sort", f.sort);
  return p;
}

export function toggle(f: Filters, key: (typeof LIST_KEYS)[number], value: string): string {
  const has = f[key].includes(value);
  return toUrl({ ...f, [key]: has ? f[key].filter((v) => v !== value) : [...f[key], value] });
}

export function isFiltered(f: Filters): boolean {
  return LIST_KEYS.some((k) => f[k].length) || f.new || f.sale || !!f.q || f.priceMin !== null || f.priceMax !== null;
}
