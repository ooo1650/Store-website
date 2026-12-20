import type { Metadata } from "next";

import { attempt, getCheckoutOptions } from "@/lib/api";

import { LiveCheckout } from "./LiveCheckout";

export const metadata: Metadata = { title: "Checkout", robots: { index: false, follow: false } };

export default async function CheckoutPage() {
  const opts = await attempt(getCheckoutOptions());
  return (
    <div className="sf-wrap">
      <header className="sf-page-head">
        <h1 className="ps-display">Checkout</h1>
        <p className="sf-meta">One page, no account needed.</p>
      </header>
      {/* min-height: loading → empty bag → form never pulls the footer into view (no layout shift) */}
      <div style={{ minHeight: "100dvh" }}>
        <LiveCheckout built={opts.data} />
      </div>
    </div>
  );
}
