import fs from "node:fs";
import os from "node:os";
import path from "node:path";

import { loadEnvConfig } from "@next/env";
import type { NextConfig } from "next";
import { PHASE_DEVELOPMENT_SERVER } from "next/constants";

// One .env for the whole repo (see .env.example): load it before reading any variable. forceReload is needed:
// Next has already loaded (and cached) storefront/.env*, so a plain call would be ignored. Real env vars still win.
loadEnvConfig(path.join(__dirname, ".."), process.env.NODE_ENV !== "production", undefined, true);

// In the monorepo, packages/brand sits next to this folder; a standalone copy carries it in vendor/brand.
const MONOREPO = fs.existsSync(path.join(__dirname, "..", "packages", "brand"));

// Vercel demo builds: the site's own address (links, share images) is the project's production URL unless set.
if (!process.env.NEXT_PUBLIC_SITE_URL && process.env.VERCEL_PROJECT_PRODUCTION_URL) {
  process.env.NEXT_PUBLIC_SITE_URL = `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`;
}

const API = (process.env.API_BASE_URL ?? "http://localhost:8000").replace(/\/$/, "");

// Dev: let phones on the same Wi-Fi load the dev server via this machine's LAN address (http://<laptop-ip>:3000).
const lanHosts = Object.values(os.networkInterfaces())
  .flat()
  .filter((n) => n && n.family === "IPv4" && !n.internal)
  .map((n) => n!.address);

// Production is a STATIC EXPORT (storefront/out) served by Cloudflare Pages: no Node server. Pages are built from
// the public API at build time; live data (stock, prices on the product page, the shoe list, checkout, tracking)
// is fetched by the browser from NEXT_PUBLIC_API_BASE. Redirects and headers for Pages are in public/_redirects
// and public/_headers. Development keeps a normal dev server with a proxy to Django (rewrites below).
const base: NextConfig = {
  // Monorepo: let the bundler see packages/brand. Standalone export (scripts/export-standalone.mjs): this folder.
  turbopack: { root: MONOREPO ? path.join(__dirname, "..") : __dirname },
  transpilePackages: ["@premium-shoe/brand"],
  poweredByHeader: false,
  images: {
    // Product photos are pre-sized WebP renditions (400/800/1600) made by the backend. The loader picks the
    // closest rendition for each srcset width instead of re-optimising (lib/image-loader.ts).
    loader: "custom",
    loaderFile: "./lib/image-loader.ts",
    deviceSizes: [400, 800, 1600],
    imageSizes: [200],
  },
};

const dev: NextConfig = {
  allowedDevOrigins: lanHosts,
  // Django URLs end in "/": never redirect /api/public/orders/ to /api/public/orders (it would break POSTs).
  skipTrailingSlashRedirect: true,
  async rewrites() {
    // The browser talks to one origin in development. In production it calls the API domain directly
    // (NEXT_PUBLIC_API_BASE), so rate limits see the customer's own IP.
    return [
      // Keep Django's trailing slash (":path*" alone would drop it and Django would answer with a redirect).
      { source: "/api/public/:path*/", destination: `${API}/api/public/:path*/` },
      { source: "/api/public/:path*", destination: `${API}/api/public/:path*` },
      { source: "/media/:path*", destination: `${API}/media/:path*` },
    ];
  },
  async redirects() {
    return [
      { source: "/search", destination: "/shoes", permanent: true },
      { source: "/shop", destination: "/shoes", permanent: true },
    ];
  },
  async headers() {
    return [
      {
        source: "/:path*",
        headers: [
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          { key: "X-Frame-Options", value: "SAMEORIGIN" },
        ],
      },
    ];
  },
};

export default function config(phase: string): NextConfig {
  return phase === PHASE_DEVELOPMENT_SERVER ? { ...base, ...dev } : { ...base, output: "export" };
}
