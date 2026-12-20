/**
 * BUILD-TIME client for the PUBLIC API only (/api/public/...). The storefront must never call /api/admin/.
 *
 * The production site is a static export: these calls run once, during `next build`, and their answers are baked
 * into the HTML. The backend starts a new build when products, settings or promotions change
 * (backend/apps/core/sitebuild.py). Anything that must be live is fetched in the browser instead (lib/public-client.ts).
 */
import "server-only";

import fs from "node:fs";
import path from "node:path";

import { route, type Snapshot } from "./demo/router";

import type {
  ArticleCard,
  ArticleDetail,
  Category,
  CheckoutOptions,
  Home,
  Page,
  Ref,
  ShopSettings,
  Promotions,
} from "./types";

const BASE = (process.env.API_BASE_URL ?? "http://localhost:8000").replace(/\/$/, "");

export class ApiError extends Error {
  constructor(
    public status: number,
    path: string,
  ) {
    super(`API ${status} for ${path}`);
  }
}

export async function publicGet<T>(path: string): Promise<T> {
  if (!path.startsWith("/api/public/") && path !== "/api/health/") {
    throw new Error(`storefront may only call the public API, got ${path}`);
  }
  if (process.env.NEXT_PUBLIC_DEMO === "1") {
    const { status, body } = route(demoSnapshot(), "GET", path);
    if (status >= 400) throw new ApiError(status, path);
    return body as T;
  }
  const res = await fetch(`${BASE}${path}`);
  if (!res.ok) throw new ApiError(res.status, path);
  return res.json() as Promise<T>;
}

/** Demo builds read public/demo/snapshot.json (scripts/demo-snapshot.mjs) instead of the API. */
let snap: Snapshot | null = null;
function demoSnapshot(): Snapshot {
  snap ??= JSON.parse(fs.readFileSync(path.join(process.cwd(), "public", "demo", "snapshot.json"), "utf8"));
  return snap!;
}

/** Wraps a call so a page can render an error panel instead of failing the whole request. */
export async function attempt<T>(p: Promise<T>): Promise<{ data: T; error: null } | { data: null; error: Error }> {
  try {
    return { data: await p, error: null };
  } catch (e) {
    return { data: null, error: e as Error };
  }
}

const DEFAULT_SETTINGS: ShopSettings = {
  shop_name: "Premium Shoe",
  shop_phone: "",
  shop_email: "",
  shop_address: "",
  shop_hours: "",
  shop_map_url: "",
  accent_color: "#FF5A1F",
  social_instagram: "",
  social_facebook: "",
  social_tiktok: "",
  confirm_call_hours: 4,
  reservation_hold_hours: 48,
  delivery_charge_inside_valley_paisa: 10000,
  delivery_charge_outside_valley_paisa: 25000,
};

/** Settings never break a page: defaults if the call fails (the build script checks the API is up first). */
export async function getSettings(): Promise<ShopSettings> {
  try {
    return { ...DEFAULT_SETTINGS, ...(await publicGet<ShopSettings>("/api/public/settings/")) };
  } catch {
    return DEFAULT_SETTINGS;
  }
}

export const getHome = () => publicGet<Home>("/api/public/home/");

const NO_PROMOTIONS: Promotions = { slides: [], banners: [], bars: [], popups: [], now: "" };
/** Promotions never break a page either: no bar / pop-up / slides if the API is down. */
export async function getPromotions(): Promise<Promotions> {
  try {
    return await publicGet<Promotions>("/api/public/promotions/");
  } catch {
    return NO_PROMOTIONS;
  }
}
export const getCategories = () => publicGet<Category[]>("/api/public/categories/");
export const getBrands = () => publicGet<(Ref & { article_count: number })[]>("/api/public/brands/");
export const getCheckoutOptions = () => publicGet<CheckoutOptions>("/api/public/checkout/options/");
export const getSitemap = () =>
  publicGet<{
    articles: { slug: string; updated_at: string; colours: string[] }[];
    categories: { slug: string }[];
    brands: { slug: string }[];
  }>("/api/public/sitemap/");

export function getArticles(query: URLSearchParams | string) {
  const qs = typeof query === "string" ? query : query.toString();
  return publicGet<Page<ArticleCard>>(`/api/public/articles/${qs ? `?${qs}` : ""}`);
}

/** null when the shoe doesn't exist (or isn't on the website). */
export async function getArticle(slug: string): Promise<ArticleDetail | null> {
  try {
    return await publicGet<ArticleDetail>(`/api/public/articles/${encodeURIComponent(slug)}/`);
  } catch (e) {
    if (e instanceof ApiError && e.status === 404) return null;
    throw e;
  }
}
