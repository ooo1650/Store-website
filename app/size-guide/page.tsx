import type { Metadata } from "next";
import Link from "next/link";

import { InfoPage } from "@/components/InfoPage";
import { SizeChartTable } from "@/components/SizeChartTable";

export const metadata: Metadata = {
  title: "Size guide",
  description: "EU, UK and US shoe size conversion by brand, with foot length in centimetres.",
  alternates: { canonical: "/size-guide" },
};

export default function SizeGuidePage() {
  return (
    <InfoPage
      title="Size guide"
      lede="Our sizes are labelled in EU. Measure your foot, pick your brand, find your row."
    >
      <div style={{ maxWidth: 820 }}>
        <SizeChartTable />
      </div>
      <div className="sf-prose">
        <p>
          Still unsure? Order your usual size: if it doesn&apos;t fit, we&apos;ll swap it. See{" "}
          <Link href="/exchange-returns">exchange &amp; returns</Link>.
        </p>
      </div>
    </InfoPage>
  );
}
