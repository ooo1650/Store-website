import { Clock, ExternalLink, Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import type { Metadata } from "next";

import { socialLinks } from "@/components/Footer";
import { InfoPage } from "@/components/InfoPage";
import { getSettings } from "@/lib/api";
import { telHref, whatsappHref } from "@/lib/format";
import { SITE_URL } from "@/lib/site";

export const metadata: Metadata = {
  title: "Contact",
  description: "Phone, address, map and opening hours of the shop in Kathmandu.",
  alternates: { canonical: "/contact" },
};

export default async function ContactPage() {
  const s = await getSettings();
  const wa = whatsappHref(s.shop_phone, "Hello!");
  const ld = {
    "@context": "https://schema.org",
    "@type": "ShoeStore",
    name: s.shop_name,
    url: SITE_URL,
    telephone: s.shop_phone || undefined,
    email: s.shop_email || undefined,
    address: s.shop_address
      ? { "@type": "PostalAddress", streetAddress: s.shop_address, addressCountry: "NP" }
      : undefined,
    hasMap: s.shop_map_url || undefined,
    sameAs: socialLinks(s).map((l) => l.href),
  };
  return (
    <InfoPage title="Visit or call us" lede="Questions about a size, an order or a pre-order? We answer the phone.">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(ld).replace(/</g, "\\u003c") }}
      />
      <div className="sf-contact-grid">
        {s.shop_phone && (
          <a className="sf-contact-card" href={telHref(s.shop_phone)}>
            <Phone size={22} aria-hidden />
            <div>
              <b>Call</b>
              <span>{s.shop_phone}</span>
            </div>
          </a>
        )}
        {wa && (
          <a className="sf-contact-card" href={wa} target="_blank" rel="noopener noreferrer">
            <MessageCircle size={22} aria-hidden />
            <div>
              <b>WhatsApp</b>
              <span>
                Message us any time<span className="sf-visually-hidden"> (opens in a new tab)</span>
              </span>
            </div>
          </a>
        )}
        {s.shop_address && (
          <div className="sf-contact-card">
            <MapPin size={22} aria-hidden />
            <div>
              <b>Shop</b>
              <span>{s.shop_address}</span>
              {s.shop_map_url && (
                <>
                  <br />
                  <a href={s.shop_map_url} target="_blank" rel="noopener noreferrer" className="sf-link">
                    Open in maps <ExternalLink size={14} aria-hidden />
                    <span className="sf-visually-hidden"> (opens in a new tab)</span>
                  </a>
                </>
              )}
            </div>
          </div>
        )}
        {s.shop_hours && (
          <div className="sf-contact-card">
            <Clock size={22} aria-hidden />
            <div>
              <b>Opening hours</b>
              <span>{s.shop_hours}</span>
            </div>
          </div>
        )}
        {s.shop_email && (
          <a className="sf-contact-card" href={`mailto:${s.shop_email}`}>
            <Mail size={22} aria-hidden />
            <div>
              <b>Email</b>
              <span>{s.shop_email}</span>
            </div>
          </a>
        )}
        {socialLinks(s).map((l) => (
          <a key={l.label} className="sf-contact-card" href={l.href} target="_blank" rel="noopener noreferrer">
            <ExternalLink size={22} aria-hidden />
            <div>
              <b>{l.label}</b>
              <span>
                New arrivals first<span className="sf-visually-hidden"> (opens in a new tab)</span>
              </span>
            </div>
          </a>
        ))}
      </div>
    </InfoPage>
  );
}
