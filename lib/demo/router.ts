/**
 * DEMO MODE (NEXT_PUBLIC_DEMO=1): answers the storefront's /api/public/ calls from a saved snapshot
 * (public/demo/snapshot.json, made by scripts/demo-snapshot.mjs), so the site runs with no backend (e.g. on Vercel).
 *
 * Reads (shoes, filters, facets, cart check) mirror backend/apps/catalog/public_views.py. Writes (orders, payment,
 * screenshots, pre-orders) are simulated and kept in the visitor's own browser by `OrderStore`; nothing is sent
 * anywhere. Pure functions: used at build time (lib/api.ts) and in the browser (lib/demo/browser.ts).
 */
import type {
  ArticleCard,
  ArticleDetail,
  Availability,
  CartCheckLine,
  Category,
  CheckoutOptions,
  Facets,
  Home,
  Promotions,
  PublicOrder,
  Ref,
  ShopSettings,
} from "../types";

export type Snapshot = {
  version: number;
  created_at: string;
  settings: ShopSettings;
  home: Home;
  promotions: Promotions;
  categories: Category[];
  brands: (Ref & { article_count: number })[];
  checkout: CheckoutOptions;
  sitemap: {
    articles: { slug: string; updated_at: string; colours: string[] }[];
    categories: { slug: string }[];
    brands: { slug: string }[];
  };
  cards: ArticleCard[]; // every live + coming-soon shoe, newest first
  popular: string[]; // slugs, most popular first
  details: Record<string, ArticleDetail>; // by URL path: "<slug>" and "<slug>-<colour>"
  colours: Facets["colours"];
  genders: Facets["genders"];
};

/** Where simulated orders live (localStorage in the browser). */
export type OrderStore = {
  all(): { order: PublicOrder; phone: string }[];
  save(order: PublicOrder, phone: string): void;
};

export type DemoResponse = { status: number; body: unknown };

const ok = (body: unknown, status = 200): DemoResponse => ({ status, body });
const fail = (status: number, detail: string, code = "demo"): DemoResponse => ({ status, body: { detail, code } });
const NOT_FOUND_ORDER = "No order found with that number and mobile number.";

/* ---------- reads ---------- */

const csv = (v: string | null) =>
  (v ?? "")
    .split(",")
    .map((s) => s.trim())
    .filter(Boolean);
const int = (v: string | null) => (v !== null && v !== "" && Number.isFinite(Number(v)) ? Math.trunc(Number(v)) : null);

const available = (a: Availability) => a !== "sold_out";

function detailOf(snap: Snapshot, slug: string): ArticleDetail | undefined {
  return snap.details[slug];
}

type Skip = "brand" | "price";

/** backend filter_articles(): the same filters, on the snapshot. */
export function filterCards(snap: Snapshot, p: URLSearchParams, skip: Skip[] = []): ArticleCard[] {
  const status = p.get("status") ?? "live";
  const brands = skip.includes("brand") ? [] : csv(p.get("brand"));
  const cats = csv(p.get("category"));
  const genders = new Set(csv(p.get("gender")));
  if (genders.has("men") || genders.has("women")) genders.add("unisex"); // unisex shows under Men and Women
  const sizes = csv(p.get("size"));
  const colours = csv(p.get("colour"));
  const words = (p.get("q") ?? "").trim().slice(0, 80).toLowerCase().split(/\s+/).filter(Boolean).slice(0, 6);
  const lo = skip.includes("price") ? null : int(p.get("min_price"));
  const hi = skip.includes("price") ? null : int(p.get("max_price"));

  return snap.cards.filter((c) => {
    const d = detailOf(snap, c.slug);
    if (status === "coming_soon" ? c.status !== "coming_soon" : status !== "all" && c.status !== "live") return false;
    if (brands.length && !brands.includes(c.brand.slug)) return false;
    if (cats.length && !cats.includes(c.category.slug)) return false;
    if (genders.size && !genders.has(c.gender)) return false;
    const cws = d?.colourways ?? [];
    if (
      sizes.length &&
      !cws.some((cw) => cw.sizes.some((s) => available(s.availability) && sizes.includes(s.size_label)))
    )
      return false;
    if (colours.length && !cws.some((cw) => colours.includes(cw.colour_family))) return false;
    if (p.get("featured") === "1" && !c.is_featured) return false;
    if (p.get("new") === "1" && !c.is_new_arrival) return false;
    if (p.get("sale") === "1" && c.compare_at_paisa === null) return false;
    if (p.get("in_stock") === "1" && !cws.some((cw) => cw.sizes.some((s) => available(s.availability)))) return false;
    if (words.length) {
      const hay = [c.name, c.brand.name, c.category.name, ...cws.map((cw) => cw.name), ...(d?.tags ?? [])]
        .join(" ")
        .toLowerCase();
      if (!words.every((w) => hay.includes(w))) return false;
    }
    if (lo !== null && c.price_paisa < lo) return false;
    if (hi !== null && c.price_paisa > hi) return false;
    return true;
  });
}

