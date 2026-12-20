// Runs before `next build`. The site is a static export built from the public API, so a build while the API is
// down would publish a shop with no shoes. Fail the build instead: Cloudflare Pages then keeps the last good site.
import path from "node:path";

import nextEnv from "@next/env";

nextEnv.loadEnvConfig(path.join(import.meta.dirname, "..", ".."), false, undefined, true);

const api = (process.env.API_BASE_URL ?? "http://localhost:8000").replace(/\/$/, "");
try {
  const res = await fetch(`${api}/api/health/`, { signal: AbortSignal.timeout(15_000) });
  if (!res.ok) throw new Error(`HTTP ${res.status}`);
} catch (e) {
  console.error(`\n✗ API_BASE_URL ${api} is not reachable (${e.message}). Not building an empty shop.\n`);
  process.exit(1);
}
if (!process.env.NEXT_PUBLIC_API_BASE) {
  console.warn(
    "! NEXT_PUBLIC_API_BASE is empty: browsers will call /api/public/ on the shop's own domain. " +
      "Fine behind a proxy that routes it (the local Docker stack); on Cloudflare Pages set https://api.<domain>.",
  );
}
console.log(`✓ API ${api} is up: building the static site.`);
