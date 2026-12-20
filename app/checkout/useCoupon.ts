"use client";

import { useEffect, useState } from "react";

import { PublicApiError, publicFetch } from "@/lib/public-client";

export type AppliedCoupon = { code: string; label: string; discount_paisa: number };
type Line = { variantId: number; qty: number };

/**
 * Coupon at checkout. The server prices the bag and checks the coupon (dates, minimum, limits, one per phone);
 * placing the order checks it again. Re-checks by itself when the bag changes.
 */
export function useCoupon(lines: Line[], phone: string) {
  const [input, setInput] = useState("");
  const [coupon, setCoupon] = useState<AppliedCoupon | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);
  const bagKey = lines.map((l) => `${l.variantId}x${l.qty}`).join(",");

  const apply = async (code: string, quiet = false) => {
    if (!code.trim() || !lines.length) return;
    setBusy(true);
    try {
      const r = await publicFetch<AppliedCoupon>("/api/public/coupons/check/", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ code, phone, items: lines.map((l) => ({ variant_id: l.variantId, qty: l.qty })) }),
      });
      setCoupon(r);
      setError(null);
    } catch (err) {
      setCoupon(null);
      if (!quiet || err instanceof PublicApiError)
        setError(err instanceof Error ? err.message : "Couldn't check the coupon.");
    } finally {
      setBusy(false);
    }
  };

  const applied = coupon?.code;
  useEffect(() => {
    if (applied) void apply(applied, true);
    // re-price when the bag changes; apply() reads the latest bag
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [bagKey]);

  return {
    coupon,
    input,
    error,
    busy,
    apply,
    type: (value: string) => {
      setInput(value);
      setError(null);
    },
    remove: () => {
      setCoupon(null);
      setInput("");
    },
    /** The server refused the coupon while placing the order. */
    reject: (message: string) => {
      setCoupon(null);
      setError(message);
    },
  };
}

export type CouponState = ReturnType<typeof useCoupon>;
