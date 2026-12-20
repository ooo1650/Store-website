"use client";

/** Admin-managed hero (Phase 4). Photo slides with headline, subtext and a button; light/dark text per slide.
 *  Fixed 12:5 (desktop) / 4:5 (phone) frame, so no layout shift. No autoplay: arrows-free dots and swipe. */
import { ArrowRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";

import type { Slide } from "@/lib/types";
import { useSwipe } from "@/lib/useSwipe";

export function SlideHero({ slides }: { slides: Slide[] }) {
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
  if (!s?.image) return null;
  // A slide made in Poster Studio already has its words in the picture: show it whole (12:5 everywhere), clickable.
  const pictureOnly = !s.headline && !s.subtext && !s.button_text;
  return (
    <section
      className="sf-hero sf-wrap"
      aria-roledescription="carousel"
      aria-label="Highlights"
      data-dir={dir || undefined}
      style={dir ? ({ "--dir": dir } as React.CSSProperties) : undefined}
    >
      <div
        ref={swipe}
        className={pictureOnly ? "sf-slide sf-slide--picture" : `sf-slide sf-slide--${s.text_tone}`}
        aria-roledescription="slide"
        aria-label={`${i + 1} of ${slides.length}`}
      >
        <Image
          key={s.id}
          src={s.image.w800}
          alt={s.image.alt || s.headline || ""}
          fill
          priority={i === 0}
          sizes="(min-width: 1280px) 1232px, 100vw"
          className={pictureOnly ? "sf-slide-img sf-slide-img--contain" : "sf-slide-img"}
        />
        {!pictureOnly && (
          <div className="sf-slide-copy">
            {s.headline && (
              <h2 className="ps-display" aria-live="polite">
                {s.headline}
              </h2>
            )}
            {s.subtext && <p className="sf-lede">{s.subtext}</p>}
            {s.href && s.button_text && (
              <Link href={s.href} className="ps-btn ps-btn--accent ps-btn--lg">
                {s.button_text} <ArrowRight size={18} aria-hidden />
              </Link>
            )}
          </div>
        )}
        {pictureOnly && s.href && <Link href={s.href} className="sf-slide-hit" aria-label={s.image.alt || "Open"} />}
      </div>
      {slides.length > 1 && (
        <div className="sf-hero-nav" role="group" aria-label="Choose a highlight">
          {slides.map((sl, n) => (
            <button
              key={sl.id}
              type="button"
              className="sf-dot-btn"
              aria-current={n === i}
              aria-label={`Show ${sl.headline || `highlight ${n + 1}`}`}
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
