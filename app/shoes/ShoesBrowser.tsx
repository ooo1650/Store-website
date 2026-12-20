"use client";

/**
 * The shoe list. Filters live in the URL (/shoes?category=running&size=42), which a static page cannot know at build
 * time, so the list and its filter counts are fetched in the browser from the public API (always live stock).
 * Categories come built into the page so the chips show at once.
 */
import { SearchX, X } from "lucide-react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { useEffect, useState } from "react";

import { ProductCard } from "@/components/ProductCard";
import { EmptyState, ErrorState } from "@/components/States";
import { GENDER_LABEL, rs } from "@/lib/format";
import { type Filters, isFiltered, parseFilters, SORTS, toApi, toggle, toUrl } from "@/lib/filters";
import { publicFetch } from "@/lib/public-client";
import type { ArticleCard, Category, Facets, Page } from "@/lib/types";

import { FilterSheet, LoadMore, SortSelect } from "./ListingClient";

type Loaded<T> = { data: T; error: null } | { data: null; error: Error | null };
const LOADING = { data: null, error: null } as const;

/** Fetches `path` whenever it changes; the previous answer is dropped so stale results never show. */
function useApi<T>(path: string, retry: number): Loaded<T> {
  const [state, setState] = useState<{ path: string; value: Loaded<T> }>({ path, value: LOADING });
  useEffect(() => {
    let alive = true;
    publicFetch<T>(path)
      .then((data) => alive && setState({ path, value: { data, error: null } }))
      .catch((error: Error) => alive && setState({ path, value: { data: null, error } }));
    return () => {
      alive = false;
    };
  }, [path, retry]);
  return state.path === path ? state.value : LOADING;
}

function heading(f: Filters, cats: Category[], facets: Facets | null): { title: string } {
  const cat = f.category.length === 1 ? cats.find((c) => c.slug === f.category[0])?.name : undefined;
  const brand =
    f.brand.length === 1 ? (facets?.brands.find((b) => b.slug === f.brand[0])?.name ?? f.brand[0]) : undefined;
  const gender = f.gender.length === 1 ? GENDER_LABEL[f.gender[0]] : undefined;
  if (f.q) return { title: `Results for “${f.q}”` };
  const parts = [gender ? `${gender}'s` : "", brand ?? "", cat ?? "", "shoes"].filter(Boolean);
  const title = f.sale ? `Sale ${parts.join(" ")}` : f.new ? `New ${parts.join(" ")}` : parts.join(" ");
  return { title: title === "shoes" ? "All shoes" : title };
}

