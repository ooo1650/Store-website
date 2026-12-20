"use client";

import { AlertTriangle, MessageCircle, Phone, Ruler, ShoppingBag } from "lucide-react";
import Image from "next/image";
import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { createPortal } from "react-dom";

import { Countdown } from "@/components/Countdown";
import { Overlay } from "@/components/Overlay";
import { PreorderForm } from "@/components/PreorderForm";
import { Price } from "@/components/Price";
import { SizeChartTable } from "@/components/SizeChartTable";
import { useCart } from "@/lib/cart";
import { sizeName, telHref, whatsappHref } from "@/lib/format";
import { productHref } from "@/lib/site";
import type { ArticleDetail, Colourway } from "@/lib/types";
import { Gallery } from "./Gallery";
import { SizePicker } from "./SizePicker";
import { useLiveArticle } from "./useLiveArticle";

/** a: the shoe as built into the static page; path: the URL slug (/shoes/<path>), used to fetch it live. */
export type Props = { a: Omit<ArticleDetail, "related">; path: string; phone: string };

const noop = () => () => {};

export function firstColour(a: Props["a"]): number {
  const i = a.colourways.findIndex((c) => c.slug === a.selected_colourway);
  if (i >= 0) return i;
  const inStock = a.colourways.findIndex((c) => c.availability !== "sold_out");
  return inStock >= 0 ? inStock : 0;
}

