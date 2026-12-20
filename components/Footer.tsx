import { Clock, ExternalLink, Mail, MapPin, Phone } from "lucide-react";
import Link from "next/link";

import { telHref } from "@/lib/format";
import { POLICY_LINKS, SHOP_LINKS } from "@/lib/site";
import type { ShopSettings } from "@/lib/types";

import { Logo } from "./Logo";

export function socialLinks(s: ShopSettings) {
  return [
    { label: "Instagram", href: s.social_instagram },
    { label: "Facebook", href: s.social_facebook },
    { label: "TikTok", href: s.social_tiktok },
  ].filter((l) => l.href);
}

export function Footer({ settings: s }: { settings: ShopSettings }) {
  const social = socialLinks(s);
  return (
    <footer className="sf-footer">
      <div className="sf-wrap">
        <div className="sf-footer-grid">
          <div style={{ display: "grid", gap: 16, alignContent: "start" }}>
            <Logo name={s.shop_name} />
            <address>
              {s.shop_address && (
                <span style={{ display: "flex", gap: 8 }}>
                  <MapPin size={18} aria-hidden /> {s.shop_address}
                </span>
              )}
              {s.shop_hours && (
                <span style={{ display: "flex", gap: 8 }}>
                  <Clock size={18} aria-hidden /> {s.shop_hours}
                </span>
              )}
            </address>
          </div>
          <div className="sf-footer-contact">
            <h2>Visit or call</h2>
            <ul>
              {s.shop_phone && (
                <li>
                  <a href={telHref(s.shop_phone)}>
                    <Phone size={16} aria-hidden /> {s.shop_phone}
                  </a>
                </li>
              )}
              {s.shop_email && (
                <li>
                  <a href={`mailto:${s.shop_email}`}>
                    <Mail size={16} aria-hidden /> {s.shop_email}
                  </a>
                </li>
              )}
              {s.shop_map_url && (
                <li>
                  <a href={s.shop_map_url} target="_blank" rel="noopener noreferrer">
                    <MapPin size={16} aria-hidden /> Open in maps
                    <span className="sf-visually-hidden"> (opens in a new tab)</span>
                  </a>
                </li>
              )}
              {social.map((l) => (
                <li key={l.label}>
                  <a href={l.href} target="_blank" rel="noopener noreferrer">
                    <ExternalLink size={16} aria-hidden /> {l.label}
                    <span className="sf-visually-hidden"> (opens in a new tab)</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h2>Shop</h2>
            <ul>
              {SHOP_LINKS.map((l) => (
                <li key={l.href}>
                  <Link href={l.href}>{l.label}</Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h2>Help</h2>
            <ul>
              {POLICY_LINKS.map((l) => (
                <li key={l.href}>
                  <Link href={l.href}>{l.label}</Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
        <div className="sf-footer-base">
          <span>
            © {new Date().getFullYear()} {s.shop_name}, Kathmandu. Genuine shoes, Nepali prices.
          </span>
          <span>Prices in Nepali rupees, delivery charged at checkout.</span>
        </div>
      </div>
    </footer>
  );
}
