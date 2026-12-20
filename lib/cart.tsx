"use client";

/**
 * The bag lives in localStorage (no account needed). Prices and sizes in it are only a snapshot: the drawer and
 * the checkout re-check every line against the server (/api/public/cart/check/), and the order endpoint prices
 * everything again on the server anyway.
 */
import { createContext, useCallback, useContext, useMemo, useState, useSyncExternalStore } from "react";

import { publicFetch } from "./public-client";
import type { CartCheckLine } from "./types";

export const MAX_LINES = 10;
export const MAX_QTY = 5;
const KEY = "ps-bag-v1";

export type CartLine = {
  variantId: number;
  qty: number;
  slug: string;
  colourSlug: string;
  name: string;
  brand: string;
  colour: string;
  sizeSystem: string;
  sizeLabel: string;
  pricePaisa: number;
  image: { src: string; alt: string } | null;
  /** Set by a re-check: the size can't be ordered any more. */
  unavailable?: boolean;
};

const EMPTY: CartLine[] = [];
let cache: { raw: string | null; lines: CartLine[] } = { raw: null, lines: EMPTY };
const listeners = new Set<() => void>();

function read(): CartLine[] {
  const raw = typeof window === "undefined" ? null : window.localStorage.getItem(KEY);
  if (raw === cache.raw) return cache.lines;
  let lines: CartLine[] = EMPTY;
  try {
    const parsed = raw ? JSON.parse(raw) : [];
    if (Array.isArray(parsed)) {
      lines = parsed
        .filter((l) => l && Number.isInteger(l.variantId) && Number.isInteger(l.qty) && l.qty > 0)
        .slice(0, MAX_LINES);
    }
  } catch {
    /* corrupted storage: start empty */
  }
  cache = { raw, lines };
  return lines;
}

function write(lines: CartLine[]) {
  try {
    window.localStorage.setItem(KEY, JSON.stringify(lines));
  } catch {
    /* private mode / full: the bag still works for this page */
  }
  cache = { raw: JSON.stringify(lines), lines };
  listeners.forEach((l) => l());
}

function subscribe(cb: () => void) {
  listeners.add(cb);
  const onStorage = (e: StorageEvent) => {
    if (e.key === KEY) cb();
  }; // other tabs
  window.addEventListener("storage", onStorage);
  return () => {
    listeners.delete(cb);
    window.removeEventListener("storage", onStorage);
  };
}

type CartApi = {
  lines: CartLine[];
  count: number;
  subtotal: number;
  ready: boolean;
  open: boolean;
  setOpen: (open: boolean) => void;
  add: (line: Omit<CartLine, "qty">, qty?: number) => { ok: boolean; message?: string };
  setQty: (variantId: number, qty: number) => void;
  remove: (variantId: number) => void;
  /** Put a removed line back where it was (Undo). */
  restore: (line: CartLine, index: number) => void;
  clear: () => void;
  /** Re-price and re-check every line. Returns human-readable notes about what changed. */
  recheck: () => Promise<string[]>;
};

const Ctx = createContext<CartApi | null>(null);

export function CartProvider({ children }: { children: React.ReactNode }) {
  const lines = useSyncExternalStore(subscribe, read, () => EMPTY);
  const ready = useSyncExternalStore(
    subscribe,
    () => true,
    () => false,
  );
  const [open, setOpen] = useState(false);

  const add = useCallback<CartApi["add"]>((line, qty = 1) => {
    const current = read();
    const existing = current.find((l) => l.variantId === line.variantId);
    if (!existing && current.length >= MAX_LINES) {
      return { ok: false, message: `Your bag can hold ${MAX_LINES} different shoes. Call us for bigger orders.` };
    }
    if (existing && existing.qty >= MAX_QTY) {
      return { ok: false, message: `Up to ${MAX_QTY} pairs of one size per order.` };
    }
    const next = existing
      ? current.map((l) =>
          l.variantId === line.variantId
            ? { ...l, ...line, qty: Math.min(MAX_QTY, l.qty + qty), unavailable: false }
            : l,
        )
      : [...current, { ...line, qty: Math.min(MAX_QTY, qty) }];
    write(next);
    return { ok: true };
  }, []);

  const setQty = useCallback((variantId: number, qty: number) => {
    write(read().map((l) => (l.variantId === variantId ? { ...l, qty: Math.max(1, Math.min(MAX_QTY, qty)) } : l)));
  }, []);
  const remove = useCallback((variantId: number) => write(read().filter((l) => l.variantId !== variantId)), []);
  const restore = useCallback((line: CartLine, index: number) => {
    const current = read().filter((l) => l.variantId !== line.variantId);
    write([...current.slice(0, index), line, ...current.slice(index)]);
  }, []);
  const clear = useCallback(() => write([]), []);

  const recheck = useCallback(async () => {
    const current = read();
    if (!current.length) return [];
    const { lines: fresh } = await publicFetch<{ lines: CartCheckLine[] }>(
      `/api/public/cart/check/?ids=${current.map((l) => l.variantId).join(",")}`,
    );
    const byId = new Map(fresh.map((f) => [f.variant_id, f]));
    const notes: string[] = [];
    const next = current.map((l) => {
      const f = byId.get(l.variantId);
      const label = `${l.brand} ${l.name} (${l.colour}, ${l.sizeLabel})`;
      if (!f || !f.orderable || f.availability === "sold_out") {
        if (!l.unavailable) notes.push(`${label} just sold out.`);
        return { ...l, unavailable: true };
      }
      const price = f.price_paisa ?? l.pricePaisa;
      if (price !== l.pricePaisa) notes.push(`${label} is now ${(price / 100).toLocaleString("en-IN")} rupees.`);
      return {
        ...l,
        unavailable: false,
        pricePaisa: price,
        name: f.article_name ?? l.name,
        colour: f.colour_name ?? l.colour,
      };
    });
    write(next);
    return notes;
  }, []);

  const value = useMemo<CartApi>(() => {
    const live = lines.filter((l) => !l.unavailable);
    return {
      lines,
      ready,
      open,
      setOpen,
      add,
      setQty,
      remove,
      restore,
      clear,
      recheck,
      count: live.reduce((n, l) => n + l.qty, 0),
      subtotal: live.reduce((n, l) => n + l.qty * l.pricePaisa, 0),
    };
  }, [lines, ready, open, add, setQty, remove, restore, clear, recheck]);

  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}

export function useCart(): CartApi {
  const v = useContext(Ctx);
  if (!v) throw new Error("useCart must be used inside <CartProvider>");
  return v;
}
