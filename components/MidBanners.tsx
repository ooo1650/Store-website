/** Mid-page banners from Admin → Website. Wide picture banners keep a fixed 12:5 frame (no layout shift). */
import { ArrowRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

import type { BannerItem } from "@/lib/types";

export function MidBanners({ banners }: { banners: BannerItem[] }) {
  return (
    <>
      {banners.map((b) => (
        <section key={b.id} className="sf-wrap sf-section" aria-label={b.title}>
          {b.image ? (
            <div className="sf-banner-img">
              <Image src={b.image.w800} alt={b.image.alt || b.title} fill sizes="(min-width: 1280px) 1232px, 100vw" />
              {b.href && (
                <Link href={b.href} className="sf-slide-hit">
                  <span className="sf-visually-hidden">{b.button_text || b.title}</span>
                </Link>
              )}
            </div>
          ) : (
            <div className={`sf-offer sf-offer--${b.tone}`}>
              <h2 className="ps-display">{b.title}</h2>
              {b.text && <p>{b.text}</p>}
              {b.href && (
                <Link className="ps-btn ps-btn--lg" href={b.href}>
                  {b.button_text || "Shop now"} <ArrowRight size={18} aria-hidden />
                </Link>
              )}
            </div>
          )}
        </section>
      ))}
    </>
  );
}
