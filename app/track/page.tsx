import type { Metadata } from "next";

import { TrackForm } from "@/components/TrackForm";

export const metadata: Metadata = {
  title: "Track your order",
  description: "Check where your Premium Shoe order is with your order number and mobile number.",
  alternates: { canonical: "/track" },
};

export default function TrackPage() {
  return (
    <div className="sf-wrap" style={{ display: "grid", gap: 24 }}>
      <header className="sf-page-head">
        <h1 className="ps-display">Track your order</h1>
        <p className="sf-lede">
          Your order number is on the confirmation page and in the email we sent (if you gave one).
        </p>
      </header>
      <TrackForm />
    </div>
  );
}
