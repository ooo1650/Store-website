// Saves a snapshot of the public API (and every photo it points to) into public/demo/, for the frontend-only demo
// build (NEXT_PUBLIC_DEMO=1, e.g. on Vercel). Run it against a running API with the data you want to show:
//
//   make dev   (or make docker-dev) + make seed
//   npm run demo:snapshot -w storefront            # API_BASE_URL defaults to http://localhost:8000
//
// Commit public/demo/ afterwards: the demo build reads only these files and never calls an API.
import fs from "node:fs/promises";
import path from "node:path";

import nextEnv from "@next/env";

nextEnv.loadEnvConfig(path.join(import.meta.dirname, "..", ".."), false, undefined, true);

const API = (process.env.API_BASE_URL ?? "http://localhost:8000").replace(/\/$/, "");
const OUT = path.join(import.meta.dirname, "..", "public", "demo");
const MEDIA_PREFIX = "/demo/media/";

async function get(p) {
  const res = await fetch(`${API}${p}`, { signal: AbortSignal.timeout(30_000) });
  if (!res.ok) throw new Error(`GET ${p}: HTTP ${res.status}`);
  return res.json();
}

async function allCards(sort) {
  const out = [];
  for (let page = 1; ; page++) {
    const r = await get(`/api/public/articles/?status=all&sort=${sort}&page_size=48&page=${page}`);
    out.push(...r.results);
    if (!r.has_more) return out;
  }
}

console.log(`Reading ${API} …`);
const [settings, home, promotions, categories, brands, checkout, sitemap, facets] = await Promise.all([
  get("/api/public/settings/"),
  get("/api/public/home/"),
  get("/api/public/promotions/"),
  get("/api/public/categories/"),
  get("/api/public/brands/"),
  get("/api/public/checkout/options/"),
  get("/api/public/sitemap/"),
  get("/api/public/articles/facets/?status=all"),
]);
const cards = await allCards("new");
const popular = (await allCards("popular")).map((a) => a.slug);

// Every shoe page, and every /shoes/<slug>-<colour> page the site pre-builds.
const paths = new Set(cards.map((c) => c.slug));
for (const a of sitemap.articles) {
  paths.add(a.slug);
  for (const c of a.colours) paths.add(`${a.slug}-${c}`);
}
const details = {};
for (const p of paths) details[p] = await get(`/api/public/articles/${encodeURIComponent(p)}/`);

const snapshot = {
  version: 1,
  created_at: new Date().toISOString(),
  settings,
  home,
  promotions,
  categories,
  brands,
  checkout,
  sitemap,
  cards,
  popular,
  details,
  colours: facets.colours,
  genders: facets.genders,
};

// Photos: download every /media/ file the data points to (all three widths, the image loader picks one) and point
// the data at the local copies.
const media = new Set();
const RENDITION = /_(400|800|1600)\.webp$/;
const rewrite = (v) => {
  if (typeof v === "string") {
    const m = /^(?:https?:\/\/[^/]+)?\/media\/(.+)$/.exec(v);
    if (!m) return v;
    media.add(m[1]);
    if (RENDITION.test(m[1])) for (const w of [400, 800, 1600]) media.add(m[1].replace(RENDITION, `_${w}.webp`));
    return MEDIA_PREFIX + m[1];
  }
  if (Array.isArray(v)) return v.map(rewrite);
  if (v && typeof v === "object") return Object.fromEntries(Object.entries(v).map(([k, x]) => [k, rewrite(x)]));
  return v;
};
const data = rewrite(snapshot);

await fs.rm(OUT, { recursive: true, force: true });
await fs.mkdir(OUT, { recursive: true });
let bytes = 0;
for (const rel of media) {
  const res = await fetch(`${API}/media/${rel}`);
  if (!res.ok) {
    if (!RENDITION.test(rel)) console.warn(`! missing ${rel} (HTTP ${res.status})`);
    continue; // a sibling width that doesn't exist (small originals): the loader falls back
  }
  const buf = Buffer.from(await res.arrayBuffer());
  bytes += buf.length;
  const file = path.join(OUT, "media", rel);
  await fs.mkdir(path.dirname(file), { recursive: true });
  await fs.writeFile(file, buf);
}
await fs.writeFile(path.join(OUT, "snapshot.json"), JSON.stringify(data));
console.log(
  `✓ ${cards.length} shoes, ${Object.keys(details).length} pages, ${media.size} photos ` +
    `(${(bytes / 1e6).toFixed(1)} MB) → public/demo/. Commit it, then build with NEXT_PUBLIC_DEMO=1.`,
);
