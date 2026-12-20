import type { Metadata } from "next";

import { InfoPage } from "@/components/InfoPage";
import { getSettings } from "@/lib/api";

export const metadata: Metadata = {
  title: "Exchange & returns",
  description: "Swap sizes within 7 days. How exchanges and returns work.",
  alternates: { canonical: "/exchange-returns" },
};

export default async function ExchangePage() {
  const s = await getSettings();
  return (
    <InfoPage title="Exchange & returns" lede="Wrong size? We'll swap it.">
      <div className="sf-prose">
        <h2>Size exchange: 7 days</h2>
        <ul>
          <li>Exchange for another size or colour of the same price within 7 days of delivery.</li>
          <li>The shoes must be unworn outdoors, clean, with the original box, tags and receipt or order number.</li>
          <li>
            Bring them to the shop, or call us{s.shop_phone ? ` on ${s.shop_phone}` : ""} to arrange a pickup. Inside
            the valley the first exchange pickup is free; outside, the courier charge applies.
          </li>
          <li>If the new size isn&apos;t in stock, we can hold the next delivery for you or give a store credit.</li>
        </ul>
        <h2>Faulty or wrong item</h2>
        <p>
          If a pair arrives damaged or isn&apos;t what you ordered, tell us within 48 hours with a photo. We replace it
          or refund you in full, including delivery.
        </p>
        <h2>Refunds</h2>
        <p>
          Refunds for faulty or wrong items go back the way you paid (cash, eSewa, Khalti or bank) within 7 working days
          after we receive the shoes.
        </p>
        <h2>Not exchangeable</h2>
        <ul>
          <li>Worn or washed shoes, or shoes without the original box.</li>
          <li>Items bought on clearance marked &ldquo;final sale&rdquo; (except when faulty).</li>
        </ul>
      </div>
    </InfoPage>
  );
}
