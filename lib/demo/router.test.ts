import { describe, expect, it } from "vitest";

import type { ArticleCard, ArticleDetail, PublicOrder } from "../types";
import { normalisePhone, type OrderStore, route, type Snapshot } from "./router";

function card(slug: string, over: Partial<ArticleCard> = {}): ArticleCard {
  return {
    slug,
    name: slug.replace(/-/g, " "),
    brand: { name: "Brand A", slug: "brand-a" },
    category: { name: "Running", slug: "running" },
    gender: "men",
    status: "live",
    is_new_arrival: false,
    is_featured: false,
    release_date: null,
    price_paisa: 10_000_00,
    compare_at_paisa: null,
    image: null,
    colourways: [],
    colourway_count: 1,
    availability: "in_stock",
    ...over,
  };
}

function detail(c: ArticleCard, sizes: [number, string, "in_stock" | "low" | "sold_out"][], family = "black") {
  return {
    ...c,
    description: "",
    tags: ["road"],
    orderable: c.status === "live",
    updated_at: "",
    related: [],
    selected_colourway: null,
    colourways: [
      {
        id: 1,
        slug: "black",
        name: "Black/White",
        swatch_hexes: ["#000"],
        colour_family: family,
        price_paisa: c.price_paisa,
        compare_at_paisa: c.compare_at_paisa,
        images: [],
        sizes: sizes.map(([variant_id, size_label, availability]) => ({
          variant_id,
          size_system: "EU",
          size_label,
          availability,
        })),
        availability: "in_stock",
      },
    ],
  } as ArticleDetail;
}

const a = card("fast-runner", { price_paisa: 12_000_00 });
const b = card("court-king", {
  brand: { name: "Brand B", slug: "brand-b" },
  category: { name: "Basketball", slug: "basketball" },
  gender: "unisex",
  price_paisa: 8_000_00,
  compare_at_paisa: 9_000_00,
});
const c = card("next-big-thing", { status: "coming_soon" });

const snap = {
  version: 1,
  created_at: "",
  cards: [a, b, c],
  popular: ["court-king", "fast-runner"],
  details: {
    "fast-runner": detail(a, [
      [11, "42", "in_stock"],
      [12, "43", "sold_out"],
    ]),
    "court-king": detail(b, [[21, "41", "low"]], "white"),
    "next-big-thing": detail(c, [[31, "42", "sold_out"]]),
  },
  colours: [
    { value: "black", label: "Black", hex: "#000" },
    { value: "white", label: "White", hex: "#fff" },
  ],
  genders: [{ value: "men", label: "Men" }],
  checkout: {
    zones: [
      { value: "inside_valley", label: "Inside Kathmandu Valley", charge_paisa: 100_00 },
      { value: "outside_valley", label: "Outside Valley", charge_paisa: 250_00 },
    ],
    payment_methods: [
      { value: "cod", label: "Cash on delivery", needs_proof: false, online: false, pay_to: {} },
      { value: "esewa", label: "eSewa", needs_proof: false, online: true, pay_to: {} },
    ],
    provinces: [],
    max_lines: 10,
    max_qty_per_line: 3,
    hold_hours: 48,
    shop_phone: "",
    free_delivery_over_paisa: 0,
  },
} as unknown as Snapshot;

const slugs = (url: string) => (route(snap, "GET", url).body as { results: ArticleCard[] }).results.map((x) => x.slug);

function memoryStore(): OrderStore {
  let rows: { order: PublicOrder; phone: string }[] = [];
  return {
    all: () => rows,
    save: (order, phone) => {
      rows = [...rows.filter((r) => r.order.number !== order.number), { order, phone }];
    },
  };
}

