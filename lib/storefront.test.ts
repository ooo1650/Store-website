import { describe, expect, it } from "vitest";

import { accentVars, contrast } from "./color";
import { parseFilters, toApi, toggle, toUrl } from "./filters";
import { discountPct, normalisePhone, rs, rupeesString } from "./format";
import imageLoader from "./image-loader";
import { DISTRICTS, VALLEY_DISTRICTS } from "./nepal";

describe("money (integer paisa, formatted only for display)", () => {
  it("formats rupees with Nepali/Indian grouping", () => {
    expect(rs(1_250_000)).toBe("Rs 12,500");
    expect(rs(185_000_00)).toBe("Rs 1,85,000");
    expect(rs(12_345)).toBe("Rs 123.45");
    expect(rupeesString(1_850_000)).toBe("18500.00");
  });
  it("only shows a discount when the old price is higher", () => {
    expect(discountPct(750_000, 1_000_000)).toBe(25);
    expect(discountPct(1_000_000, null)).toBeNull();
    expect(discountPct(1_000_000, 900_000)).toBeNull();
  });
});

describe("Nepali mobile numbers", () => {
  it.each([
    ["9841000000", "9841000000"],
    ["+977 970-000-0000", "9700000000"],
    ["9779812345678", "9812345678"],
    ["9612345678", null],
    ["984100000", null],
    ["98410000000", null],
    ["abc", null],
  ])("%s → %s", (input, out) => {
    expect(normalisePhone(input)).toBe(out);
  });
});

describe("listing filters in the URL", () => {
  const f = parseFilters({
    category: "running",
    brand: "nike,adidas",
    size: "42",
    price_min: "5000",
    sort: "price_asc",
    junk: "x",
  });
  it("round-trips to a clean, shareable URL", () => {
    expect(toUrl(f)).toBe("/shoes?brand=nike,adidas&category=running&size=42&price_min=5000&sort=price_asc");
  });
  it("sends paisa to the API", () => {
    expect(toApi(f).get("min_price")).toBe("500000");
    expect(toApi(f).get("sort")).toBe("price_asc");
  });
  it("toggles a value on and off", () => {
    expect(toggle(f, "brand", "nike")).toBe(
      "/shoes?brand=adidas&category=running&size=42&price_min=5000&sort=price_asc",
    );
    expect(toggle(f, "size", "43")).toContain("size=42,43");
  });
  it("drops unsafe or unknown values", () => {
    const g = parseFilters({ brand: "<script>,ok", sort: "evil", price_max: "-4" });
    expect(g.brand).toEqual(["ok"]);
    expect(g.sort).toBe("new");
    expect(g.priceMax).toBeNull();
  });
});

describe("accent colour stays AA", () => {
  it.each(["#FF5A1F", "#1F9D55", "#FFD400", "#0E0E10", "#6B5BD2"])("%s", (hex) => {
    const v = accentVars(hex);
    expect(contrast(v["--ps-accent"], v["--ps-accent-ink"])).toBeGreaterThanOrEqual(4.5);
    expect(contrast(v["--sf-accent-text"], "#F6F5F2")).toBeGreaterThanOrEqual(4.5);
    expect(contrast(v["--sf-accent-text"], "#FFFFFF")).toBeGreaterThanOrEqual(4.5);
  });
  it("rejects anything that isn't #RRGGBB", () => {
    expect(accentVars("red; background:url(x)")["--ps-accent"]).toBe("#FF5A1F");
  });
});

describe("image loader picks the backend rendition", () => {
  it("chooses the smallest rendition at least as wide as asked", () => {
    expect(imageLoader({ src: "/media/a/x_800.webp", width: 200 })).toBe("/media/a/x_400.webp");
    expect(imageLoader({ src: "/media/a/x_800.webp", width: 640 })).toBe("/media/a/x_800.webp");
    expect(imageLoader({ src: "https://cdn.test/a/x_400.webp", width: 1200 })).toBe("https://cdn.test/a/x_1600.webp");
  });
  it("leaves other images alone", () => {
    expect(imageLoader({ src: "/icon.svg", width: 400 })).toBe("/icon.svg");
  });
});

describe("Nepal address data", () => {
  it("has 7 provinces and 77 districts, each once", () => {
    const all = Object.values(DISTRICTS).flat();
    expect(Object.keys(DISTRICTS)).toHaveLength(7);
    expect(all).toHaveLength(77);
    expect(new Set(all).size).toBe(77);
    for (const d of VALLEY_DISTRICTS) expect(DISTRICTS.bagmati).toContain(d);
  });
});
