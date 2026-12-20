import "@premium-shoe/brand/tokens.css";
import "@premium-shoe/brand/base.css";
import "./globals.css";

import type { Metadata, Viewport } from "next";

import { CartDrawer } from "@/components/CartDrawer";
import { Elastic } from "@/components/Elastic";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { OfferBar } from "@/components/OfferBar";
import { PageTransition } from "@/components/PageTransition";
import { PromoPopup } from "@/components/PromoPopup";
import { getPromotions, getSettings } from "@/lib/api";
import { CartProvider } from "@/lib/cart";
import { accentVars } from "@/lib/color";
import { archivo, inter } from "@/lib/fonts";
import { SITE_URL } from "@/lib/site";

export async function generateMetadata(): Promise<Metadata> {
  const s = await getSettings();
  return {
    metadataBase: new URL(SITE_URL),
    title: { default: `${s.shop_name}: genuine sports shoes in Nepal`, template: `%s · ${s.shop_name}` },
    description:
      "Running, football, basketball and lifestyle shoes from a Kathmandu shop. Order online, we call to confirm. Cash on delivery.",
    applicationName: s.shop_name,
    openGraph: { siteName: s.shop_name, type: "website", locale: "en_NP" },
    twitter: { card: "summary_large_image" },
    formatDetection: { telephone: false },
    ...(process.env.NEXT_PUBLIC_DEMO === "1" && { robots: { index: false, follow: false } }),
  };
}

export const viewport: Viewport = { themeColor: "#F6F5F2", width: "device-width", initialScale: 1 };

export default async function RootLayout({ children }: { children: React.ReactNode }) {
  const [settings, promo] = await Promise.all([getSettings(), getPromotions()]);
  const renderedAt = promo.now ? Date.parse(promo.now) : 0;
  return (
    <html
      lang="en"
      className={`${archivo.variable} ${inter.variable}`}
      style={accentVars(settings.accent_color) as React.CSSProperties}
    >
      <body>
        <a className="sf-skip" href="#main">
          Skip to content
        </a>
        <CartProvider>
          {/* the page as one piece, so it can stretch at its ends (Elastic.tsx); nothing position: fixed inside */}
          <div id="sf-shell">
            {process.env.NEXT_PUBLIC_DEMO === "1" && (
              <p className="sf-demo-bar" role="note">
                Demo shop: orders and payments are simulated and stay in this browser. Nothing is sent or charged.
              </p>
            )}
            <OfferBar bars={promo.bars} renderedAt={renderedAt} />
            <Header settings={settings} />
            <main id="main" tabIndex={-1}>
              <PageTransition>{children}</PageTransition>
            </main>
            <Footer settings={settings} />
          </div>
          <CartDrawer />
          <PromoPopup popups={promo.popups} />
          <Elastic />
        </CartProvider>
      </body>
    </html>
  );
}
