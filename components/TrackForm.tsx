"use client";

import { Search } from "lucide-react";
import { type FormEvent, useState } from "react";

import { normalisePhone } from "@/lib/format";
import { PublicApiError, publicFetch } from "@/lib/public-client";
import type { PublicOrder } from "@/lib/types";

import { OrderStatus } from "./OrderStatus";

export function TrackForm({ initialNumber = "" }: { initialNumber?: string }) {
  const [number, setNumber] = useState(initialNumber);
  const [phone, setPhone] = useState("");
  const [err, setErr] = useState<{ number?: string; phone?: string; form?: string }>({});
  const [busy, setBusy] = useState(false);
  const [found, setFound] = useState<{ order: PublicOrder; phone: string } | null>(null);

  const submit = async (e: FormEvent) => {
    e.preventDefault();
    const n = number.trim().toUpperCase();
    const p = normalisePhone(phone);
    const errs: typeof err = {};
    if (!/^PS-\d{4}-\d{4,}$/.test(n)) errs.number = "Order numbers look like PS-2612-0001.";
    if (!p) errs.phone = "Enter the 10-digit mobile number you ordered with.";
    setErr(errs);
    if (errs.number || errs.phone) return;
    setBusy(true);
    try {
      const order = await publicFetch<PublicOrder>(
        `/api/public/orders/track/?number=${encodeURIComponent(n)}&phone=${p}`,
      );
      setFound({ order, phone: p! });
    } catch (e2) {
      setFound(null);
      setErr({ form: e2 instanceof PublicApiError ? e2.message : "Couldn't check right now. Try again." });
    } finally {
      setBusy(false);
    }
  };

  return (
    <div style={{ display: "grid", gap: 32 }}>
      <form className="sf-form-card" onSubmit={submit} noValidate style={{ maxWidth: 640 }} aria-label="Track an order">
        <div className="sf-fields sf-fields--2">
          <div className="sf-field">
            <label htmlFor="t-number">Order number</label>
            <input
              id="t-number"
              className="ps-input"
              placeholder="PS-2612-0001"
              autoCapitalize="characters"
              value={number}
              onChange={(e) => setNumber(e.target.value)}
              aria-invalid={!!err.number || undefined}
              aria-describedby={err.number ? "t-number-err" : undefined}
            />
            {err.number && (
              <span id="t-number-err" className="sf-err">
                {err.number}
              </span>
            )}
          </div>
          <div className="sf-field">
            <label htmlFor="t-phone">Mobile number</label>
            <input
              id="t-phone"
              className="ps-input"
              type="tel"
              inputMode="tel"
              placeholder="98XXXXXXXX"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              aria-invalid={!!err.phone || undefined}
              aria-describedby={err.phone ? "t-phone-err" : undefined}
            />
            {err.phone && (
              <span id="t-phone-err" className="sf-err">
                {err.phone}
              </span>
            )}
          </div>
        </div>
        {err.form && (
          <p className="sf-alert" role="alert">
            {err.form}
          </p>
        )}
        <button className="ps-btn ps-btn--lg" type="submit" disabled={busy}>
          <Search size={18} aria-hidden /> {busy ? "Checking…" : "Track order"}
        </button>
      </form>
      {found && (
        <section aria-live="polite" aria-labelledby="h-found" style={{ display: "grid", gap: 16 }}>
          <h2 id="h-found" className="ps-display" style={{ fontSize: "var(--ps-display-sm)" }}>
            {found.order.number}: {found.order.status_label}
          </h2>
          <OrderStatus key={found.order.number} initial={found.order} phone={found.phone} />
        </section>
      )}
    </div>
  );
}
