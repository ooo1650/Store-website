"use client";

import { ChevronRight, Menu, Phone, Search, ShoppingBag } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";

import { useCart } from "@/lib/cart";
import { telHref } from "@/lib/format";

import { Overlay } from "./Overlay";

export function HeaderTools({ nav, phone }: { nav: { href: string; label: string }[]; phone: string }) {
  const { count, ready, setOpen } = useCart();
  // the badge pops once when the count goes up (not on page load), so a change in the corner gets noticed
  const prev = useRef<number | null>(null);
  const [bump, setBump] = useState(0);
  useEffect(() => {
    if (!ready) return;
    if (prev.current !== null && count > prev.current) setBump((b) => b + 1);
    prev.current = count;
  }, [count, ready]);
  const [menu, setMenu] = useState(false);
  const [search, setSearch] = useState(false);
  const path = usePathname();
  useEffect(() => {
    setMenu(false);
    setSearch(false);
  }, [path]);
  const label = ready && count ? `Bag, ${count} ${count === 1 ? "pair" : "pairs"}` : "Bag";

  return (
    <>
      <button
        type="button"
        className="sf-icon-btn sf-only-mobile"
        aria-label="Search"
        aria-expanded={search}
        aria-controls="mobile-search"
        onClick={() => setSearch((s) => !s)}
      >
        <Search size={22} aria-hidden />
      </button>
      <button type="button" className="sf-icon-btn" aria-label={label} onClick={() => setOpen(true)}>
        <ShoppingBag size={22} aria-hidden />
        {ready && count > 0 && (
          <span key={bump} className={bump ? "sf-count sf-count--bump" : "sf-count"} aria-hidden>
            {count}
          </span>
        )}
      </button>
      <button type="button" className="sf-icon-btn sf-only-mobile" aria-label="Menu" onClick={() => setMenu(true)}>
        <Menu size={22} aria-hidden />
      </button>
      {search && (
        <div
          id="mobile-search"
          className="sf-mobile-search sf-only-mobile"
          style={{
            position: "absolute",
            left: 0,
            right: 0,
            top: "100%",
            background: "var(--ps-surface)",
            borderBottom: "var(--ps-border)",
            padding: "12px var(--sf-gutter)",
          }}
        >
          <form action="/shoes" role="search">
            <label htmlFor="q-mobile" className="sf-visually-hidden">
              Search shoes
            </label>
            <input
              id="q-mobile"
              name="q"
              type="search"
              className="ps-input"
              placeholder="Search shoes, brands…"
              autoFocus
              enterKeyHint="search"
            />
            <button className="ps-btn" type="submit">
              Search
            </button>
          </form>
        </div>
      )}
      <Overlay
        open={menu}
        onClose={() => setMenu(false)}
        title="Menu"
        side="left"
        footer={
          phone ? (
            <a className="ps-btn ps-btn--ghost ps-btn--block" href={telHref(phone)}>
              <Phone size={18} aria-hidden /> Call {phone}
            </a>
          ) : undefined
        }
      >
        <nav aria-label="Mobile" className="sf-menu-links">
          {nav.map((n) => (
            <Link key={n.href} href={n.href} className="sf-menu-big" onClick={() => setMenu(false)}>
              {n.label} <ChevronRight size={20} aria-hidden />
            </Link>
          ))}
          <Link href="/track" onClick={() => setMenu(false)}>
            Track your order <ChevronRight size={18} aria-hidden />
          </Link>
          <Link href="/size-guide" onClick={() => setMenu(false)}>
            Size guide <ChevronRight size={18} aria-hidden />
          </Link>
          <Link href="/contact" onClick={() => setMenu(false)}>
            Contact <ChevronRight size={18} aria-hidden />
          </Link>
        </nav>
      </Overlay>
    </>
  );
}