export function ProductView({ a: built, path, phone }: Props) {
  const { a, state } = useLiveArticle(built, path);
  const [ci, setCi] = useState(() => firstColour(built));
  const cw: Colourway | undefined = a.colourways[ci] ?? a.colourways[0];
  const [variantId, setVariantId] = useState<number | null>(null);
  const [needSize, setNeedSize] = useState(false);
  const [guide, setGuide] = useState(false);
  const [msg, setMsg] = useState<string | null>(null);
  const cart = useCart();
  const sizesRef = useRef<HTMLDivElement>(null);
  // the sticky bar on phones only shows while the main Add to bag button is off screen, so there is never two
  const mainCta = useRef<HTMLButtonElement>(null);
  const [ctaInView, setCtaInView] = useState(false);
  // the bar is fixed to the screen, so it lives in <body>, outside the page that stretches (components/Elastic.tsx)
  const mounted = useSyncExternalStore(
    noop,
    () => true,
    () => false,
  );
  useEffect(() => {
    const el = mainCta.current;
    if (!el || typeof IntersectionObserver === "undefined") return;
    const io = new IntersectionObserver(([e]) => setCtaInView(e.isIntersecting), { threshold: 0.5 });
    io.observe(el);
    return () => io.disconnect();
  }, [a.orderable]);

  const size = cw?.sizes.find((s) => s.variant_id === variantId) ?? null;
  const name = `${a.brand.name} ${a.name}`;
  const gone = state === "gone";
  const allOut = gone || !cw || cw.sizes.every((s) => s.availability === "sold_out");

  const pickColour = (i: number) => {
    const next = a.colourways[i];
    const label = size?.size_label;
    setCi(i);
    const same = next.sizes.find((s) => s.size_label === label && s.availability !== "sold_out");
    setVariantId(same ? same.variant_id : null);
    window.history.replaceState(null, "", productHref(a.slug, i === 0 ? null : next.slug));
  };

  const addToBag = () => {
    if (!cw) return;
    if (!size) {
      setNeedSize(true);
      sizesRef.current?.querySelector<HTMLElement>('[tabindex="0"]')?.focus();
      return;
    }
    const img = cw.images[0];
    const res = cart.add({
      variantId: size.variant_id,
      slug: a.slug,
      colourSlug: cw.slug,
      name: a.name,
      brand: a.brand.name,
      colour: cw.name,
      sizeSystem: size.size_system,
      sizeLabel: size.size_label,
      pricePaisa: cw.price_paisa,
      image: img ? { src: img.w800, alt: img.alt || `${name} in ${cw.name}` } : null,
    });
    if (res.ok) {
      setMsg(null);
      cart.setOpen(true);
    } else setMsg(res.message ?? "Couldn't add this pair.");
  };

  const wa = whatsappHref(phone, `Hello! I'd like to pre-order the ${name}${cw ? ` (${cw.name})` : ""}. My size is: `);
  const cta = a.orderable ? (allOut ? "Sold out" : "Add to bag") : "Coming soon";

  return (
    <>
      <div className="sf-pdp">
        {cw && <Gallery key={cw.id} images={cw.images} name={`${name} in ${cw.name}`} />}

        <div className="sf-buy">
          <div style={{ display: "grid", gap: 8 }}>
            <h1 className="ps-display">{a.name}</h1>
            <p className="sf-meta">
              {a.brand.name} · {a.category.name}
            </p>
            {cw && <Price price={cw.price_paisa} compareAt={cw.compare_at_paisa} className="sf-buy-price" />}
            <p className="sf-small sf-muted">Delivery is added at checkout. Pay on delivery or online.</p>
            {gone && (
              <p className="sf-alert sf-alert--warn" role="status">
                <AlertTriangle size={18} aria-hidden /> This shoe is no longer on the website. Call us to ask about it.
              </p>
            )}
            {state === "offline" && (
              <p className="sf-small sf-muted" role="status">
                Couldn&apos;t check live stock. Sizes may have changed; we confirm every order by phone.
              </p>
            )}
          </div>

          {a.colourways.length > 0 && (
            <div>
              <p className="sf-group-label" id="colour-label">
                Colour <span>{cw?.name}</span>
              </p>
              <ul className="sf-swatches" aria-labelledby="colour-label">
                {a.colourways.map((c, i) => (
                  <li key={c.id}>
                    <a
                      href={productHref(a.slug, i === 0 ? null : c.slug)}
                      className="sf-swatch"
                      aria-current={i === ci}
                      aria-label={`${c.name}${c.availability === "sold_out" ? ", sold out" : ""}`}
                      onClick={(e) => {
                        e.preventDefault();
                        pickColour(i);
                      }}
                    >
                      {c.images[0] ? (
                        <Image src={c.images[0].w800} alt="" fill sizes="64px" />
                      ) : (
                        <span className="sf-swatch-fill" style={{ background: c.swatch_hexes[0] ?? "#ccc" }} />
                      )}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {a.orderable && cw && (
            <div>
              <div className="sf-group-label">
                <span id="size-label" style={{ fontWeight: 600, color: "var(--ps-ink)" }}>
                  Size {cw.sizes[0] ? `(${sizeName(cw.sizes[0].size_system, "").trim()})` : ""}
                </span>
                <button type="button" className="sf-text-btn" onClick={() => setGuide(true)}>
                  <Ruler size={16} aria-hidden /> Size guide
                </button>
              </div>
              <SizePicker
                sizes={cw.sizes}
                value={variantId}
                groupRef={sizesRef}
                invalid={needSize}
                onChange={(id) => {
                  setVariantId(id);
                  setNeedSize(false);
                  setMsg(null);
                }}
              />
              <p
                className={`sf-size-note${size?.availability === "low" ? " sf-size-note--low" : ""}`}
                aria-live="polite"
                id="size-note"
              >
                {needSize ? (
                  <span style={{ color: "var(--ps-danger)", fontWeight: 600 }}>Pick your size first.</span>
                ) : size?.availability === "low" ? (
                  <>
                    <AlertTriangle size={16} aria-hidden /> Only a few left in {size.size_label}
                  </>
                ) : size ? (
                  `Size ${size.size_label} is in stock.`
                ) : allOut ? (
                  "This colour is sold out. Try another colour or call us."
                ) : (
                  ""
                )}
              </p>
            </div>
          )}

          <div className="sf-buy-actions">
            {a.orderable ? (
              <button
                ref={mainCta}
                type="button"
                className="ps-btn ps-btn--accent ps-btn--lg ps-btn--block"
                onClick={addToBag}
                disabled={allOut}
                aria-describedby="size-note"
              >
                <ShoppingBag size={20} aria-hidden /> {cta}
              </button>
            ) : (
              <>
                <div className="sf-alert sf-alert--warn">
                  <AlertTriangle size={18} aria-hidden />
                  <p>Not in the shop yet. Reserve your size free and we&apos;ll call you when it lands.</p>
                </div>
                {a.release_date && <Countdown date={a.release_date} />}
                <PreorderForm
                  slug={a.slug}
                  name={name}
                  colourways={a.colourways}
                  initialColour={cw?.slug}
                  key={cw?.slug}
                />
                {wa && (
                  <a className="ps-btn ps-btn--ghost ps-btn--block" href={wa} target="_blank" rel="noopener noreferrer">
                    <MessageCircle size={20} aria-hidden /> Ask on WhatsApp
                    <span className="sf-visually-hidden"> (opens in a new tab)</span>
                  </a>
                )}
              </>
            )}
            {phone && (
              <a className="ps-btn ps-btn--ghost ps-btn--block" href={telHref(phone)}>
                <Phone size={18} aria-hidden /> Call to order: {phone}
              </a>
            )}
            {msg && (
              <p role="alert" className="sf-small" style={{ color: "var(--ps-danger)" }}>
                {msg}
              </p>
            )}
          </div>
        </div>
      </div>

      {mounted &&
        a.orderable &&
        cw &&
        createPortal(
          <div
            className="sf-buybar"
            role="region"
            aria-label="Add to bag"
            data-state={ctaInView ? "hidden" : "shown"}
            inert={ctaInView}
          >
            <div className="sf-buybar-info">
              <Price price={cw.price_paisa} compareAt={cw.compare_at_paisa} />
              <span>{size ? `${cw.name} · Size ${size.size_label}` : allOut ? "Sold out" : "Pick a size"}</span>
            </div>
            <button type="button" className="ps-btn ps-btn--accent ps-btn--lg" onClick={addToBag} disabled={allOut}>
              <ShoppingBag size={18} aria-hidden /> {allOut ? "Sold out" : "Add to bag"}
            </button>
          </div>,
          document.body,
        )}

      <Overlay open={guide} onClose={() => setGuide(false)} title="Size guide" side="center">
        <SizeChartTable initialBrand={a.brand.name} />
      </Overlay>
    </>
  );
}
