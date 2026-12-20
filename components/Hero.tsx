"use client";

/** Home hero: one featured shoe at a time (slides become admin-managed in Phase 4). No autoplay: dots and swipe. */
import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { useState } from "react";

import { GENDER_LABEL } from "@/lib/format";
import { productHref } from "@/lib/site";
import type { ArticleCard } from "@/lib/types";

import { Price } from "./Price";
import { ShoeImage } from "./ShoeImage";
import { useSwipe } from "@/lib/useSwipe";

export function Hero({ slides }: { slides: ArticleCard[] }) {
  const [i, setI] = useState(0);
  // which way the last change went (+1 next, -1 back): the new picture slides in from that side. 0 = first paint, no motion.
  const [dir, setDir] = useState(0);
  const s = slides[i];
  const go = (n: number, d: number) => {
    setDir(d);
    setI((n + slides.length) % slides.length);
  };
  // swipe: the picture follows the finger, a flick or a third of the width changes slide (lib/useSwipe.ts)
  const swipe = useSwipe<HTMLDivElement>({
    onSwipe: (d) => go(i - d, -d),
    dirs: slides.length > 1 ? [1, -1] : [],
    share: 0.3,
    finish: "snap",
  });
  if (!s) return null;

  return (
    <section
      className="sf-hero sf-wrap"
      aria-roledescription="carousel"
      aria-label="Featured shoes"
      data-dir={dir || undefined}
      style={dir ? ({ "--dir": dir } as React.CSSProperties) : undefined}
    >
      <div
        ref={swipe}
        className="sf-hero-slide"
        aria-roledescription="slide"
        aria-label={`${i + 1} of ${slides.length}`}
      >
        <div className="sf-hero-copy">
          <h2 className="ps-display" aria-live="polite">
            {s.name}
          </h2>
          <p className="sf-meta">
            {s.brand.name} · {s.category.name} · {GENDER_LABEL[s.gender] ?? s.gender}
          </p>
          <Price price={s.price_paisa} compareAt={s.compare_at_paisa} className="sf-price sf-hero-price" />
          <p className="sf-lede">
            Genuine pairs, checked by hand. Order online and we&apos;ll call you to confirm your size.
          </p>
          <div className="sf-hero-cta">
            <Link href={productHref(s.slug)} className="ps-btn ps-btn--accent ps-btn--lg">
              Shop now <ArrowRight size={18} aria-hidden />
            </Link>
            <Link href="/shoes" className="ps-btn ps-btn--ghost ps-btn--lg">
              All shoes
            </Link>
          </div>
        </div>
        <div className="sf-hero-art">
          <span className="sf-hero-word" aria-hidden>
            {s.category.name}
          </span>
          <div className="sf-hero-shoe">
            <ShoeImage
              key={s.slug}
              img={s.image}
              alt={`${s.brand.name} ${s.name}`}
              priority={i === 0}
              sizes="(min-width: 1280px) 700px, (min-width: 900px) 55vw, 100vw"
            />
          </div>
        </div>
      </div>
      {slides.length > 1 && (
        <div className="sf-hero-nav" role="group" aria-label="Choose a featured shoe">
          {slides.map((sl, n) => (
            <button
              key={sl.slug}
              type="button"
              className="sf-dot-btn"
              aria-current={n === i}
              aria-label={`Show ${sl.brand.name} ${sl.name}`}
              onClick={() => go(n, n > i ? 1 : -1)}
            >
              <span />
            </button>
          ))}
        </div>
      )}
    </section>
  );
}