export function sortCards(snap: Snapshot, cards: ArticleCard[], sort: string | null): ArticleCard[] {
  const byName = (a: ArticleCard, b: ArticleCard) => a.name.localeCompare(b.name);
  if (sort === "price_asc") return [...cards].sort((a, b) => a.price_paisa - b.price_paisa || byName(a, b));
  if (sort === "price_desc") return [...cards].sort((a, b) => b.price_paisa - a.price_paisa || byName(a, b));
  if (sort === "popular") {
    const rank = new Map(snap.popular.map((s, i) => [s, i]));
    return [...cards].sort((a, b) => (rank.get(a.slug) ?? 1e9) - (rank.get(b.slug) ?? 1e9));
  }
  return cards; // "new": the snapshot is already newest first
}

function articlesPage(snap: Snapshot, p: URLSearchParams) {
  const rows = sortCards(snap, filterCards(snap, p), p.get("sort"));
  const size = Math.min(Math.max(int(p.get("page_size")) ?? 24, 1), 48);
  const page = Math.max(int(p.get("page")) ?? 1, 1);
  return {
    count: rows.length,
    page,
    page_size: size,
    has_more: page * size < rows.length,
    results: rows.slice((page - 1) * size, page * size),
  };
}

/** backend facets(): options within category/gender/status/q/new/sale/featured; sizes only if in stock. */
export function facets(snap: Snapshot, p: URLSearchParams): Facets {
  const ctx = new URLSearchParams();
  for (const k of ["category", "gender", "status", "q", "new", "sale", "featured"]) {
    const v = p.get(k);
    if (v) ctx.set(k, v);
  }
  const rows = filterCards(snap, ctx);
  const brands = new Map<string, Ref & { count: number }>();
  const sizes = new Map<string, { size_system: string; size_label: string }>();
  const families = new Set<string>();
  for (const c of rows) {
    const b = brands.get(c.brand.slug) ?? { ...c.brand, count: 0 };
    b.count += 1;
    brands.set(c.brand.slug, b);
    for (const cw of detailOf(snap, c.slug)?.colourways ?? []) {
      if (cw.colour_family) families.add(cw.colour_family);
      for (const s of cw.sizes)
        if (available(s.availability))
          sizes.set(`${s.size_system} ${s.size_label}`, { size_system: s.size_system, size_label: s.size_label });
    }
  }
  const prices = rows.map((c) => c.price_paisa);
  return {
    brands: [...brands.values()].sort((a, b) => a.name.localeCompare(b.name)),
    sizes: [...sizes.values()].sort(
      (a, b) =>
        a.size_system.localeCompare(b.size_system) ||
        parseFloat(a.size_label) - parseFloat(b.size_label) ||
        a.size_label.localeCompare(b.size_label),
    ),
    colours: snap.colours.filter((c) => families.has(c.value)),
    price: { min_paisa: prices.length ? Math.min(...prices) : 0, max_paisa: prices.length ? Math.max(...prices) : 0 },
    genders: snap.genders,
  };
}

type VariantInfo = {
  d: ArticleDetail;
  cw: ArticleDetail["colourways"][number];
  size: ArticleDetail["colourways"][number]["sizes"][number];
};

