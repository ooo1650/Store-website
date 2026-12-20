import { Clock, MessageCircle, Phone } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";

import { Countdown } from "@/components/Countdown";
import { InfoPage } from "@/components/InfoPage";
import { Price } from "@/components/Price";
import { PreorderForm } from "@/components/PreorderForm";
import { ShoeImage } from "@/components/ShoeImage";
import { EmptyState, ErrorState } from "@/components/States";
import { attempt, getArticle, getArticles, getSettings } from "@/lib/api";
import { telHref, whatsappHref } from "@/lib/format";
import { productHref } from "@/lib/site";
import type { ArticleDetail } from "@/lib/types";
export const metadata: Metadata = {
  title: "Pre-order: coming soon",
  description: "Shoes arriving soon at Premium Shoe, Kathmandu. Reserve your size free, pay when it arrives.",
  alternates: { canonical: "/pre-order" },
};

export default async function PreOrderPage() {
  const [s, list] = await Promise.all([
    getSettings(),
    attempt(getArticles("status=coming_soon&sort=new&page_size=12")),
  ]);
  const details = list.data
    ? (await Promise.all(list.data.results.map((a) => getArticle(a.slug).catch(() => null)))).filter(
        (d): d is ArticleDetail => !!d,
      )
    : [];
  details.sort((a, b) => (a.release_date ?? "9999").localeCompare(b.release_date ?? "9999"));
  const wa = whatsappHref(s.shop_phone, "Hello! I'd like to pre-order: ");
  return (
    <InfoPage
      title="Coming soon"
      lede="These pairs are on their way to the shop. Reserve your size free and we'll call you the day they land."
    >
      <ol className="sf-why" style={{ listStyle: "none" }}>
        <li>
          <h2>
            <MessageCircle size={20} aria-hidden />
            1. Reserve your size
          </h2>
          <p>Below, or by WhatsApp or phone. No payment to reserve.</p>
        </li>
        <li>
          <h2>
            <Clock size={20} aria-hidden />
            2. We set a pair aside
          </h2>
          <p>When stock arrives, reserved sizes are held before they go on the website.</p>
        </li>
        <li>
          <h2>
            <Phone size={20} aria-hidden />
            3. We call you
          </h2>
          <p>Pick it up in the shop or get it delivered, cash on delivery as usual.</p>
        </li>
      </ol>
      <section aria-labelledby="h-soon-list">
        <h2 id="h-soon-list" className="ps-display" style={{ fontSize: "var(--ps-display-sm)", marginBottom: 24 }}>
          Arriving soon
        </h2>
        {list.error ? (
          <ErrorState
            text="Couldn't load coming-soon shoes."
            action={
              <Link className="ps-btn" href="/pre-order">
                Retry
              </Link>
            }
          />
        ) : details.length === 0 ? (
          <EmptyState
            icon={Clock}
            title="Nothing announced right now"
            hint="Follow us to hear about new drops first."
            action={
              <Link className="ps-btn" href="/shoes?new=1">
                See new arrivals
              </Link>
            }
          />
        ) : (
          <ul className="sf-preorders">
            {details.map((a) => (
              <li key={a.slug} id={a.slug} className="sf-preorder">
                <Link
                  href={productHref(a.slug)}
                  className="sf-preorder-img"
                  aria-label={`${a.brand.name} ${a.name}: details`}
                >
                  <ShoeImage img={a.image} alt={`${a.brand.name} ${a.name}`} sizes="(min-width: 768px) 280px, 100vw" />
                </Link>
                <div className="sf-preorder-body">
                  <div>
                    <p className="sf-card-brand">{a.brand.name}</p>
                    <h3>
                      <Link href={productHref(a.slug)}>{a.name}</Link>
                    </h3>
                    <Price price={a.price_paisa} compareAt={a.compare_at_paisa} className="sf-price" />
                  </div>
                  {a.release_date && <Countdown date={a.release_date} />}
                  <PreorderForm slug={a.slug} name={`${a.brand.name} ${a.name}`} colourways={a.colourways} />
                </div>
              </li>
            ))}
          </ul>
        )}
      </section>
      <div style={{ display: "flex", flexWrap: "wrap", gap: 12 }}>
        {wa && (
          <a className="ps-btn ps-btn--ghost ps-btn--lg" href={wa} target="_blank" rel="noopener noreferrer">
            <MessageCircle size={18} aria-hidden /> Ask on WhatsApp
            <span className="sf-visually-hidden"> (opens in a new tab)</span>
          </a>
        )}
        {s.shop_phone && (
          <a className="ps-btn ps-btn--ghost ps-btn--lg" href={telHref(s.shop_phone)}>
            <Phone size={18} aria-hidden /> Call {s.shop_phone}
          </a>
        )}
      </div>
    </InfoPage>
  );
}
