import { ArrowRight, BadgeCheck, Banknote, Clock, ExternalLink, Repeat, Truck } from "lucide-react";
import Link from "next/link";

import { socialLinks } from "@/components/Footer";
import { Hero } from "@/components/Hero";
import { MidBanners } from "@/components/MidBanners";
import { SlideHero } from "@/components/SlideHero";
import { ProductCard } from "@/components/ProductCard";
import { Rail } from "@/components/Rail";
import { ShoeImage } from "@/components/ShoeImage";
import { EmptyState, ErrorState } from "@/components/States";
import { attempt, getHome, getPromotions, getSettings } from "@/lib/api";
import { rs, shortDate } from "@/lib/format";
import { productHref } from "@/lib/site";

export default async function Home() {
  const [settings, home, promo] = await Promise.all([getSettings(), attempt(getHome()), getPromotions()]);
  const h1 = <h1 className="sf-visually-hidden">{settings.shop_name}: genuine sports shoes in Kathmandu</h1>;

  if (!home.data) {
    return (
      <div className="sf-wrap" style={{ paddingTop: 32 }}>
        {h1}
        <ErrorState
          text="Couldn't load the shop right now."
          action={
            <Link className="ps-btn" href="/">
              Try again
            </Link>
          }
        />
      </div>
    );
  }
  const d = home.data;
  const social = socialLinks(settings);

  return (
    <>
      {h1}
      {promo.slides.length ? (
        <SlideHero slides={promo.slides} />
      ) : d.hero.length ? (
        <Hero slides={d.hero} />
      ) : (
        <div className="sf-wrap" style={{ paddingTop: 32 }}>
          <EmptyState
            icon={Clock}
            title="New stock is on its way"
            hint="We're putting shoes on the website. Call us meanwhile."
            action={
              <Link href="/contact" className="ps-btn">
                Contact the shop
              </Link>
            }
          />
        </div>
      )}

      {d.brands.length > 0 && (
        <nav className="sf-wrap sf-section" aria-label="Shop by brand" style={{ marginTop: 32 }}>
          <div className="sf-chips">
            <Link className="ps-chip" href="/shoes">
              All brands
            </Link>
            {d.brands.map((b) => (
              <Link key={b.slug} className="ps-chip" href={`/shoes?brand=${b.slug}`}>
                {b.name}
              </Link>
            ))}
          </div>
        </nav>
      )}

      {d.categories.length > 0 && (
        <section className="sf-wrap sf-section" aria-labelledby="h-sport">
          <div className="sf-section-head">
            <h2 id="h-sport" className="ps-display">
              Shop by sport
            </h2>
            <Link className="sf-link" href="/shoes">
              See all <ArrowRight size={16} aria-hidden />
            </Link>
          </div>
          <ul className="sf-cats" style={{ listStyle: "none", margin: 0, padding: 0 }}>
            {d.categories.slice(0, 8).map((c) => (
              <li key={c.slug}>
                <Link className="sf-cat" href={`/shoes?category=${c.slug}`}>
                  <ShoeImage img={c.image} alt="" sizes="(min-width: 768px) 25vw, 40vw" />
                  <span className="sf-cat-label">
                    <b>{c.name}</b>
                    <span>
                      {c.article_count} {c.article_count === 1 ? "style" : "styles"}
                    </span>
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </section>
      )}

      {d.new_arrivals.length > 0 && (
        <section className="sf-wrap sf-section" aria-labelledby="h-new">
          <Rail
            label="New arrivals"
            title={
              <h2 id="h-new" className="ps-display">
                New arrivals
              </h2>
            }
            action={
              <Link className="sf-link" href="/shoes?new=1">
                See all <ArrowRight size={16} aria-hidden />
              </Link>
            }
          >
            {d.new_arrivals.map((a) => (
              <li key={a.slug}>
                <ProductCard a={a} />
              </li>
            ))}
          </Rail>
        </section>
      )}

      {promo.banners.length > 0 && <MidBanners banners={promo.banners} />}

      {promo.banners.length === 0 && d.offer && (
        <section className="sf-wrap sf-section" aria-labelledby="h-offer">
          <div className="sf-offer">
            <h2 id="h-offer" className="ps-display">
              Up to {d.offer.max_discount_pct}% off
            </h2>
            <p>
              {d.offer.count} {d.offer.count === 1 ? "style" : "styles"} marked down in the shop and online. When a size
              is gone, it&apos;s gone.
            </p>
            <Link className="ps-btn ps-btn--lg" href="/shoes?sale=1">
              Shop the sale <ArrowRight size={18} aria-hidden />
            </Link>
          </div>
        </section>
      )}

      {d.best_sellers.length > 0 && (
        <section className="sf-wrap sf-section" aria-labelledby="h-best">
          <div className="sf-section-head">
            <h2 id="h-best" className="ps-display">
              Best sellers
            </h2>
            <Link className="sf-link" href="/shoes?sort=popular">
              See all <ArrowRight size={16} aria-hidden />
            </Link>
          </div>
          <ul className="sf-grid sf-grid--4">
            {d.best_sellers.map((a) => (
              <li key={a.slug}>
                <ProductCard a={a} />
              </li>
            ))}
          </ul>
        </section>
      )}

      {d.coming_soon.length > 0 && (
        <section className="sf-wrap sf-section" aria-labelledby="h-soon">
          <div className="sf-soon">
            <div className="sf-section-head" style={{ marginBottom: 0 }}>
              <h2 id="h-soon" className="ps-display">
                Coming soon
              </h2>
              <Link className="sf-link" href="/pre-order">
                Reserve your size <ArrowRight size={16} aria-hidden />
              </Link>
            </div>
            <ul className="sf-soon-list">
              {d.coming_soon.map((a) => (
                <li key={a.slug}>
                  <Link className="sf-soon-item" href={productHref(a.slug)}>
                    <span className="sf-soon-thumb">
                      <ShoeImage img={a.image} alt={`${a.brand.name} ${a.name}`} sizes="96px" />
                    </span>
                    <span style={{ display: "grid", gap: 2 }}>
                      <span className="sf-card-brand">{a.brand.name}</span>
                      <b>{a.name}</b>
                      <span className="sf-small sf-muted">
                        {rs(a.price_paisa)} ·{" "}
                        {a.release_date ? `Arriving ${shortDate(a.release_date)}` : "Reserve your size"}
                      </span>
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}

      <section className="sf-wrap sf-section" aria-labelledby="h-why">
        <div className="sf-section-head">
          <h2 id="h-why" className="ps-display">
            Why buy from us
          </h2>
        </div>
        <ul className="sf-why">
          <li>
            <h3>
              <BadgeCheck size={20} aria-hidden />
              Genuine, always
            </h3>
            <p>Every pair comes from authorised suppliers and is checked by hand before it leaves the shop.</p>
          </li>
          <li>
            <h3>
              <Repeat size={20} aria-hidden />
              Easy size exchange
            </h3>
            <p>
              Wrong size? Swap it within 7 days, unworn with the box. <Link href="/exchange-returns">How it works</Link>
            </p>
          </li>
          <li>
            <h3>
              <Banknote size={20} aria-hidden />
              Cash on delivery
            </h3>
            <p>Pay when the shoes reach you, or with eSewa, Khalti or bank transfer.</p>
          </li>
          <li>
            <h3>
              <Truck size={20} aria-hidden />
              Fast valley delivery
            </h3>
            <p>
              Usually the next day inside Kathmandu Valley ({rs(settings.delivery_charge_inside_valley_paisa)}); 2–5
              days elsewhere.
            </p>
          </li>
        </ul>
      </section>

      {social.length > 0 && (
        <section className="sf-wrap sf-section" aria-labelledby="h-social">
          <div className="sf-social">
            <h2 id="h-social" className="ps-display">
              New pairs first on our pages
            </h2>
            <div className="sf-social-links">
              {social.map((l) => (
                <a
                  key={l.label}
                  className="ps-chip"
                  style={{ height: 44 }}
                  href={l.href}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <ExternalLink size={16} aria-hidden /> {l.label}
                  <span className="sf-visually-hidden"> (opens in a new tab)</span>
                </a>
              ))}
            </div>
          </div>
        </section>
      )}
    </>
  );
}