function findVariant(snap: Snapshot, id: number): VariantInfo | null {
  for (const c of snap.cards) {
    const d = detailOf(snap, c.slug);
    for (const cw of d?.colourways ?? []) {
      const size = cw.sizes.find((s) => s.variant_id === id);
      if (d && size) return { d, cw, size };
    }
  }
  return null;
}

export function cartLine(snap: Snapshot, id: number): CartCheckLine {
  const v = findVariant(snap, id);
  if (!v) return { variant_id: id, orderable: false, availability: "sold_out" };
  const orderable = v.d.status === "live";
  return {
    variant_id: id,
    article_slug: v.d.slug,
    article_name: v.d.name,
    brand_name: v.d.brand.name,
    colour_name: v.cw.name,
    colour_slug: v.cw.slug,
    size_system: v.size.size_system,
    size_label: v.size.size_label,
    price_paisa: v.cw.price_paisa,
    compare_at_paisa: v.cw.compare_at_paisa,
    image: v.cw.images[0] ?? v.d.image,
    availability: orderable ? v.size.availability : "sold_out",
    orderable,
  };
}

/* ---------- simulated orders ---------- */

const STEPS = ["new", "contacted", "confirmed", "packed", "out_for_delivery", "delivered"] as const;
const LABEL: Record<string, string> = {
  new: "Order received",
  contacted: "We called you",
  payment_verified: "Payment received",
  confirmed: "Confirmed",
  packed: "Packed",
  out_for_delivery: "On the way",
  delivered: "Delivered",
};
const PAY_LABEL: Record<string, string> = {
  pending: "Not paid yet",
  proof_uploaded: "Screenshot uploaded",
  verified: "Verified",
  cod: "Collect on delivery",
};

/** Nepali mobile: 10 digits starting 98/97, optional +977 / 977 prefix (as the backend). */
export function normalisePhone(raw: string): string | null {
  const d = (raw ?? "").replace(/[\s-]/g, "").replace(/^\+?977/, "");
  return /^9[78]\d{8}$/.test(d) ? d : null;
}

const rs = (paisa: number) => Math.floor(paisa / 100).toLocaleString("en-US");

function paymentBlock(
  snap: Snapshot,
  o: Pick<PublicOrder, "payment_method" | "payment_status" | "status" | "total_paisa">,
  proofs: number,
) {
  const m = snap.checkout.payment_methods.find((x) => x.value === o.payment_method);
  const label = m?.label ?? o.payment_method;
  const paid = o.payment_status === "verified";
  const open = o.status === "new" || o.status === "contacted";
  const account = Object.values(m?.pay_to ?? {})[0];
  const instructions =
    o.payment_method === "cod"
      ? "Pay in cash when your shoes arrive. We'll call you to confirm the order first."
      : m?.online
        ? `Pay Rs ${rs(o.total_paisa)} online with eSewa. Your order is marked paid as soon as eSewa confirms it, and we'll call you to confirm delivery.`
        : `Pay Rs ${rs(o.total_paisa)}${account ? ` to ${account}` : ""} with ${label}, then upload a screenshot of the payment on your order page. We'll call you to confirm.`;
  return {
    instructions,
    pay_to: m?.pay_to ?? {},
    needs_proof: !!m?.needs_proof,
    can_upload_proof: !!m?.needs_proof && !paid && open,
    proofs_uploaded: proofs,
    online: !!m?.online,
    can_pay_online: !!m?.online && !paid && open,
    checking: false,
  };
}

function timeline(reached: Record<string, string>) {
  const steps: string[] = [...STEPS];
  if (reached.payment_verified) steps.splice(2, 0, "payment_verified");
  return steps.map((s) => ({ status: s, label: LABEL[s], at: reached[s] ?? null, done: s in reached }));
}

type StoredOrder = PublicOrder & { _reached: Record<string, string>; _proofs: number };

function refresh(snap: Snapshot, o: StoredOrder): StoredOrder {
  return {
    ...o,
    payment_status_label: PAY_LABEL[o.payment_status] ?? o.payment_status,
    status_label: LABEL[o.status] ?? o.status,
    payment: paymentBlock(snap, o, o._proofs),
    timeline: timeline(o._reached),
  };
}

