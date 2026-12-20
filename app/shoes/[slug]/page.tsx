import { Banknote, BadgeCheck, Repeat, Truck } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";

import { ProductCard } from "@/components/ProductCard";
import { Rail } from "@/components/Rail";
import { getArticle, getSettings, getSitemap } from "@/lib/api";
import { GENDER_LABEL, rs, rupeesString } from "@/lib/format";
import { absolute, productHref, SITE_URL } from "@/lib/site";
import type { ArticleDetail } from "@/lib/types";

import { ProductView } from "./ProductView";

// Static export: every shoe, and every shoe-colour link (/shoes/<slug>-<colour>), is built ahead of time. A shoe added
// later appears after the next website build (backend/apps/core/sitebuild.py). No API at build time = no build.
export const dynamicParams = false;

type Props = { params: Promise<{ slug: string }> };

export async function generateStaticParams() {
  const { articles } = await getSitemap();
  return articles.flatMap((a) => [{ slug: a.slug }, ...a.colours.map((c) => ({ slug: `${a.slug}-${c}` }))]);
}

function selected(a: ArticleDetail) {
  return a.colourways.find((c) => c.slug === a.selected_colourway) ?? a.colourways[0];
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const a = await getArticle((await params).slug);
  if (!a) return { title: "Shoe not found", robots: { index: false } };
  const cw = selected(a);
  const title = `${a.brand.name} ${a.name}${a.selected_colourway && cw ? ` ${cw.name}` : ""}`;
  const price = cw ? rs(cw.price_paisa) : rs(a.price_paisa);
  const description =
    `${title}: ${price}. ${a.description || `Genuine ${a.category.name.toLowerCase()} shoes.`} Order online in Nepal, cash on delivery.`.slice(
      0,
      300,
    );
  const img = cw?.images[0] ?? a.image;
  return {
    title,
    description,
    alternates: { canonical: productHref(a.slug) },
    openGraph: {
      title,
      description,
      url: productHref(a.slug, a.selected_colourway),
      images: img
        ? [
            {
              url: absolute(img.w1600),
              width: 1600,
              height: Math.round((1600 * img.height) / Math.max(1, img.width)),
              alt: img.alt || title,
            },
          ]
        : undefined,
    },
  };
}

const SCHEMA_AVAILABILITY = {
  in_stock: "https://schema.org/InStock",
  low: "https://schema.org/LimitedAvailability",
  sold_out: "https://schema.org/OutOfStock",
};

function jsonLd(a: ArticleDetail) {
  const offers = a.colourways.map((c) => ({
    "@type": "Offer",
    name: c.name,
    url: `${SITE_URL}${productHref(a.slug, c.slug)}`,
    price: rupeesString(c.price_paisa),
    priceCurrency: "NPR",
    itemCondition: "https://schema.org/NewCondition",
    availability: a.orderable ? SCHEMA_AVAILABILITY[c.availability] : "https://schema.org/PreOrder",
  }));
  const images = [...new Set(a.colourways.flatMap((c) => c.images.map((i) => absolute(i.w1600))))].slice(0, 8);
  return [
    {
      "@context": "https://schema.org",
      "@type": "Product",
      name: `${a.brand.name} ${a.name}`,
      brand: { "@type": "Brand", name: a.brand.name },
      category: a.category.name,
      description: a.description || undefined,
      image: images.length ? images : undefined,
      productID: a.slug,
      color: a.colourways.map((c) => c.name).join(", ") || undefined,
      audience: GENDER_LABEL[a.gender]
        ? {
            "@type": "PeopleAudience",
            suggestedGender:
              a.gender === "unisex"
                ? "unisex"
                : a.gender === "men"
                  ? "male"
                  : a.gender === "women"
                    ? "female"
                    : undefined,
          }
        : undefined,
      offers: offers.length === 1 ? offers[0] : offers,
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: `${SITE_URL}/` },
        {
          "@type": "ListItem",
          position: 2,
          name: a.category.name,
          item: `${SITE_URL}/shoes?category=${a.category.slug}`,
        },
        {
          "@type": "ListItem",
          position: 3,
          name: `${a.brand.name} ${a.name}`,
          item: `${SITE_URL}${productHref(a.slug)}`,
        },
      ],
    },
  ];
}

