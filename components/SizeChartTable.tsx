"use client";

import { useState } from "react";

import { chartFor, MEASURE_STEPS, SIZE_CHARTS } from "@/lib/size-guide";

/** EU / UK / US / cm table with a brand switcher. Used in the product page modal and on /size-guide. */
export function SizeChartTable({ initialBrand }: { initialBrand?: string }) {
  const [brand, setBrand] = useState(chartFor(initialBrand).brand);
  const chart = chartFor(brand);
  return (
    <div style={{ display: "grid", gap: 16 }}>
      <div className="sf-tabs" role="group" aria-label="Brand">
        {SIZE_CHARTS.map((c) => (
          <button
            key={c.brand}
            type="button"
            className="ps-chip"
            aria-pressed={c.brand === brand}
            onClick={() => setBrand(c.brand)}
            style={{ height: 40 }}
          >
            {c.brand}
          </button>
        ))}
      </div>
      <p className="sf-small">{chart.note} Sizes are approximate; brands and models vary.</p>
      <div className="sf-table-wrap" tabIndex={0} role="region" aria-label={`${chart.brand} size chart`}>
        <table className="sf-table">
          <caption className="sf-visually-hidden">{chart.brand} shoe sizes: EU, UK, US and foot length</caption>
          <thead>
            <tr>
              <th scope="col">EU</th>
              <th scope="col">UK</th>
              <th scope="col">US men</th>
              <th scope="col">US women</th>
              <th scope="col">Foot (cm)</th>
            </tr>
          </thead>
          <tbody>
            {chart.rows.map((r) => (
              <tr key={r.eu + r.cm}>
                <th scope="row">{r.eu}</th>
                <td>{r.uk}</td>
                <td>{r.usM}</td>
                <td>{r.usW}</td>
                <td>{r.cm}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <div>
        <p style={{ fontWeight: 600, marginBottom: 8 }}>How to measure</p>
        <ol
          className="sf-small"
          style={{ margin: 0, paddingLeft: 20, display: "grid", gap: 4, color: "var(--ps-ink-soft)" }}
        >
          {MEASURE_STEPS.map((s) => (
            <li key={s}>{s}</li>
          ))}
        </ol>
      </div>
    </div>
  );
}
