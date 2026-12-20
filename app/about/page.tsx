import type { Metadata } from "next";
import Link from "next/link";

import { InfoPage } from "@/components/InfoPage";
import { getSettings } from "@/lib/api";

export const metadata: Metadata = {
  title: "About us",
  description: "A Kathmandu sports-shoe shop selling genuine running, football and lifestyle shoes.",
  alternates: { canonical: "/about" },
};

export default async function AboutPage() {
  const s = await getSettings();
  return (
    <InfoPage title={`About ${s.shop_name}`} lede="One shop, real shoes, honest prices.">
      <div className="sf-prose">
        <p>
          {s.shop_name} is a sports-shoe shop in Kathmandu. We sell running, football, basketball, training and everyday
          shoes, and the slides you wear after.
        </p>
        <h2>Genuine, checked by hand</h2>
        <p>
          Every pair comes from authorised suppliers. We check each one in the shop before it is sold or sent, and the
          stock you see on this website is the stock on our shelves.
        </p>
        <h2>We call before we send</h2>
        <p>
          When you order online we call you to confirm the size and address. If a size doesn&apos;t fit, you can swap
          it. See <Link href="/exchange-returns">exchange &amp; returns</Link>.
        </p>
        <h2>Come and try them on</h2>
        <p>
          {s.shop_address ? <>Find us at {s.shop_address}.</> : "Visit the shop to try sizes."}{" "}
          {s.shop_hours && <>Open {s.shop_hours}.</>} <Link href="/contact">Contact details</Link>.
        </p>
      </div>
    </InfoPage>
  );
}
