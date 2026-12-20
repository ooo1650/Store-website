"use client";

import { useEffect, useState } from "react";

import { ErrorState } from "@/components/States";
import { publicFetch } from "@/lib/public-client";
import type { CheckoutOptions } from "@/lib/types";

import { CheckoutForm } from "./CheckoutForm";

/** Checkout options (delivery charges, payment methods, coupons on/off) are baked into the static page, then
 *  refreshed from the API on load so a change in Settings applies before the next website build. The server
 *  recalculates every charge when the order is placed anyway. */
export function LiveCheckout({ built }: { built: CheckoutOptions | null }) {
  const [options, setOptions] = useState(built);
  const [failed, setFailed] = useState(false);
  useEffect(() => {
    let alive = true;
    publicFetch<CheckoutOptions>("/api/public/checkout/options/")
      .then((o) => alive && setOptions(o))
      .catch(() => alive && setFailed(true));
    return () => {
      alive = false;
    };
  }, []);

  if (options) return <CheckoutForm options={options} />;
  if (!failed)
    return <div className="ps-skeleton" style={{ height: 320 }} aria-busy="true" aria-label="Loading checkout" />;
  return (
    <div style={{ marginTop: 24 }}>
      <ErrorState
        text="Couldn't load checkout."
        action={
          <a className="ps-btn" href="/checkout">
            Retry
          </a>
        }
      />
    </div>
  );
}
