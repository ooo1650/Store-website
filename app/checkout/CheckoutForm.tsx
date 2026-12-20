"use client";

import { AlertTriangle, Lock, ShoppingBag } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { type FormEvent, useEffect, useMemo, useRef, useState } from "react";

import { PROOF_TYPES, proofProblem, uploadProof } from "@/components/ProofUpload";
import { useCart } from "@/lib/cart";
import { rs } from "@/lib/format";
import { payWithEsewa } from "@/lib/esewa";
import { DISTRICTS } from "@/lib/nepal";
import { PublicApiError, publicFetch } from "@/lib/public-client";
import { orderHref } from "@/lib/order-link";
import { ORDER_KEY, SAVED_CONTACT_KEY } from "@/lib/storage-keys";
import type { CheckoutOptions, PublicOrder } from "@/lib/types";

import { CouponBox } from "./CouponBox";
import {
  clearErrors,
  deliveryFor,
  EMPTY,
  type Errors,
  type Field,
  FIELDS,
  freeDeliveryGap,
  serverErrors,
  validate,
  type Values,
  withChange,
} from "./form";
import { useCoupon } from "./useCoupon";

export function CheckoutForm({ options }: { options: CheckoutOptions }) {
  const cart = useCart();
  const router = useRouter();
  const [v, setV] = useState<Values>(EMPTY);
  const [errors, setErrors] = useState<Errors>({});
  const [formError, setFormError] = useState<string | null>(null);
  const [notes, setNotes] = useState<string[]>([]);
  const [checking, setChecking] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [goingToPay, setGoingToPay] = useState(false);
  const [proof, setProof] = useState<File | null>(null);
  const [proofErr, setProofErr] = useState<string | null>(null);
  const hp = useRef<HTMLInputElement>(null);
  const formRef = useRef<HTMLFormElement>(null);

  // Restore the contact details saved on this device, and re-check the bag against the server.
  useEffect(() => {
    try {
      const saved = JSON.parse(window.localStorage.getItem(SAVED_CONTACT_KEY) ?? "null");
      if (saved && typeof saved === "object") setV((x) => ({ ...x, ...saved, payment_method: x.payment_method }));
    } catch {
      /* ignore */
    }
  }, []);
  const { recheck, ready } = cart;
  useEffect(() => {
    if (!ready) return;
    recheck()
      .then(setNotes)
      .catch(() => setNotes([]))
      .finally(() => setChecking(false));
  }, [ready, recheck]);

  const zone = options.zones.find((z) => z.value === v.zone);
  const method = options.payment_methods.find((m) => m.value === v.payment_method);
  const live = cart.lines.filter((l) => !l.unavailable);
  const blocked = cart.lines.some((l) => l.unavailable);
  const districts = useMemo(() => DISTRICTS[v.province] ?? [], [v.province]);
  const c = useCoupon(live, v.phone);
  const discount = c.coupon?.discount_paisa ?? 0;
  const freeOver = options.free_delivery_over_paisa ?? 0;
  const delivery = deliveryFor(zone?.charge_paisa ?? 0, cart.subtotal - discount, freeOver);
  const gap = freeDeliveryGap(cart.subtotal - discount, freeOver);
  const total = cart.subtotal + delivery - discount;
  const set = (k: Field) => (e: { target: { value: string } }) => {
    const value = e.target.value;
    setV((x) => withChange(x, k, value));
    setErrors((x) => clearErrors(x, k));
  };

  const focusFirstError = (errs: Errors) => {
    const first = FIELDS.find((k) => errs[k]);
    if (first) formRef.current?.querySelector<HTMLElement>(`[name="${first}"]`)?.focus();
  };

  const submit = async (e: FormEvent) => {
    e.preventDefault();
    setFormError(null);
    const errs = validate(v);
    if (method?.needs_proof && proof && proofProblem(proof)) setProofErr(proofProblem(proof));
    setErrors(errs);
    if (Object.keys(errs).length) {
      focusFirstError(errs);
      return;
    }
    if (!live.length || blocked) {
      setFormError(blocked ? "Remove the sold-out sizes from your bag first." : "Your bag is empty.");
      return;
    }

    setSubmitting(true);
    let order: PublicOrder;
    try {
      order = await publicFetch<PublicOrder>("/api/public/orders/", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          items: live.map((l) => ({ variant_id: l.variantId, qty: l.qty })),
          full_name: v.full_name.trim(),
          phone: v.phone,
          alt_phone: v.alt_phone.trim(),
          email: v.email.trim(),
          province: v.province,
          district: v.district,
          city: v.city.trim(),
          ward: v.ward.trim(),
          street: v.street.trim(),
          delivery_note: v.delivery_note.trim(),
          zone: v.zone,
          payment_method: v.payment_method,
          coupon_code: c.coupon?.code ?? "",
          website: hp.current?.value ?? "",
        }),
      });
    } catch (err) {
      setSubmitting(false);
      if (err instanceof PublicApiError) {
        const body = err.body as Record<string, unknown>;
        if (err.status === 400 && !body.detail) {
          const fieldErrs = serverErrors(body);
          setErrors(fieldErrs);
          focusFirstError(fieldErrs);
          setFormError(
            Object.keys(fieldErrs).length ? "Please check the highlighted fields." : "Please check your details.",
          );
          return;
        }
        if (body.code === "coupon") {
          c.reject(err.message);
          setFormError(`${err.message} Remove the coupon or try another to continue.`);
          return;
        }
        if (err.status === 409) {
          await recheck()
            .then(setNotes)
            .catch(() => undefined);
          setFormError(err.message || "Something in your bag just sold out.");
          return;
        }
        setFormError(err.message);
        return;
      }
      setFormError("Couldn't place the order. Try again, or call us.");
      return;
    }

    // The order exists now. Upload the screenshot if one was chosen; failure here is not fatal.
    let proofFailed = false;
    if (method?.needs_proof && proof && !proofProblem(proof)) {
      try {
        order = await uploadProof(order.number, v.phone, proof);
      } catch {
        proofFailed = true;
      }
    }
    try {
      const { full_name, phone, alt_phone, email, province, district, city, ward, street } = v;
      window.localStorage.setItem(
        SAVED_CONTACT_KEY,
        JSON.stringify({ full_name, phone, alt_phone, email, province, district, city, ward, street, zone: v.zone }),
      );
      window.sessionStorage.setItem(ORDER_KEY(order.number), JSON.stringify({ order, phone: v.phone, proofFailed }));
    } catch {
      /* storage full/blocked: the order page falls back to tracking */
    }
    cart.clear();
    if (method?.online) {
      // Straight on to eSewa. If that can't start, the order page has a "Pay with eSewa" button.
      try {
        setGoingToPay(true);
        await payWithEsewa(order.number, v.phone);
        return;
      } catch {
        setGoingToPay(false);
      }
    }
    router.push(orderHref(order.number));
  };

  if (!cart.ready) {
    return (
      <div className="sf-checkout" aria-busy="true">
        <div className="ps-skeleton" style={{ height: 480 }} />
        <div className="ps-skeleton" style={{ height: 320 }} />
      </div>
    );
  }
  if (!cart.lines.length) {
    return (
      <div className="sf-state" style={{ marginTop: 24 }}>
        <span className="sf-icon-circle">
          <ShoppingBag size={22} aria-hidden />
        </span>
        <h2>Your bag is empty</h2>
        <p>Add a pair first, then come back to check out.</p>
        <Link className="ps-btn" href="/shoes">
          Shop shoes
        </Link>
      </div>
    );
  }

  const err = (k: Field) =>
    errors[k] ? (
      <span id={`${k}-err`} className="sf-err">
        {errors[k]}
      </span>
    ) : null;
  const a11y = (k: Field) => ({
    name: k,
    id: k,
    "aria-invalid": errors[k] ? true : undefined,
    "aria-describedby": errors[k] ? `${k}-err` : undefined,
  });

  return (
    <form ref={formRef} className="sf-checkout" onSubmit={submit} noValidate>
      <div style={{ display: "grid", gap: 24 }}>
        <section className="sf-form-card" aria-labelledby="h-contact">
          <h2 id="h-contact">
            <span className="sf-step" aria-hidden>
              1
            </span>{" "}
            Contact
          </h2>
          <div className="sf-fields sf-fields--2">
            <div className="sf-field" style={{ gridColumn: "1 / -1" }}>
              <label htmlFor="full_name">Full name</label>
              <input
                className="ps-input"
                autoComplete="name"
                value={v.full_name}
                onChange={set("full_name")}
                {...a11y("full_name")}
              />
              {err("full_name")}
            </div>
            <div className="sf-field">
              <label htmlFor="phone">Mobile number</label>
              <input
                className="ps-input"
                type="tel"
                inputMode="tel"
                autoComplete="tel-national"
                placeholder="98XXXXXXXX"
                value={v.phone}
                onChange={set("phone")}
                {...a11y("phone")}
              />
              <small>We call this number to confirm.</small>
              {err("phone")}
            </div>
            <div className="sf-field">
              <label htmlFor="alt_phone">
                Alternate number <span className="sf-optional">(optional)</span>
              </label>
              <input
                className="ps-input"
                type="tel"
                inputMode="tel"
                placeholder="97XXXXXXXX"
                value={v.alt_phone}
                onChange={set("alt_phone")}
                {...a11y("alt_phone")}
              />
              {err("alt_phone")}
            </div>
            <div className="sf-field" style={{ gridColumn: "1 / -1" }}>
              <label htmlFor="email">
                Email <span className="sf-optional">(optional, for a receipt)</span>
              </label>
              <input
                className="ps-input"
                type="email"
                inputMode="email"
                autoComplete="email"
                value={v.email}
                onChange={set("email")}
                {...a11y("email")}
              />
              {err("email")}
            </div>
          </div>
        </section>

        <section className="sf-form-card" aria-labelledby="h-address">
          <h2 id="h-address">
            <span className="sf-step" aria-hidden>
              2
            </span>{" "}
            Delivery address
          </h2>
          <div className="sf-fields sf-fields--2">
            <div className="sf-field">
              <label htmlFor="province">Province</label>
              <select className="ps-input" value={v.province} onChange={set("province")} {...a11y("province")}>
                <option value="">Choose…</option>
                {options.provinces.map((p) => (
                  <option key={p.value} value={p.value}>
                    {p.label}
                  </option>
                ))}
              </select>
              {err("province")}
            </div>
            <div className="sf-field">
              <label htmlFor="district">District</label>
              <select
                className="ps-input"
                value={v.district}
                onChange={set("district")}
                disabled={!v.province}
                {...a11y("district")}
              >
                <option value="">{v.province ? "Choose…" : "Choose a province first"}</option>
                {districts.map((d) => (
                  <option key={d} value={d}>
                    {d}
                  </option>
                ))}
              </select>
              {err("district")}
            </div>
            <div className="sf-field">
              <label htmlFor="city">City / municipality</label>
              <input
                className="ps-input"
                autoComplete="address-level2"
                placeholder="e.g. Lalitpur Metropolitan City"
                value={v.city}
                onChange={set("city")}
                {...a11y("city")}
              />
              {err("city")}
            </div>
            <div className="sf-field">
              <label htmlFor="ward">
                Area / ward <span className="sf-optional">(optional)</span>
              </label>
              <input
                className="ps-input"
                autoComplete="address-level3"
                placeholder="e.g. Jhamsikhel, Ward 3"
                value={v.ward}
                onChange={set("ward")}
                {...a11y("ward")}
              />
              {err("ward")}
            </div>
            <div className="sf-field" style={{ gridColumn: "1 / -1" }}>
              <label htmlFor="street">Street and landmark</label>
              <input
                className="ps-input"
                autoComplete="street-address"
                placeholder="e.g. Opposite the temple, blue gate"
                value={v.street}
                onChange={set("street")}
                {...a11y("street")}
              />
              {err("street")}
            </div>
            <div className="sf-field" style={{ gridColumn: "1 / -1" }}>
              <label htmlFor="delivery_note">
                Note for delivery <span className="sf-optional">(optional)</span>
              </label>
              <textarea
                className="ps-input"
                rows={2}
                placeholder="Best time to call, a second size you'd accept…"
                value={v.delivery_note}
                onChange={set("delivery_note")}
                {...a11y("delivery_note")}
                maxLength={300}
              />
            </div>
          </div>
          <fieldset
            className="sf-field"
            style={{ border: 0, padding: 0, margin: 0 }}
            aria-describedby={errors.zone ? "zone-err" : undefined}
          >
            <legend className="sf-label" style={{ fontWeight: 600, fontSize: "var(--ps-text-sm)", marginBottom: 6 }}>
              Delivery zone
            </legend>
            <div className="sf-choices sf-choices--2">
              {options.zones.map((z) => (
                <label key={z.value} className="sf-choice">
                  <input type="radio" name="zone" value={z.value} checked={v.zone === z.value} onChange={set("zone")} />
                  <span>{z.label}</span>
                  <span className="sf-choice-end">{z.charge_paisa ? rs(z.charge_paisa) : "Free"}</span>
                </label>
              ))}
            </div>
            {err("zone")}
          </fieldset>
        </section>

        <section className="sf-form-card" aria-labelledby="h-pay">
          <h2 id="h-pay">
            <span className="sf-step" aria-hidden>
              3
            </span>{" "}
            Payment
          </h2>
          <fieldset style={{ border: 0, padding: 0, margin: 0 }}>
            <legend className="sf-visually-hidden">Payment method</legend>
            <div className="sf-choices sf-choices--2">
              {options.payment_methods.map((m) => (
                <label key={m.value} className="sf-choice">
                  <input
                    type="radio"
                    name="payment_method"
                    value={m.value}
                    checked={v.payment_method === m.value}
                    onChange={set("payment_method")}
                  />
                  <span>
                    <b>{m.label}</b>
                    {m.value === "cod"
                      ? "Pay when it arrives"
                      : m.online
                        ? "Pay now, online"
                        : "Pay now, upload a screenshot"}
                  </span>
                </label>
              ))}
            </div>
          </fieldset>
          {method?.online && (
            <p className="sf-payto">
              After you place the order we take you to <b>eSewa</b> to pay {rs(total)}
              {zone ? "" : " plus delivery"}. Your order is marked paid as soon as eSewa confirms it.
            </p>
          )}
          {method?.needs_proof && (
            <div className="sf-payto">
              <p>
                <b>Pay {rs(total)}</b>
                {zone ? "" : " plus delivery"} with {method.label}
                {Object.values(method.pay_to)[0] ? (
                  <>
                    {" "}
                    to <b style={{ whiteSpace: "pre-line" }}>{Object.values(method.pay_to)[0]}</b>
                  </>
                ) : (
                  <>. We&apos;ll send the account details when we call.</>
                )}
              </p>
              <div className="sf-field">
                <label htmlFor="proof">
                  Payment screenshot <span className="sf-optional">(optional now)</span>
                </label>
                <input
                  id="proof"
                  type="file"
                  accept={PROOF_TYPES.join(",")}
                  aria-describedby="proof-hint proof-err"
                  onChange={(e) => {
                    const f = e.target.files?.[0] ?? null;
                    setProof(f);
                    setProofErr(f ? proofProblem(f) : null);
                  }}
                />
                <small id="proof-hint">
                  Paid already? Add the screenshot (JPG, PNG or WebP, up to 5 MB). Or upload it later from your order
                  page.
                </small>
                <span id="proof-err" className="sf-err">
                  {proofErr}
                </span>
              </div>
            </div>
          )}
          <input
            ref={hp}
            type="text"
            name="website"
            tabIndex={-1}
            autoComplete="off"
            className="sf-hp"
            aria-hidden
            defaultValue=""
          />
        </section>
      </div>

      <aside className="sf-summary" aria-labelledby="h-summary">
        <h2 id="h-summary">Order summary</h2>
        {checking && (
          <p className="sf-small sf-muted" role="status">
            Checking prices and sizes…
          </p>
        )}
        {(notes.length > 0 || blocked) && (
          <div className="sf-alert sf-alert--warn" role="alert">
            <AlertTriangle size={18} aria-hidden />
            <div>
              {notes.map((n) => (
                <p key={n}>{n}</p>
              ))}
              {blocked && <p>Remove sold-out sizes from your bag to continue.</p>}
            </div>
          </div>
        )}
        <ul className="sf-summary-lines">
          {cart.lines.map((l) => (
            <li key={l.variantId} className="sf-summary-line" style={l.unavailable ? { opacity: 0.55 } : undefined}>
              <span className="sf-bag-thumb">
                {l.image && <Image src={l.image.src} alt={l.image.alt} fill sizes="56px" />}
              </span>
              <span>
                {l.brand} {l.name}
                <br />
                <span className="sf-muted">
                  {l.colour} · Size {l.sizeLabel} · ×{l.qty}
                  {l.unavailable ? " · Sold out" : ""}
                </span>
              </span>
              <b>{l.unavailable ? "–" : rs(l.pricePaisa * l.qty)}</b>
            </li>
          ))}
        </ul>
        {blocked && (
          <button
            type="button"
            className="ps-btn ps-btn--ghost"
            onClick={() => cart.lines.filter((l) => l.unavailable).forEach((l) => cart.remove(l.variantId))}
          >
            Remove sold-out sizes
          </button>
        )}
        <div className="sf-sum">
          <div>
            <span>Subtotal</span>
            <span>{rs(cart.subtotal)}</span>
          </div>
          <div>
            <span>Delivery{zone ? ` (${zone.label})` : ""}</span>
            <span>{zone ? (delivery ? rs(delivery) : "Free") : "Choose a zone"}</span>
          </div>
          {gap > 0 && <p className="sf-small sf-muted">Add {rs(gap)} more for free delivery.</p>}
          {c.coupon && (
            <div className="sf-sum-discount">
              <span>
                Coupon {c.coupon.code} ({c.coupon.label})
              </span>
              <span>−{rs(c.coupon.discount_paisa)}</span>
            </div>
          )}
          <div className="sf-sum-total">
            <span>Total</span>
            <span>{rs(total)}</span>
          </div>
        </div>
        {options.coupons_enabled && <CouponBox c={c} />}
        {c.error && (
          <p id="coupon-err" className="sf-err sf-small" role="alert" style={{ color: "var(--ps-danger)" }}>
            {c.error}
          </p>
        )}
        {formError && (
          <p className="sf-alert" role="alert">
            <AlertTriangle size={18} aria-hidden /> {formError}
          </p>
        )}
        <button
          type="submit"
          className="ps-btn ps-btn--accent ps-btn--lg ps-btn--block"
          disabled={submitting || goingToPay || checking || blocked || !live.length}
        >
          <Lock size={18} aria-hidden />{" "}
          {goingToPay
            ? "Opening eSewa…"
            : submitting
              ? "Placing order…"
              : method?.online
                ? `Place order and pay · ${rs(total)}`
                : `Place order · ${rs(total)}`}
        </button>
        <p className="sf-small sf-muted">
          No account needed. We hold your pairs for {options.hold_hours} hours and call you to confirm before anything
          is sent. Final prices are checked by the shop.
        </p>
      </aside>
    </form>
  );
}