export function ShoesBrowser({ categories }: { categories: Category[] }) {
  const sp = useSearchParams();
  const f = parseFilters(Object.fromEntries(sp.entries()));
  const api = toApi(f);
  const ctx = new URLSearchParams();
  for (const k of ["category", "gender", "q", "new", "sale"] as const) if (api.get(k)) ctx.set(k, api.get(k)!);
  const [retry, setRetry] = useState(0);
  const list = useApi<Page<ArticleCard>>(`/api/public/articles/?${api.toString()}`, retry);
  const facets = useApi<Facets>(`/api/public/articles/facets/?${ctx.toString()}`, retry);
  const fc = facets.data;
  const { title } = heading(f, categories, fc);

  const active: { label: string; href: string }[] = [
    ...f.brand.map((v) => ({ label: fc?.brands.find((b) => b.slug === v)?.name ?? v, href: toggle(f, "brand", v) })),
    ...f.category.map((v) => ({
      label: categories.find((c) => c.slug === v)?.name ?? v,
      href: toggle(f, "category", v),
    })),
    ...f.gender.map((v) => ({ label: GENDER_LABEL[v] ?? v, href: toggle(f, "gender", v) })),
    ...f.size.map((v) => ({ label: `Size ${v}`, href: toggle(f, "size", v) })),
    ...f.colour.map((v) => ({
      label: fc?.colours.find((c) => c.value === v)?.label ?? v,
      href: toggle(f, "colour", v),
    })),
    ...(f.priceMin !== null || f.priceMax !== null
      ? [
          {
            label: `${f.priceMin !== null ? rs(f.priceMin * 100) : "Rs 0"} – ${f.priceMax !== null ? rs(f.priceMax * 100) : "any"}`,
            href: toUrl({ ...f, priceMin: null, priceMax: null }),
          },
        ]
      : []),
    ...(f.new ? [{ label: "New arrivals", href: toUrl({ ...f, new: false }) }] : []),
    ...(f.sale ? [{ label: "On sale", href: toUrl({ ...f, sale: false }) }] : []),
    ...(f.q ? [{ label: `“${f.q}”`, href: toUrl({ ...f, q: "" }) }] : []),
  ];
  const sortHrefs = Object.fromEntries(SORTS.map((s) => [s.value, toUrl({ ...f, sort: s.value })]));
  const count = list.data?.count ?? 0;

  const panel = (
    <>
      {categories.length > 0 && (
        <div className="sf-filter-group">
          <h2>Sport</h2>
          <ul className="sf-check-list">
            {categories.map((c) => (
              <li key={c.slug}>
                <Link
                  className="sf-check"
                  href={toggle(f, "category", c.slug)}
                  aria-current={f.category.includes(c.slug)}
                  scroll={false}
                >
                  {c.name}
                  <small>{c.article_count}</small>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      )}
      {fc ? (
        <>
          <div className="sf-filter-group">
            <h2>Brand</h2>
            <ul className="sf-check-list">
              {fc.brands.map((b) => (
                <li key={b.slug}>
                  <Link
                    className="sf-check"
                    href={toggle(f, "brand", b.slug)}
                    aria-current={f.brand.includes(b.slug)}
                    scroll={false}
                  >
                    {b.name}
                    <small>{b.count}</small>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div className="sf-filter-group">
            <h2>Gender</h2>
            <ul className="sf-check-list">
              {fc.genders
                .filter((g) => g.value !== "unisex")
                .map((g) => (
                  <li key={g.value}>
                    <Link
                      className="sf-check"
                      href={toggle(f, "gender", g.value)}
                      aria-current={f.gender.includes(g.value)}
                      scroll={false}
                    >
                      {g.label}
                    </Link>
                  </li>
                ))}
            </ul>
          </div>
          <div className="sf-filter-group">
            <h2>Size (EU)</h2>
            {fc.sizes.length ? (
              <div className="sf-size-filter">
                {fc.sizes.map((s) => (
                  <Link
                    key={`${s.size_system}-${s.size_label}`}
                    href={toggle(f, "size", s.size_label)}
                    aria-current={f.size.includes(s.size_label)}
                    scroll={false}
                    aria-label={`Size ${s.size_label}`}
                  >
                    {s.size_label}
                  </Link>
                ))}
              </div>
            ) : (
              <p className="sf-small sf-muted">No sizes in stock right now.</p>
            )}
            <p className="sf-small sf-muted">
              Only sizes in stock now. <Link href="/size-guide">Size guide</Link>
            </p>
          </div>
          {fc.colours.length > 0 && (
            <div className="sf-filter-group">
              <h2>Colour</h2>
              <div className="sf-colour-filter">
                {fc.colours.map((c) => (
                  <Link
                    key={c.value}
                    href={toggle(f, "colour", c.value)}
                    aria-current={f.colour.includes(c.value)}
                    scroll={false}
                  >
                    <span className="sf-dot" style={{ background: c.hex }} aria-hidden />
                    {c.label}
                  </Link>
                ))}
              </div>
            </div>
          )}
          <div className="sf-filter-group">
            <h2>Price (Rs)</h2>
            <form action="/shoes" className="sf-price-form">
              {f.q && <input type="hidden" name="q" value={f.q} />}
              {(["brand", "category", "gender", "size", "colour"] as const).map((k) =>
                f[k].length ? <input key={k} type="hidden" name={k} value={f[k].join(",")} /> : null,
              )}
              {f.new && <input type="hidden" name="new" value="1" />}
              {f.sale && <input type="hidden" name="sale" value="1" />}
              {f.sort !== "new" && <input type="hidden" name="sort" value={f.sort} />}
              <label>
                Min
                <input
                  className="ps-input"
                  name="price_min"
                  inputMode="numeric"
                  pattern="[0-9]*"
                  defaultValue={f.priceMin ?? ""}
                  placeholder={String(Math.floor(fc.price.min_paisa / 100))}
                />
              </label>
              <label>
                Max
                <input
                  className="ps-input"
                  name="price_max"
                  inputMode="numeric"
                  pattern="[0-9]*"
                  defaultValue={f.priceMax ?? ""}
                  placeholder={String(Math.ceil(fc.price.max_paisa / 100))}
                />
              </label>
              <button className="ps-btn ps-btn--ghost" type="submit">
                Apply price
              </button>
            </form>
          </div>
        </>
      ) : facets.error ? (
        <p className="sf-small" role="alert">
          Couldn&apos;t load all filters.{" "}
          <button type="button" className="sf-text-btn" onClick={() => setRetry((n) => n + 1)}>
            Retry
          </button>
        </p>
      ) : (
        <div className="ps-skeleton" style={{ height: 320 }} aria-busy="true" aria-label="Loading filters" />
      )}
    </>
  );

  return (
    <div className="sf-wrap">
      <header className="sf-page-head">
        <nav aria-label="Breadcrumb">
          <ol className="sf-crumbs">
            <li>
              <Link href="/">Home</Link>
            </li>
            <li aria-current="page">Shoes</li>
          </ol>
        </nav>
        <h1 className="ps-display">{title}</h1>
      </header>

      {categories.length > 0 && (
        <nav aria-label="Sports" className="sf-chips" style={{ marginTop: 16 }}>
          <Link className="ps-chip" href={toUrl({ ...f, category: [] })} aria-current={f.category.length === 0}>
            All
          </Link>
          {categories.map((c) => (
            <Link
              key={c.slug}
              className="ps-chip"
              href={toUrl({ ...f, category: f.category.includes(c.slug) ? [] : [c.slug] })}
              aria-current={f.category.includes(c.slug)}
            >
              {c.name}
            </Link>
          ))}
        </nav>
      )}

      <div className="sf-listing">
        <FilterSheet activeCount={active.length} resultCount={count}>
          {panel}
        </FilterSheet>
        <section aria-labelledby="results-count">
          <div className="sf-toolbar">
            <p id="results-count" className="sf-small sf-muted" aria-live="polite">
              {list.data ? `${count} ${count === 1 ? "shoe" : "shoes"}` : ""}
            </p>
            <div className="sf-toolbar-right">
              <SortSelect value={f.sort} options={SORTS} hrefFor={sortHrefs} />
            </div>
          </div>
          {active.length > 0 && (
            <div className="sf-active" aria-label="Active filters">
              {active.map((a) => (
                <Link
                  key={a.href + a.label}
                  className="ps-chip"
                  href={a.href}
                  scroll={false}
                  aria-label={`Remove filter: ${a.label}`}
                >
                  {a.label} <X size={14} aria-hidden />
                </Link>
              ))}
              {active.length > 1 && (
                <Link className="sf-link" href="/shoes">
                  Clear all
                </Link>
              )}
            </div>
          )}

          {list.error ? (
            <ErrorState
              text="Couldn't load shoes."
              action={
                <button type="button" className="ps-btn" onClick={() => setRetry((n) => n + 1)}>
                  Retry
                </button>
              }
            />
          ) : !list.data ? (
            <ul className="sf-grid" aria-busy="true" aria-label="Loading shoes">
              {[0, 1, 2, 3, 4, 5].map((i) => (
                <li key={i} className="sf-skel-card" aria-hidden>
                  <div className="ps-skeleton" />
                  <div className="ps-skeleton" style={{ height: 16, width: "70%" }} />
                </li>
              ))}
            </ul>
          ) : count === 0 ? (
            <EmptyState
              icon={SearchX}
              title={f.q ? `Nothing found for “${f.q}”` : "No shoes match these filters"}
              hint={
                isFiltered(f)
                  ? "Try removing a filter, or pick another size."
                  : "New stock is on its way. Check back soon."
              }
              action={
                isFiltered(f) ? (
                  <Link className="ps-btn" href="/shoes">
                    Clear filters
                  </Link>
                ) : (
                  <Link className="ps-btn" href="/">
                    Back home
                  </Link>
                )
              }
            />
          ) : (
            <>
              <ul className="sf-grid">
                {list.data!.results.map((a, i) => (
                  <li key={a.slug}>
                    <ProductCard a={a} priority={i < 2} headingLevel={2} />
                  </li>
                ))}
              </ul>
              <LoadMore
                apiQuery={`${api.toString()}`}
                hasMore={list.data!.has_more}
                shown={list.data!.results.length}
                total={count}
              />
            </>
          )}
        </section>
      </div>
    </div>
  );
}
