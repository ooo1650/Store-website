"use client";

import type { CouponState } from "./useCoupon";

/** "Coupon code (optional) [Apply]", or "Coupon X applied. Remove" once the server accepted it. */
export function CouponBox({ c }: { c: CouponState }) {
  return (
    <>
      {c.coupon ? (
        <p className="sf-small" role="status">
          Coupon <b>{c.coupon.code}</b> applied.{" "}
          <button type="button" className="sf-link" onClick={c.remove}>
            Remove
          </button>
        </p>
      ) : (
        <div className="sf-coupon">
          <div className="sf-field">
            <label htmlFor="coupon">
              Coupon code <span className="sf-optional">(optional)</span>
            </label>
            <input
              id="coupon"
              className="ps-input"
              value={c.input}
              autoCapitalize="characters"
              autoComplete="off"
              onChange={(e) => c.type(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter") {
                  e.preventDefault();
                  void c.apply(c.input);
                }
              }}
              aria-invalid={!!c.error || undefined}
              aria-describedby={c.error ? "coupon-err" : undefined}
            />
          </div>
          <button
            type="button"
            className="ps-btn ps-btn--ghost"
            disabled={c.busy || !c.input.trim()}
            onClick={() => c.apply(c.input)}
          >
            {c.busy ? "Checking…" : "Apply"}
          </button>
        </div>
      )}
    </>
  );
}
