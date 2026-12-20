/**
 * DEMO MODE, browser side: loads the snapshot once (a static file) and keeps simulated orders in localStorage.
 * Loaded only by lib/public-client.ts when NEXT_PUBLIC_DEMO=1, so normal builds never include it.
 */
import type { PublicOrder } from "../types";
import { type OrderStore, route, type Snapshot } from "./router";

let snapshot: Promise<Snapshot> | null = null;

function loadSnapshot(): Promise<Snapshot> {
  snapshot ??= fetch("/demo/snapshot.json").then((r) => {
    if (!r.ok) throw new Error(`demo snapshot: HTTP ${r.status}`);
    return r.json() as Promise<Snapshot>;
  });
  return snapshot;
}

const KEY = "ps-demo-orders-v1";

const store: OrderStore = {
  all() {
    try {
      return JSON.parse(window.localStorage.getItem(KEY) ?? "[]") as { order: PublicOrder; phone: string }[];
    } catch {
      return [];
    }
  },
  save(order, phone) {
    const rest = store.all().filter((x) => x.order.number !== order.number);
    try {
      window.localStorage.setItem(KEY, JSON.stringify([...rest, { order, phone }]));
    } catch {
      /* storage blocked: the order still shows on this page */
    }
  },
};

/** Same contract as fetch() → JSON for publicFetch: { status, body }. */
export async function demoFetch(path: string, init?: RequestInit): Promise<{ status: number; body: unknown }> {
  const snap = await loadSnapshot();
  let body: unknown = init?.body;
  if (typeof body === "string") {
    try {
      body = JSON.parse(body);
    } catch {
      body = undefined;
    }
  }
  await new Promise((r) => setTimeout(r, 150)); // feel like a network call: loading states show briefly
  return route(snap, init?.method ?? "GET", path, body, store);
}