const visible = (o: StoredOrder): PublicOrder => {
  const { _reached, _proofs, ...pub } = o; // eslint-disable-line @typescript-eslint/no-unused-vars
  return pub;
};

type PlaceBody = {
  items?: { variant_id: number; qty: number }[];
  full_name?: string;
  phone?: string;
  city?: string;
  district?: string;
  zone?: string;
  payment_method?: string;
  website?: string;
};

function placeOrder(snap: Snapshot, store: OrderStore, b: PlaceBody, now: Date): DemoResponse {
  const phone = normalisePhone(b.phone ?? "");
  if (!phone) return { status: 400, body: { phone: ["Enter a Nepali mobile number: 10 digits starting 98 or 97."] } };
  if (!b.full_name?.trim()) return { status: 400, body: { full_name: ["Enter your name."] } };
  const zone = snap.checkout.zones.find((z) => z.value === b.zone) ?? snap.checkout.zones[0];
  const method = snap.checkout.payment_methods.find((m) => m.value === b.payment_method);
  if (!method) return { status: 400, body: { payment_method: ["Choose how you'll pay."] } };
  const items = [];
  for (const line of b.items ?? []) {
    const v = findVariant(snap, line.variant_id);
    if (!v || v.d.status !== "live" || v.size.availability === "sold_out")
      return fail(409, "Sorry, something in your bag just sold out.", "sold_out");
    const qty = Math.min(Math.max(Math.trunc(line.qty) || 1, 1), snap.checkout.max_qty_per_line);
    const img = v.cw.images[0] ?? v.d.image;
    items.push({
      brand_name: v.d.brand.name,
      article_name: v.d.name,
      colour_name: v.cw.name,
      size_label: v.size.size_label,
      qty,
      unit_price_paisa: v.cw.price_paisa,
      line_total_paisa: v.cw.price_paisa * qty,
      image: img ? { w400: img.w400, w800: img.w800, alt: img.alt } : null,
    });
  }
  if (!items.length) return fail(400, "Your bag is empty.");
  const subtotal = items.reduce((s, i) => s + i.line_total_paisa, 0);
  const freeOver = snap.checkout.free_delivery_over_paisa ?? 0;
  const delivery = freeOver && subtotal >= freeOver ? 0 : zone.charge_paisa;
  const at = now.toISOString();
  const yymm = at.slice(2, 4) + at.slice(5, 7);
  const number = `PS-${yymm}-${String(9000 + store.all().length + 1).padStart(4, "0")}`;
  const order: StoredOrder = {
    number,
    status: "new",
    status_label: "",
    placed_at: at,
    first_name: b.full_name.trim().split(/\s+/)[0],
    phone_masked: `${phone.slice(0, 3)}••••${phone.slice(-3)}`,
    city: b.city ?? "",
    district: b.district ?? "",
    zone: zone.value,
    zone_label: zone.label,
    items,
    subtotal_paisa: subtotal,
    delivery_paisa: delivery,
    discount_paisa: 0,
    total_paisa: subtotal + delivery,
    courier_name: "",
    tracking_number: "",
    payment_method: method.value,
    payment_method_label: method.label,
    payment_status: method.value === "cod" ? "cod" : "pending",
    payment_status_label: "",
    payment: paymentBlock(
      snap,
      { payment_method: method.value, payment_status: "pending", status: "new", total_paisa: 0 },
      0,
    ),
    timeline: [],
    _reached: { new: at },
    _proofs: 0,
  };
  const saved = refresh(snap, order);
  store.save(saved, phone);
  return ok(visible(saved), 201);
}

function findOrder(store: OrderStore, number: string, phone: string): StoredOrder | null {
  const p = normalisePhone(phone);
  const hit = store.all().find((x) => x.order.number === number.trim().toUpperCase() && x.phone === p);
  return hit ? (hit.order as StoredOrder) : null;
}

/* ---------- the router ---------- */

/**
 * One /api/public/ call → a response, like the real API. `body` is the parsed JSON body (or, for uploads, the
 * FormData). `store` is required for order calls; at build time only reads happen.
 */
