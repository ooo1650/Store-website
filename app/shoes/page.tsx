import type { Metadata } from "next";
import { Suspense } from "react";

import { attempt, getCategories } from "@/lib/api";

import { ShoesBrowser } from "./ShoesBrowser";

export const metadata: Metadata = {
  title: "All shoes",
  description:
    "Running, football, basketball and lifestyle shoes at genuine prices in Kathmandu. Pick your size online, we call to confirm. Cash on delivery across Nepal.",
  alternates: { canonical: "/shoes" },
};

export default async function ShoesPage() {
  const categories = (await attempt(getCategories())).data ?? [];
  return (
    <Suspense fallback={<div className="sf-wrap" style={{ minHeight: "100dvh" }} aria-busy="true" />}>
      <ShoesBrowser categories={categories} />
    </Suspense>
  );
}
