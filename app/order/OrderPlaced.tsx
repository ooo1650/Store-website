"use client";

import { AlertTriangle, CheckCircle2, Clock, Phone } from "lucide-react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { useEffect, useState } from "react";

import { OrderStatus } from "@/components/OrderStatus";
import { TrackForm } from "@/components/TrackForm";
import { type PayResult, payResultFrom } from "@/lib/esewa";
import { telHref } from "@/lib/format";
import { publicFetch } from "@/lib/public-client";
import type { PublicOrder } from "@/lib/types";

import { orderNumberFrom } from "@/lib/order-link";
import { ORDER_KEY } from "@/lib/storage-keys";

type Saved = { order: PublicOrder; phone: string; proofFailed?: boolean };

export function OrderPlaced({ callHours, shopPhone }: { callHours: number; shopPhone: string }) {
  const params = useSearchParams();
  const number = orderNumberFrom(params.get("n"));
  const pay = payResultFrom(params.get("pay"));
  const [saved, setSaved] = useState<Saved | null | undefined>(undefined);
  useEffect(() => {
    let s: Saved | null = null;
    try {
      const raw = window.sessionStorage.getItem(ORDER_KEY(number));
      s = raw ? JSON.parse(raw) : null;
    } catch {
      s = null;
    }
    setSaved(s);
    if (!s || !pay) return;
    // Back from eSewa: the saved copy is from before payment. Fetch the order as it is now.
    const q = new URLSearchParams({ number, phone: s.phone });
    publicFetch<PublicOrder>(`/api/public/orders/track/?${q}`)
      .then((order) => {
        const next = { ...s, order, proofFailed: false };
        setSaved(next);
        try {
          window.sessionStorage.setItem(ORDER_KEY(number), JSON.stringify(next));
        } catch {
          /* storage blocked: fine, the page already shows it */
        }
      })
      .catch(() => undefined);
  }, [number, pay]);

  if (saved === undefined)
    return <div className="ps-skeleton" style={{ height: 240 }} aria-busy="true" aria-label="Loading your order" />;
  if (!saved) {
    return (
      <div style={{ display: "grid", gap: 24 }}>
        {pay && <PayBanner pay={pay} />}
        <header className="sf-page-head">
          <h1 className="ps-display">Check your order</h1>
          <p className="sf-meta">Order {number}</p>
          <p className="sf-lede">Enter the mobile number you ordered with to see where it is.</p>
        </header>
        <TrackForm initialNumber={number} />
      </div>
    );
  }
  const o = saved.order;
  return (
    <div style={{ display: "grid", gap: 32, paddingTop: 24 }}>
      <section className="sf-done" aria-labelledby="h-done">
        <h1 id="h-done" className="ps-display">
          We&apos;ve got it
        </h1>
        <p className="sf-done-thanks">Order placed. Thank you, {o.first_name}.</p>
        <p className="sf-order-no">{o.number}</p>
        <p>
          We will call you on {o.phone_masked} to confirm within {callHours} {callHours === 1 ? "hour" : "hours"} (shop
          hours). Your pairs are held for you until then. Keep your order number to track it.
        </p>
        <div style={{ display: "flex", flexWrap: "wrap", gap: 12 }}>
          <Link
            href="/shoes"
            className="ps-btn"
            style={{ background: "var(--ps-paper)", color: "var(--ps-ink)", borderColor: "var(--ps-paper)" }}
          >
            Keep shopping
          </Link>
          {shopPhone && (
            <a
              href={telHref(shopPhone)}
              className="ps-btn"
              style={{ background: "transparent", color: "var(--ps-paper)", borderColor: "#6b6a70" }}
            >
              <Phone size={18} aria-hidden /> {shopPhone}
            </a>
          )}
        </div>
      </section>
      {pay && <PayBanner pay={pay} />}
      {saved.proofFailed && (
        <p className="sf-alert sf-alert--warn" role="alert">
          <AlertTriangle size={18} aria-hidden /> Your order is placed, but the screenshot didn&apos;t upload. Try again
          below.
        </p>
      )}
      {/* keyed on the fetched state: after eSewa the fresh order must replace the copy saved at checkout */}
      <OrderStatus key={`${o.status}:${o.payment_status}`} initial={o} phone={saved.phone} />
      <p className="sf-small sf-muted">
        Track it any time at <Link href="/track">Track your order</Link> with your order number and mobile number.
      </p>
    </div>
  );
}

/** What eSewa said, as the API reported it on the way back (pay=paid|pending|failed). */
function PayBanner({ pay }: { pay: PayResult }) {
  if (pay === "paid")
    return (
      <p className="sf-alert sf-alert--ok" role="status">
        <CheckCircle2 size={18} aria-hidden /> Payment received with eSewa. Thank you! We&apos;ll call you to confirm
        delivery.
      </p>
    );
  if (pay === "pending")
    return (
      <p className="sf-alert sf-alert--warn" role="status">
        <Clock size={18} aria-hidden /> eSewa hasn&apos;t confirmed your payment yet. We keep checking; if money left
        your account, don&apos;t pay again. Call the shop if it isn&apos;t marked paid within an hour.
      </p>
    );
  return (
    <p className="sf-alert sf-alert--warn" role="alert">
      <AlertTriangle size={18} aria-hidden /> The eSewa payment didn&apos;t go through. Your order is still placed: try
      again with the button below, or call the shop.
    </p>
  );
}
