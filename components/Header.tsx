import { Search } from "lucide-react";
import Link from "next/link";

import type { ShopSettings } from "@/lib/types";

import { HeaderTools } from "./HeaderTools";
import { Logo } from "./Logo";

export const NAV = [
  { href: "/shoes", label: "Shop all" },
  { href: "/shoes?category=running", label: "Running" },
  { href: "/shoes?category=football", label: "Football" },
  { href: "/shoes?category=lifestyle", label: "Lifestyle" },
  { href: "/shoes?new=1", label: "New" },
  { href: "/shoes?sale=1", label: "Sale" },
  { href: "/pre-order", label: "Pre-order" },
];

export function Header({ settings }: { settings: ShopSettings }) {
  return (
    <header className="sf-header">
      <div className="sf-wrap sf-header-inner">
        <Logo name={settings.shop_name} />
        <nav className="sf-nav" aria-label="Main">
          {NAV.map((n) => (
            <Link key={n.href} href={n.href}>
              {n.label}
            </Link>
          ))}
        </nav>
        <div className="sf-header-tools">
          <form className="sf-search" action="/shoes" role="search">
            <Search size={18} aria-hidden />
            <label htmlFor="q-desktop" className="sf-visually-hidden">
              Search shoes
            </label>
            <input
              id="q-desktop"
              name="q"
              type="search"
              placeholder="Search shoes, brands…"
              autoComplete="off"
              enterKeyHint="search"
            />
          </form>
          <HeaderTools nav={NAV} phone={settings.shop_phone} />
        </div>
      </div>
    </header>
  );
}
