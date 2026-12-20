"use client";

import { SlidersHorizontal } from "lucide-react";
import { useRouter } from "next/navigation";
import { useEffect, useState, useTransition } from "react";

import { Overlay } from "@/components/Overlay";
import { ProductCard } from "@/components/ProductCard";
import { publicFetch } from "@/lib/public-client";
import type { ArticleCard, Page } from "@/lib/types";

/** Desktop: the filter panel sits in the sidebar. Phones/tablets: a "Filters" button opens it as a bottom sheet. */
export function FilterSheet({
  children,
  activeCount,
  resultCount,
}: {
  children: React.ReactNode;
  activeCount: number;
  resultCount: number;
}) {
  const [open, setOpen] = useState(false);
  const [desktop, setDesktop] = useState<boolean | null>(null);
  useEffect(() => {
    const mq = window.matchMedia("(min-width: 1024px)");
    const on = () => setDesktop(mq.matches);
    on();
    mq.addEventListener("change", on);
    return () => mq.removeEventListener("change", on);
  }, []);
  useEffect(() => {
    setOpen(false);
  }, [children]); // a filter link was followed

  return (
    <>
      <aside className="sf-filters sf-only-desktop" aria-label="Filters">
        {desktop !== false && children}
      </aside>
      <button
        type="button"
        className="ps-btn ps-btn--ghost sf-only-mobile"
        onClick={() => setOpen(true)}
        aria-haspopup="dialog"
      >
        <SlidersHorizontal size={18} aria-hidden /> Filters{activeCount ? ` (${activeCount})` : ""}
      </button>
      <Overlay
        open={open && desktop === false}
        onClose={() => setOpen(false)}
        title="Filters"
        side="bottom"
        footer={
          <button type="button" className="ps-btn ps-btn--block ps-btn--lg" onClick={() => setOpen(false)}>
            Show {resultCount} {resultCount === 1 ? "shoe" : "shoes"}
          </button>
        }
      >
        <div className="sf-filters">{children}</div>
      </Overlay>
    </>
  );
}

export function SortSelect({
  value,
  options,
  hrefFor,
}: {
  value: string;
  options: readonly { value: string; label: string }[];
  hrefFor: Record<string, string>;
}) {
  const router = useRouter();
  const [pending, start] = useTransition();
  return (
    <label className="sf-sort">
      <span className="sf-muted">Sort</span>
      <select
        className="ps-input"
        value={value}
        aria-busy={pending}
        onChange={(e) => start(() => router.push(hrefFor[e.target.value], { scroll: false }))}
      >
        {options.map((o) => (
          <option key={o.value} value={o.value}>
            {o.label}
          </option>
        ))}
      </select>
    </label>
  );
}

/** "Load more": fetches the next pages from the public API in the browser and appends them. */
export function LoadMore({
  apiQuery,
  hasMore: initialMore,
  shown: initialShown,
  total,
}: {
  apiQuery: string;
  hasMore: boolean;
  shown: number;
  total: number;
}) {
  const [items, setItems] = useState<ArticleCard[]>([]);
  const [page, setPage] = useState(1);
  const [hasMore, setHasMore] = useState(initialMore);
  const [state, setState] = useState<"idle" | "loading" | "error">("idle");
  useEffect(() => {
    setItems([]);
    setPage(1);
    setHasMore(initialMore);
    setState("idle");
  }, [apiQuery, initialMore]);

  const load = async () => {
    setState("loading");
    try {
      const next = await publicFetch<Page<ArticleCard>>(`/api/public/articles/?${apiQuery}&page=${page + 1}`);
      setItems((x) => [...x, ...next.results]);
      setPage(next.page);
      setHasMore(next.has_more);
      setState("idle");
    } catch {
      setState("error");
    }
  };
  const shown = initialShown + items.length;

  return (
    <>
      {items.length > 0 && (
        <ul className="sf-grid" style={{ marginTop: 32 }} aria-label="More shoes">
          {items.map((a) => (
            <li key={a.slug}>
              <ProductCard a={a} />
            </li>
          ))}
        </ul>
      )}
      {state === "loading" && (
        <ul className="sf-grid" style={{ marginTop: 32 }} aria-busy="true" aria-label="Loading more shoes">
          {[0, 1, 2].map((i) => (
            <li key={i} className="sf-skel-card" aria-hidden>
              <div className="ps-skeleton" />
              <div className="ps-skeleton" style={{ height: 16, width: "70%" }} />
            </li>
          ))}
        </ul>
      )}
      <div className="sf-load-more">
        <p className="sf-small sf-muted" aria-live="polite">
          Showing {shown} of {total}
        </p>
        {state === "error" && (
          <p className="sf-small" role="alert" style={{ color: "var(--ps-danger)" }}>
            Couldn&apos;t load more shoes.
          </p>
        )}
        {hasMore && (
          <button
            type="button"
            className="ps-btn ps-btn--ghost ps-btn--lg"
            onClick={load}
            disabled={state === "loading"}
          >
            {state === "error" ? "Try again" : state === "loading" ? "Loading…" : "Load more"}
          </button>
        )}
      </div>
    </>
  );
}
