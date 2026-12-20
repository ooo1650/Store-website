/** Pure rules for pop-ups and the offer bar (unit-tested in storefront.test.ts). Times are ISO strings from the API. */
import type { BannerItem, PopupItem } from "./types";

type Win = { starts_at: string | null; ends_at: string | null };

export function isLive(w: Win, now: number): boolean {
  return (!w.starts_at || Date.parse(w.starts_at) <= now) && (!w.ends_at || now < Date.parse(w.ends_at));
}

/** The offer bar: the first live one (the API sends them highest priority first). */
export const pickBar = (bars: BannerItem[], now: number) => bars.find((b) => isLive(b, now)) ?? null;

/** Pop-ups never show on checkout, the order page or tracking: nothing may get between a customer and paying. */
export function popupAllowedOn(path: string, pages: PopupItem["pages"]): boolean {
  if (/^\/(checkout|order|track)(\/|$)/.test(path)) return false;
  return pages === "all" || path === "/";
}

/** Kathmandu calendar day, for "once a day". */
export function ktmDay(ms: number): string {
  return new Date(ms + (5 * 60 + 45) * 60_000).toISOString().slice(0, 10);
}

export type SeenStore = { get(key: string): string | null; session(key: string): string | null };
export const popupKey = (p: Pick<PopupItem, "id" | "version">) => `ps-popup-${p.id}-${p.version}`;

/** Has this visitor already had this pop-up (closed it, or clicked it) as often as the admin allows? */
export function alreadySeen(p: PopupItem, store: SeenStore, now: number): boolean {
  const key = popupKey(p);
  if (p.frequency === "every_visit") return store.session(key) !== null;
  const at = store.get(key);
  if (at === null) return false;
  if (p.frequency === "once") return true;
  return ktmDay(Number(at)) === ktmDay(now);
}

/** Only ever ONE pop-up: the highest-priority live one for this page the visitor hasn't dismissed. */
export function pickPopup(popups: PopupItem[], path: string, now: number, store: SeenStore): PopupItem | null {
  return popups.find((p) => isLive(p, now) && popupAllowedOn(path, p.pages) && !alreadySeen(p, store, now)) ?? null;
}
