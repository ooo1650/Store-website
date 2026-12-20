/**
 * Browser-side calls to the PUBLIC API (placing orders, tracking, payment screenshots, cart re-check, load more).
 * Same rule as the server: only /api/public/. NEXT_PUBLIC_API_BASE is empty in development (Next rewrites to
 * Django); in production the reverse proxy routes /api/public/ straight to Django.
 */
const BASE = (process.env.NEXT_PUBLIC_API_BASE ?? "").replace(/\/$/, "");
/** Frontend-only demo (e.g. Vercel): answers come from a saved snapshot, orders stay in this browser. */
export const DEMO = process.env.NEXT_PUBLIC_DEMO === "1";

export class PublicApiError extends Error {
  constructor(
    public status: number,
    public body: Record<string, unknown>,
  ) {
    super(typeof body.detail === "string" ? body.detail : `Request failed (${status})`);
  }
}

export async function publicFetch<T>(path: string, init?: RequestInit): Promise<T> {
  if (!path.startsWith("/api/public/")) throw new Error(`storefront may only call the public API, got ${path}`);
  if (DEMO) {
    const { demoFetch } = await import("./demo/browser"); // only in demo builds (DEMO is inlined at build time)
    const { status, body } = await demoFetch(path, init);
    if (status >= 400) throw new PublicApiError(status, body as Record<string, unknown>);
    return body as T;
  }
  let res: Response;
  try {
    res = await fetch(`${BASE}${path}`, { ...init, credentials: "omit" });
  } catch {
    throw new PublicApiError(0, { detail: "No connection. Check your internet and try again." });
  }
  const body = await res.json().catch(() => ({}));
  if (!res.ok) {
    if (res.status === 429) body.detail = "Too many tries from this connection. Wait a little, or call the shop.";
    throw new PublicApiError(res.status, body);
  }
  return body as T;
}
