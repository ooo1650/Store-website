import type { Metadata } from "next";
import Link from "next/link";

import { InfoPage } from "@/components/InfoPage";
import { getSettings } from "@/lib/api";
import { rs } from "@/lib/format";

export const metadata: Metadata = {
  title: "Terms",
  description: "How ordering, prices, delivery and payment work.",
  alternates: { canonical: "/terms" },
};

export default async function TermsPage() {
  const s = await getSettings();
  return (
    <InfoPage title="Terms of sale" lede="Plain rules for ordering from us.">
      <div className="sf-prose">
        <h2>Orders</h2>
        <p>
          Placing an order holds the pairs for {s.reservation_hold_hours} hours. It becomes a sale when we call you and
          confirm. We may cancel an order we can&apos;t confirm (for example, if we can&apos;t reach you).
        </p>
        <h2>Prices</h2>
        <p>
          Prices are in Nepali rupees. The price charged is the one shown when you place the order; we re-check prices
          at checkout and tell you if something changed.
        </p>
        <h2>Delivery</h2>
        <p>
          Inside Kathmandu Valley: {rs(s.delivery_charge_inside_valley_paisa)}. Outside the valley:{" "}
          {rs(s.delivery_charge_outside_valley_paisa)}. Delivery times are estimates and can change with weather,
          strikes or courier delays.
        </p>
        <h2>Payment</h2>
        <p>
          Cash on delivery, eSewa, Khalti or bank transfer. For online payments we confirm the payment before dispatch.
        </p>
        <h2>Exchanges</h2>
        <p>
          See <Link href="/exchange-returns">exchange &amp; returns</Link>.
        </p>
        <h2>Brands</h2>
        <p>
          Brand names on this website describe the products we sell. We are an independent shop and not affiliated with
          the brands.
        </p>
      </div>
    </InfoPage>
  );
}
