import Link from "next/link";

import { discountPct } from "@/lib/format";
import { productHref } from "@/lib/site";
import type { ArticleCard } from "@/lib/types";

import { Price } from "./Price";
import { ShoeImage } from "./ShoeImage";

export const CARD_SIZES = "(min-width: 1200px) 300px, (min-width: 768px) 33vw, 50vw";

export function ProductCard({
  a,
  priority,
  headingLevel = 3,
}: {
  a: ArticleCard;
  priority?: boolean;
  headingLevel?: 2 | 3;
}) {
  const pct = discountPct(a.price_paisa, a.compare_at_paisa);
  const H = `h${headingLevel}` as "h2" | "h3";
  const extra = a.colourway_count - 4;
  return (
    <article className="sf-card">
      <div className="sf-card-tile">
        <div className="sf-card-badges">
          {a.status === "coming_soon" && <span className="sf-tag sf-tag--ink">Coming soon</span>}
          {a.status === "live" && a.availability === "sold_out" && <span className="sf-tag sf-tag--out">Sold out</span>}
          {a.status === "live" && a.availability !== "sold_out" && pct && (
            <span className="sf-tag sf-tag--accent">−{pct}%</span>
          )}
          {a.status === "live" && a.is_new_arrival && <span className="sf-tag">New</span>}
        </div>
        <ShoeImage img={a.image} alt={`${a.brand.name} ${a.name}`} sizes={CARD_SIZES} priority={priority} />
      </div>
      <div className="sf-card-body">
        <p className="sf-card-brand">{a.brand.name}</p>
        <H className="sf-card-name">
          <Link href={productHref(a.slug)}>{a.name}</Link>
        </H>
        <Price price={a.price_paisa} compareAt={a.compare_at_paisa} />
        {a.colourways.length > 1 && (
          <p className="sf-dots" aria-label={`${a.colourway_count} colours`}>
            {a.colourways.slice(0, 4).map((c) => (
              <span
                key={c.slug}
                className="sf-dot"
                title={c.name}
                style={{
                  background:
                    c.swatch_hexes.length > 1
                      ? `linear-gradient(135deg, ${c.swatch_hexes[0]} 50%, ${c.swatch_hexes[1]} 50%)`
                      : (c.swatch_hexes[0] ?? "#ccc"),
                }}
              />
            ))}
            {extra > 0 && <span aria-hidden>+{extra}</span>}
          </p>
        )}
      </div>
    </article>
  );
}
