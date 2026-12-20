"use client";

import { Check, X } from "lucide-react";
import Image from "next/image";
import { useState } from "react";

import { dateTime, rs } from "@/lib/format";
import type { PublicOrder } from "@/lib/types";

import { PayOnline } from "./PayOnline";
import { ProofUpload } from "./ProofUpload";

/** Order details as the customer sees them: timeline, items, totals, payment (eSewa button or screenshot upload). */
export function OrderStatus({ initial, phone }: { initial: PublicOrder; phone: string | null }) {
  const [o, setO] = useState(initial);
  const cancelled = o.status === "cancelled" || o.status === "returned";
  return (
    <div className="sf-two">
      <section className="sf-form-card" aria-labelledby="h-progress">
        <h2 id="h-progress">Progress</h2>
        <ol className="sf-timeline">
          {o.timeline.map((t) => {
            const bad = t.status === "cancelled" || t.status === "returned";
            return (
              <li key={t.status} data-done={t.done}>
                <span className="sf-tl-dot" aria-hidden>
                  {t.done ? bad ? <X size={14} /> : <Check size={14} /> : null}
                </span>
                <div>
                  <b>{t.label}</b>
                  <small>{t.at ? dateTime(t.at) : cancelled ? "" : "Not yet"}</small>
                  <span className="sf-visually-hidden">{t.done ? ", done" : ", not yet"}</span>
                </div>
              </li>
            );
          })}
        </ol>
        {o.payment.needs_proof && (
          <div className="sf-payto">
            <p>{o.payment.instructions}</p>
            {o.payment.proofs_uploaded > 0 && (
              <p className="sf-small">
                <b>Screenshots received: {o.payment.proofs_uploaded}</b>
              </p>
            )}
            {o.payment.can_upload_proof && phone && <ProofUpload number={o.number} phone={phone} onDone={setO} />}
          </div>
        )}
        {(o.courier_name || o.tracking_number) && (
          <p className="sf-small">
            <b>
              {o.status === "out_for_delivery" ? "On its way with" : "Delivering with"}{" "}
              {o.courier_name || "our courier"}
            </b>
            {o.tracking_number && <> · tracking number {o.tracking_number}</>}
          </p>
        )}
        {o.payment.online && o.payment.checking && (
          <p className="sf-small">
            <b>We&apos;re waiting for eSewa to confirm your payment.</b> This page updates when it does; no need to pay
            again.
          </p>
        )}
        {o.payment.online && o.payment.can_pay_online && !o.payment.checking && phone ? (
          <PayOnline number={o.number} phone={phone} instructions={o.payment.instructions} />
        ) : (
          !o.payment.needs_proof && <p className="sf-small sf-muted">{o.payment.instructions}</p>
        )}
      </section>
      <section className="sf-summary" aria-labelledby="h-items">
        <h2 id="h-items">Your order</h2>
        <ul className="sf-summary-lines">
          {o.items.map((it, n) => (
            <li key={n} className="sf-summary-line">
              <span className="sf-bag-thumb">
                {(it.image?.w800 || it.image?.w400) && (
                  <Image
                    src={(it.image.w800 || it.image.w400)!}
                    alt={it.image.alt || it.article_name}
                    fill
                    sizes="56px"
                  />
                )}
              </span>
              <span>
                {it.brand_name} {it.article_name}
                <br />
                <span className="sf-muted">
                  {it.colour_name} · Size {it.size_label} · ×{it.qty}
                </span>
              </span>
              <b>{rs(it.line_total_paisa)}</b>
            </li>
          ))}
        </ul>
        <div className="sf-sum">
          <div>
            <span>Subtotal</span>
            <span>{rs(o.subtotal_paisa)}</span>
          </div>
          <div>
            <span>Delivery ({o.zone_label})</span>
            <span>{o.delivery_paisa ? rs(o.delivery_paisa) : "Free"}</span>
          </div>
          {o.discount_paisa > 0 && (
            <div>
              <span>Discount</span>
              <span>−{rs(o.discount_paisa)}</span>
            </div>
          )}
          <div className="sf-sum-total">
            <span>Total</span>
            <span>{rs(o.total_paisa)}</span>
          </div>
        </div>
        <p className="sf-small sf-muted">
          {o.payment_method_label} · {o.payment_status_label} · Delivering to {o.city}, {o.district} · {o.first_name},{" "}
          {o.phone_masked}
        </p>
      </section>
    </div>
  );
}