export default async function ProductPage({ params }: Props) {
  const { slug } = await params;
  const [a, settings] = await Promise.all([getArticle(slug), getSettings()]);
  if (!a) notFound();
  const { related, ...detail } = a;

  return (
    <div className={`sf-wrap${a.orderable ? " sf-has-buybar" : ""}`} style={{ paddingTop: 16 }}>
      {/* JSON-LD: escape "<" so text from the admin can't close the script tag */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd(a)).replace(/</g, "\\u003c") }}
      />
      <nav aria-label="Breadcrumb">
        <ol className="sf-crumbs">
          <li>
            <Link href="/">Home</Link>
          </li>
          <li>
            <Link href="/shoes">Shoes</Link>
          </li>
          <li>
            <Link href={`/shoes?category=${a.category.slug}`}>{a.category.name}</Link>
          </li>
          <li aria-current="page">
            {a.brand.name} {a.name}
          </li>
        </ol>
      </nav>

      <ProductView a={detail} path={slug} phone={settings.shop_phone} />

      <div className="sf-two sf-section">
        <section aria-labelledby="h-about">
          <h2 id="h-about" className="ps-display" style={{ fontSize: "var(--ps-display-sm)", marginBottom: 16 }}>
            About this shoe
          </h2>
          <p className="sf-desc">
            {a.description ||
              `${a.brand.name} ${a.name}: ${a.category.name.toLowerCase()} shoe for ${GENDER_LABEL[a.gender]?.toLowerCase() ?? "everyone"}.`}
          </p>
          <p className="sf-small sf-muted" style={{ marginTop: 16 }}>
            {a.category.name} · {GENDER_LABEL[a.gender] ?? a.gender}
            {a.colourways.length > 1 ? ` · ${a.colourways.length} colours` : ""}
          </p>
        </section>
        <section aria-labelledby="h-delivery">
          <h2 id="h-delivery" className="sf-visually-hidden">
            Delivery, exchange and payment
          </h2>
          <ul className="sf-info-list">
            <li>
              <Truck size={22} aria-hidden />
              <div>
                <b>Delivery</b>
                <p>
                  Inside Kathmandu Valley {rs(settings.delivery_charge_inside_valley_paisa)}, usually next day. Outside
                  the valley {rs(settings.delivery_charge_outside_valley_paisa)}, 2–5 days.
                </p>
              </div>
            </li>
            <li>
              <Repeat size={22} aria-hidden />
              <div>
                <b>Easy size exchange</b>
                <p>
                  Swap for another size within 7 days, unworn and in the box.{" "}
                  <Link href="/exchange-returns">Exchange &amp; returns</Link>
                </p>
              </div>
            </li>
            <li>
              <Banknote size={22} aria-hidden />
              <div>
                <b>Pay your way</b>
                <p>Cash on delivery, eSewa, Khalti or bank transfer. We call to confirm before we send.</p>
              </div>
            </li>
            <li>
              <BadgeCheck size={22} aria-hidden />
              <div>
                <b>Genuine product</b>
                <p>From authorised suppliers, checked in our Kathmandu shop.</p>
              </div>
            </li>
          </ul>
        </section>
      </div>

      {related.length > 0 && (
        <section className="sf-section" aria-labelledby="h-related">
          <Rail
            label="You may also like"
            title={
              <h2 id="h-related" className="ps-display">
                You may also like
              </h2>
            }
          >
            {related.map((r) => (
              <li key={r.slug}>
                <ProductCard a={r} />
              </li>
            ))}
          </Rail>
        </section>
      )}
    </div>
  );
}