export function route(
  snap: Snapshot,
  method: string,
  url: string,
  body?: unknown,
  store?: OrderStore,
  now: Date = new Date(),
): DemoResponse {
  const u = new URL(url, "http://demo");
  const p = u.searchParams;
  const path = u.pathname.replace(/^\/api\/public/, "");
  const verb = method.toUpperCase();

  if (verb === "GET") {
    if (path === "/settings/") return ok(snap.settings);
    if (path === "/home/") return ok(snap.home);
    if (path === "/promotions/") return ok(snap.promotions);
    if (path === "/categories/") return ok(snap.categories);
    if (path === "/brands/") return ok(snap.brands);
    if (path === "/sitemap/") return ok(snap.sitemap);
    if (path === "/checkout/options/") return ok({ ...snap.checkout, coupons_enabled: false });
    if (path === "/articles/") return ok(articlesPage(snap, p));
    if (path === "/articles/facets/") return ok(facets(snap, p));
    if (path === "/cart/check/")
      return ok({
        lines: csv(p.get("ids"))
          .slice(0, 20)
          .map(Number)
          .filter(Boolean)
          .map((id) => cartLine(snap, id)),
      });
    const art = /^\/articles\/([^/]+)\/$/.exec(path);
    if (art) {
      const d = detailOf(snap, decodeURIComponent(art[1]));
      return d ? ok(d) : fail(404, "Not found.", "not_found");
    }
    if (path === "/orders/track/") {
      const o = store && findOrder(store, p.get("number") ?? "", p.get("phone") ?? "");
      return o ? ok(visible(refresh(snap, o))) : fail(404, NOT_FOUND_ORDER, "not_found");
    }
    return fail(404, "Not found.", "not_found");
  }

  if (verb === "POST" && store) {
    if (path === "/orders/") return placeOrder(snap, store, (body ?? {}) as PlaceBody, now);
    const proof = /^\/orders\/([^/]+)\/payment-proof\/$/.exec(path);
    if (proof) {
      const phone = body instanceof FormData ? String(body.get("phone") ?? "") : "";
      const o = findOrder(store, decodeURIComponent(proof[1]), phone);
      if (!o) return fail(404, NOT_FOUND_ORDER, "not_found");
      const next = refresh(snap, { ...o, payment_status: "proof_uploaded", _proofs: o._proofs + 1 });
      store.save(next, normalisePhone(phone)!);
      return ok(visible(next), 201);
    }
    const pay = /^\/orders\/([^/]+)\/esewa\/$/.exec(path);
    if (pay) {
      // No real eSewa in the demo: the payment "succeeds" at once and the customer goes straight to the order page.
      const phone = String((body as { phone?: string } | undefined)?.phone ?? "");
      const o = findOrder(store, decodeURIComponent(pay[1]), phone);
      if (!o) return fail(404, NOT_FOUND_ORDER, "not_found");
      const at = now.toISOString();
      const next = refresh(snap, {
        ...o,
        status: "payment_verified",
        payment_status: "verified",
        _reached: { ...o._reached, payment_verified: at },
      });
      store.save(next, normalisePhone(phone)!);
      return ok({ demo_redirect: `/order?n=${encodeURIComponent(o.number)}&pay=paid` });
    }
    if (path === "/preorders/") {
      const b = (body ?? {}) as { variant_id?: number; phone?: string };
      if (!normalisePhone(b.phone ?? "")) return { status: 400, body: { phone: ["Enter a Nepali mobile number."] } };
      const v = b.variant_id ? findVariant(snap, Number(b.variant_id)) : null;
      return ok(
        {
          ok: true,
          reference: `PR-DEMO${String(now.getTime()).slice(-4)}`,
          size: v ? `${v.size.size_system} ${v.size.size_label}` : "",
          colour: v?.cw.name ?? "",
          message: "Thanks! We'll call you as soon as it arrives. (Demo: nothing was sent.)",
        },
        201,
      );
    }
    if (path === "/coupons/check/") return fail(400, "Coupons aren't available in this demo.", "coupon");
  }
  return fail(404, "Not available in this demo.", "not_found");
}
