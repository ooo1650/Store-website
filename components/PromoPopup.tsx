"use client";

/** At most ONE pop-up per page view: the highest-priority live one for this page that the visitor hasn't closed.
 *  Never on checkout / order / tracking, never while the bag is open. Esc, the X, the backdrop or the button close it,
 *  and closing is remembered (localStorage; "every visit" uses sessionStorage). Focus is trapped while open. */
import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

import { useCart } from "@/lib/cart";
import { pickPopup, popupKey, type SeenStore } from "@/lib/promotions";
import type { PopupItem } from "@/lib/types";

import { Overlay } from "./Overlay";
import { ShoeImage } from "./ShoeImage";

function store(): SeenStore {
  const safe = (fn: () => string | null) => {
    try {
      return fn();
    } catch {
      return null;
    }
  };
  return { get: (k) => safe(() => localStorage.getItem(k)), session: (k) => safe(() => sessionStorage.getItem(k)) };
}

export function PromoPopup({ popups }: { popups: PopupItem[] }) {
  const path = usePathname();
  const cart = useCart();
  const [shown, setShown] = useState<PopupItem | null>(null);
  // closing keeps the pop-up's content while Overlay plays its exit
  const [dismissed, setDismissed] = useState(false);

  useEffect(() => {
    setShown(null);
    setDismissed(false);
    if (!popups.length) return;
    const candidate = pickPopup(popups, path, Date.now(), store());
    if (!candidate) return;
    const t = setTimeout(
      () => {
        // re-check at the moment of showing: schedule, page and "already closed in another tab"
        if (pickPopup([candidate], window.location.pathname, Date.now(), store())) setShown(candidate);
      },
      Math.max(0, candidate.delay_seconds) * 1000,
    );
    return () => clearTimeout(t);
  }, [popups, path]);

  const close = () => {
    if (!shown) return;
    try {
      const key = popupKey(shown);
      if (shown.frequency === "every_visit") sessionStorage.setItem(key, String(Date.now()));
      else localStorage.setItem(key, String(Date.now()));
    } catch {
      /* private mode: it may show again, that's all */
    }
    setDismissed(true);
  };

  const open = !!shown && !dismissed && !cart.open;
  if (!shown) return null;
  return (
    <Overlay open={open} onClose={close} title={shown.title} side="center" hideTitle bare>
      <div className={`sf-popup${shown.image ? " sf-popup--image" : ""}`}>
        {shown.image && (
          <div className="sf-popup-img">
            <ShoeImage img={shown.image} alt={shown.image.alt || ""} sizes="(min-width: 720px) 360px, 90vw" />
          </div>
        )}
        <div className="sf-popup-copy">
          <p className="ps-display sf-popup-title" aria-hidden>
            {shown.title}
          </p>
          {shown.text && <p>{shown.text}</p>}
          <div className="sf-popup-cta">
            {shown.href ? (
              <Link href={shown.href} className="ps-btn ps-btn--accent ps-btn--lg" onClick={close} data-autofocus>
                {shown.button_text || "Shop now"} <ArrowRight size={18} aria-hidden />
              </Link>
            ) : null}
            <button
              type="button"
              className="ps-btn ps-btn--ghost"
              onClick={close}
              data-autofocus={shown.href ? undefined : true}
            >
              No thanks
            </button>
          </div>
        </div>
      </div>
    </Overlay>
  );
}
