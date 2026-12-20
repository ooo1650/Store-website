import { SearchX } from "lucide-react";
import Link from "next/link";

export default function NotFound() {
  return (
    <div className="sf-wrap" style={{ paddingTop: 48, display: "grid", gap: 24 }}>
      <h1 className="ps-display" style={{ fontSize: "var(--ps-display-md)" }}>
        Page not found
      </h1>
      <div className="sf-state">
        <span className="sf-icon-circle">
          <SearchX size={22} aria-hidden />
        </span>
        <h2>That page walked off</h2>
        <p>The shoe may be sold out for good, or the link is wrong. Try the shop.</p>
        <Link className="ps-btn" href="/shoes">
          Shop all shoes
        </Link>
      </div>
    </div>
  );
}
