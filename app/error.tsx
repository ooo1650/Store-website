"use client";

import { AlertTriangle } from "lucide-react";

export default function ErrorPage({ reset }: { error: Error; reset: () => void }) {
  return (
    <div className="sf-wrap" style={{ paddingTop: 48, display: "grid", gap: 24 }}>
      <h1 className="ps-display" style={{ fontSize: "var(--ps-display-md)" }}>
        Something went wrong
      </h1>
      <div className="sf-state sf-state--error" role="alert">
        <span className="sf-icon-circle">
          <AlertTriangle size={22} aria-hidden />
        </span>
        <h2>Couldn&apos;t load this page.</h2>
        <p>Check your connection and try again. If it keeps happening, call the shop.</p>
        <button type="button" className="ps-btn" onClick={reset}>
          Try again
        </button>
      </div>
    </div>
  );
}
