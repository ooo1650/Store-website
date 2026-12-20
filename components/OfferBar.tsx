"use client";

/** Thin announcement bar above the header. Server renders the bar live at render time (no layout shift on load);
 *  the browser re-checks every 30 s so a scheduled bar switches on/off at the right minute even on a cached page. */
import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { useEffect, useState } from "react";

import { pickBar } from "@/lib/promotions";
import type { BannerItem } from "@/lib/types";

export function OfferBar({ bars, renderedAt }: { bars: BannerItem[]; renderedAt: number }) {
  const [now, setNow] = useState(renderedAt);
  useEffect(() => {
    setNow(Date.now());
    const t = setInterval(() => setNow(Date.now()), 30_000);
    return () => clearInterval(t);
  }, []);
  const bar = pickBar(bars, now);
  if (!bar) return null;
  const body = (
    <>
      <b>{bar.title}</b>
      {bar.text && <span className="sf-offerbar-text">{bar.text}</span>}
      {bar.href && (
        <span className="sf-offerbar-cta">
          <span className="sf-offerbar-cta-label">{bar.button_text || "Shop now"}</span>{" "}
          <ArrowRight size={16} aria-hidden />
        </span>
      )}
    </>
  );
  return (
    <aside className={`sf-offerbar sf-offerbar--${bar.tone}`} aria-label="Offer">
      {bar.href ? (
        <Link href={bar.href} className="sf-offerbar-inner">
          {body}
        </Link>
      ) : (
        <div className="sf-offerbar-inner">{body}</div>
      )}
    </aside>
  );
}
