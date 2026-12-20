"use client";

import { AlertTriangle, Wallet } from "lucide-react";
import { useState } from "react";

import { payWithEsewa } from "@/lib/esewa";
import { PublicApiError } from "@/lib/public-client";

/** "Pay with eSewa" for an unpaid eSewa order: gets a signed form from the API and leaves for eSewa. */
export function PayOnline({ number, phone, instructions }: { number: string; phone: string; instructions: string }) {
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const pay = async () => {
    setBusy(true);
    setError(null);
    try {
      await payWithEsewa(number, phone);
      // the browser is leaving for eSewa; keep the button disabled
    } catch (e) {
      setBusy(false);
      setError(e instanceof PublicApiError ? e.message : "Couldn't open eSewa. Try again, or call the shop.");
    }
  };
  return (
    <div className="sf-payto">
      <p>{instructions}</p>
      <button type="button" className="ps-btn ps-btn--accent ps-btn--block" onClick={pay} disabled={busy}>
        <Wallet size={18} aria-hidden /> {busy ? "Opening eSewa…" : "Pay with eSewa"}
      </button>
      {error && (
        <p className="sf-alert" role="alert">
          <AlertTriangle size={18} aria-hidden /> {error}
        </p>
      )}
    </div>
  );
}