describe("demo router: listing", () => {
  it("shows live shoes only by default, newest first", () => {
    expect(slugs("/api/public/articles/")).toEqual(["fast-runner", "court-king"]);
    expect(slugs("/api/public/articles/?status=coming_soon")).toEqual(["next-big-thing"]);
  });

  it("filters like the API: unisex under men, sizes only when in stock, sale, search", () => {
    expect(slugs("/api/public/articles/?gender=men")).toEqual(["fast-runner", "court-king"]);
    expect(slugs("/api/public/articles/?size=43")).toEqual([]); // 43 is sold out
    expect(slugs("/api/public/articles/?size=41")).toEqual(["court-king"]);
    expect(slugs("/api/public/articles/?sale=1")).toEqual(["court-king"]);
    expect(slugs("/api/public/articles/?q=basketball")).toEqual(["court-king"]);
    expect(slugs("/api/public/articles/?colour=white")).toEqual(["court-king"]);
    expect(slugs("/api/public/articles/?min_price=900000")).toEqual(["fast-runner"]);
  });

  it("sorts and pages", () => {
    expect(slugs("/api/public/articles/?sort=price_asc")).toEqual(["court-king", "fast-runner"]);
    expect(slugs("/api/public/articles/?sort=popular")).toEqual(["court-king", "fast-runner"]);
    const page = route(snap, "GET", "/api/public/articles/?page_size=1&page=1").body as { has_more: boolean };
    expect(page.has_more).toBe(true);
  });

  it("facets list only in-stock sizes and present colours", () => {
    const f = route(snap, "GET", "/api/public/articles/facets/").body as {
      sizes: { size_label: string }[];
      colours: { value: string }[];
      price: { min_paisa: number; max_paisa: number };
    };
    expect(f.sizes.map((s) => s.size_label)).toEqual(["41", "42"]);
    expect(f.colours.map((x) => x.value)).toEqual(["black", "white"]);
    expect(f.price).toEqual({ min_paisa: 8_000_00, max_paisa: 12_000_00 });
  });

  it("cart check: sold-out and unknown sizes can't be ordered", () => {
    const lines = (
      route(snap, "GET", "/api/public/cart/check/?ids=11,12,999").body as {
        lines: { orderable: boolean; availability: string }[];
      }
    ).lines;
    expect(lines.map((l) => l.availability)).toEqual(["in_stock", "sold_out", "sold_out"]);
    expect(lines[2].orderable).toBe(false);
  });
});

describe("demo router: simulated orders", () => {
  const body = {
    items: [{ variant_id: 11, qty: 1 }],
    full_name: "Sita Sharma",
    phone: "+977 9812345678",
    zone: "outside_valley",
    payment_method: "esewa",
  };

  it("places, tracks and pays an order, all in the store", () => {
    const store = memoryStore();
    const placed = route(snap, "POST", "/api/public/orders/", body, store);
    expect(placed.status).toBe(201);
    const o = placed.body as PublicOrder;
    expect(o.total_paisa).toBe(12_000_00 + 250_00);
    expect(o.phone_masked).toBe("981••••678");
    expect(o.payment.can_pay_online).toBe(true);

    expect(
      route(snap, "GET", `/api/public/orders/track/?number=${o.number}&phone=9800000000`, undefined, store).status,
    ).toBe(404);

    const pay = route(snap, "POST", `/api/public/orders/${o.number}/esewa/`, { phone: "9812345678" }, store);
    expect((pay.body as { demo_redirect: string }).demo_redirect).toBe(`/order?n=${o.number}&pay=paid`);
    const after = route(snap, "GET", `/api/public/orders/track/?number=${o.number}&phone=9812345678`, undefined, store)
      .body as PublicOrder;
    expect(after.payment_status).toBe("verified");
    expect(after.payment.can_pay_online).toBe(false);
    expect(after.timeline.find((t) => t.status === "payment_verified")?.done).toBe(true);
  });

  it("refuses sold-out sizes and bad phones, like the API", () => {
    const store = memoryStore();
    expect(
      route(snap, "POST", "/api/public/orders/", { ...body, items: [{ variant_id: 12, qty: 1 }] }, store).status,
    ).toBe(409);
    expect(route(snap, "POST", "/api/public/orders/", { ...body, phone: "12345" }, store).status).toBe(400);
    expect(store.all()).toEqual([]);
  });

  it("normalises Nepali mobile numbers", () => {
    expect(normalisePhone("977-9812345678")).toBe("9812345678");
    expect(normalisePhone("9612345678")).toBeNull();
  });
});
