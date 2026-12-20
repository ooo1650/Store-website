import { describe, expect, it } from "vitest";

import {
  alreadySeen,
  isLive,
  ktmDay,
  pickBar,
  pickPopup,
  popupAllowedOn,
  popupKey,
  type SeenStore,
} from "./promotions";
import type { BannerItem, PopupItem } from "./types";

const T = Date.parse("2026-10-01T04:15:00Z"); // 10:00 Kathmandu
const iso = (ms: number) => new Date(ms).toISOString();
const MIN = 60_000;

const pop = (o: Partial<PopupItem>): PopupItem => ({
  id: 1,
  kind: "offer",
  title: "x",
  text: "",
  pages: "all",
  delay_seconds: 0,
  frequency: "once",
  image: null,
  version: 1,
  href: null,
  button_text: "",
  starts_at: null,
  ends_at: null,
  ...o,
});
const bar = (o: Partial<BannerItem>): BannerItem => ({
  id: 1,
  kind: "bar",
  title: "x",
  text: "",
  tone: "ink",
  image: null,
  href: null,
  button_text: "",
  starts_at: null,
  ends_at: null,
  ...o,
});
const mem = (local: Record<string, string> = {}, session: Record<string, string> = {}): SeenStore => ({
  get: (k) => local[k] ?? null,
  session: (k) => session[k] ?? null,
});

describe("schedule", () => {
  it("is live from the start minute until (not including) the end", () => {
    const w = { starts_at: iso(T), ends_at: iso(T + 60 * MIN) };
    expect(isLive(w, T - 1)).toBe(false);
    expect(isLive(w, T)).toBe(true);
    expect(isLive(w, T + 60 * MIN - 1)).toBe(true);
    expect(isLive(w, T + 60 * MIN)).toBe(false);
  });
  it("offer bar: first live one (API order = priority)", () => {
    const later = bar({ id: 2, starts_at: iso(T + 5 * MIN) });
    const now = bar({ id: 3 });
    expect(pickBar([later, now], T)?.id).toBe(3);
    expect(pickBar([later, now], T + 5 * MIN)?.id).toBe(2);
    expect(pickBar([], T)).toBeNull();
  });
});

describe("pop-ups", () => {
  it("only ONE: the highest-priority live one", () => {
    const list = [pop({ id: 9, starts_at: iso(T + MIN) }), pop({ id: 5 }), pop({ id: 2 })];
    expect(pickPopup(list, "/", T, mem())?.id).toBe(5);
    expect(pickPopup(list, "/", T + MIN, mem())?.id).toBe(9);
  });
  it("never on checkout, order or tracking; 'home' means only /", () => {
    for (const p of ["/checkout", "/order", "/track"]) expect(popupAllowedOn(p, "all")).toBe(false);
    expect(popupAllowedOn("/shoes", "home")).toBe(false);
    expect(popupAllowedOn("/", "home")).toBe(true);
    expect(popupAllowedOn("/shoes/x", "all")).toBe(true);
    expect(pickPopup([pop({})], "/checkout", T, mem())).toBeNull();
  });
  it("closed pop-ups stay closed (once), come back next Kathmandu day (daily), next visit (every visit)", () => {
    const once = pop({ id: 1, frequency: "once" });
    const daily = pop({ id: 2, frequency: "daily" });
    const visit = pop({ id: 3, frequency: "every_visit" });
    const closedAt = String(Date.parse("2026-10-01T18:00:00Z")); // 23:45 Kathmandu
    const store = mem({ [popupKey(once)]: closedAt, [popupKey(daily)]: closedAt }, { [popupKey(visit)]: closedAt });
    expect(alreadySeen(once, store, T + 30 * 86_400_000)).toBe(true);
    expect(alreadySeen(daily, store, Date.parse("2026-10-01T18:10:00Z"))).toBe(true); // 23:55, same day
    expect(alreadySeen(daily, store, Date.parse("2026-10-01T18:20:00Z"))).toBe(false); // 00:05 next day in Kathmandu
    expect(alreadySeen(visit, store, T)).toBe(true);
    expect(alreadySeen(visit, mem(), T)).toBe(false);
    // the next candidate shows instead of the dismissed one
    expect(pickPopup([once, pop({ id: 7 })], "/", T, store)?.id).toBe(7);
  });
  it("editing a pop-up (new version) shows it again", () => {
    const p = pop({ id: 1, version: 2 });
    expect(alreadySeen(p, mem({ [popupKey({ id: 1, version: 1 })]: String(T) }), T)).toBe(false);
  });
  it("Kathmandu day boundary is 18:15 UTC", () => {
    expect(ktmDay(Date.parse("2026-10-01T18:14:00Z"))).toBe("2026-10-01");
    expect(ktmDay(Date.parse("2026-10-01T18:15:00Z"))).toBe("2026-10-02");
  });
});
