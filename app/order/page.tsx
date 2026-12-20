import type { Metadata } from "next";
import { Suspense } from "react";

import { getSettings } from "@/lib/api";

import { OrderPlaced } from "./OrderPlaced";

export const metadata: Metadata = { title: "Your order", robots: { index: false, follow: false } };

/** /order?n=PS-2612-0001. One static page for every order: the number is read in the browser. */
export default async function OrderPage() {
  const s = await getSettings();
  return (
    <div className="sf-wrap">
      <Suspense fallback={<div className="ps-skeleton" style={{ height: 240 }} aria-busy="true" />}>
        <OrderPlaced callHours={s.confirm_call_hours} shopPhone={s.shop_phone} />
      </Suspense>
    </div>
  );
}
