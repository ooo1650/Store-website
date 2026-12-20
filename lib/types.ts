/** Shapes of the PUBLIC API (/api/public/). Money is integer paisa; stock is only a state. */
export type Availability = "in_stock" | "low" | "sold_out";

export type Img = { w400: string; w800: string; w1600: string; alt: string; width: number; height: number };
export type Ref = { name: string; slug: string };

export type ColourwayCard = { slug: string; name: string; swatch_hexes: string[]; image: Img | null };

export type ArticleCard = {
  slug: string;
  name: string;
  brand: Ref;
  category: Ref;
  gender: string;
  status: "live" | "coming_soon";
  is_new_arrival: boolean;
  is_featured: boolean;
  release_date: string | null;
  price_paisa: number;
  compare_at_paisa: number | null;
  image: Img | null;
  colourways: ColourwayCard[];
  colourway_count: number;
  availability: Availability;
};

export type Size = { variant_id: number; size_system: string; size_label: string; availability: Availability };

export type Colourway = {
  id: number;
  slug: string;
  name: string;
  swatch_hexes: string[];
  colour_family: string;
  price_paisa: number;
  compare_at_paisa: number | null;
  images: Img[];
  sizes: Size[];
  availability: Availability;
};

export type ArticleDetail = Omit<ArticleCard, "colourways" | "colourway_count" | "is_featured"> & {
  description: string;
  tags: string[];
  orderable: boolean;
  colourways: Colourway[];
  updated_at: string;
  related: ArticleCard[];
  selected_colourway: string | null;
};

export type Page<T> = { count: number; page: number; page_size: number; has_more: boolean; results: T[] };

export type Facets = {
  brands: (Ref & { count: number })[];
  sizes: { size_system: string; size_label: string }[];
  colours: { value: string; label: string; hex: string }[];
  price: { min_paisa: number; max_paisa: number };
  genders: { value: string; label: string }[];
};

export type Category = Ref & { article_count: number; image: Img | null };

export type Home = {
  hero: ArticleCard[];
  new_arrivals: ArticleCard[];
  best_sellers: ArticleCard[];
  coming_soon: ArticleCard[];
  offer: { max_discount_pct: number; count: number } | null;
  categories: Category[];
  brands: Ref[];
};

export type ShopSettings = {
  shop_name: string;
  shop_phone: string;
  shop_email: string;
  shop_address: string;
  shop_hours: string;
  shop_map_url: string;
  accent_color: string;
  social_instagram: string;
  social_facebook: string;
  social_tiktok: string;
  confirm_call_hours: number;
  reservation_hold_hours: number;
  delivery_charge_inside_valley_paisa: number;
  delivery_charge_outside_valley_paisa: number;
};

export type CheckoutOptions = {
  zones: { value: "inside_valley" | "outside_valley"; label: string; charge_paisa: number }[];
  payment_methods: {
    value: "cod" | "esewa" | "khalti" | "bank";
    label: string;
    needs_proof: boolean;
    online?: boolean; // paid through a gateway (eSewa ePay): no screenshot
    pay_to: Record<string, string>;
  }[];
  provinces: { value: string; label: string }[];
  max_lines: number;
  max_qty_per_line: number;
  hold_hours: number;
  shop_phone: string;
  coupons_enabled?: boolean;
  free_delivery_over_paisa?: number; // 0 = always charge delivery
};

export type CartCheckLine = {
  variant_id: number;
  orderable: boolean;
  availability: Availability;
  article_slug?: string;
  article_name?: string;
  brand_name?: string;
  colour_name?: string;
  colour_slug?: string;
  size_system?: string;
  size_label?: string;
  price_paisa?: number;
  compare_at_paisa?: number | null;
  image?: Img | null;
};

export type PublicOrder = {
  number: string;
  status: string;
  status_label: string;
  placed_at: string;
  first_name: string;
  phone_masked: string;
  city: string;
  district: string;
  zone: string;
  zone_label: string;
  items: {
    brand_name: string;
    article_name: string;
    colour_name: string;
    size_label: string;
    qty: number;
    unit_price_paisa: number;
    line_total_paisa: number;
    image: { w400: string | null; w800: string | null; alt: string } | null;
  }[];
  subtotal_paisa: number;
  delivery_paisa: number;
  discount_paisa: number;
  total_paisa: number;
  courier_name?: string;
  tracking_number?: string;
  payment_method: string;
  payment_method_label: string;
  payment_status: string;
  payment_status_label: string;
  payment: {
    instructions: string;
    pay_to: Record<string, string>;
    needs_proof: boolean;
    can_upload_proof: boolean;
    proofs_uploaded: number;
    online?: boolean;
    can_pay_online?: boolean;
    checking?: boolean; // eSewa hasn't given a final answer yet; the shop keeps asking
  };
  timeline: { status: string; label: string; at: string | null; done: boolean }[];
};

/* ---------- Phase 4: promotions ---------- */
type Window = { starts_at: string | null; ends_at: string | null };
type Cta = { href: string | null; button_text: string };
export type Slide = Window &
  Cta & { id: number; headline: string; subtext: string; text_tone: "light" | "dark"; image: Img | null };
export type PopupItem = Window &
  Cta & {
    id: number;
    kind: "new_arrival" | "offer" | "preorder" | "announcement";
    title: string;
    text: string;
    pages: "home" | "all";
    delay_seconds: number;
    frequency: "once" | "daily" | "every_visit";
    image: Img | null;
    version: number;
  };
export type BannerItem = Window &
  Cta & {
    id: number;
    kind: "bar" | "banner";
    title: string;
    text: string;
    tone: "ink" | "accent" | "light";
    image: Img | null;
  };
export type Promotions = {
  slides: Slide[];
  banners: BannerItem[];
  bars: BannerItem[];
  popups: PopupItem[];
  now: string;
};
