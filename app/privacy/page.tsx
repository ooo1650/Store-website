import type { Metadata } from "next";

import { InfoPage } from "@/components/InfoPage";
import { getSettings } from "@/lib/api";

export const metadata: Metadata = {
  title: "Privacy",
  description: "What we collect when you order, and what we do with it.",
  alternates: { canonical: "/privacy" },
};

export default async function PrivacyPage() {
  const s = await getSettings();
  return (
    <InfoPage title="Privacy" lede="We collect only what we need to deliver your shoes.">
      <div className="sf-prose">
        <h2>What we collect</h2>
        <ul>
          <li>
            When you order: your name, mobile number(s), delivery address, optional email and note, and what you bought.
          </li>
          <li>
            If you pay by eSewa, Khalti or bank: the payment screenshot you upload. It is stored privately and only shop
            staff can see it.
          </li>
          <li>
            Your bag and the contact details you typed are kept in your own browser (local storage) so you don&apos;t
            have to type them again. Clear your browser data to remove them.
          </li>
        </ul>
        <h2>What we use it for</h2>
        <p>
          To call you to confirm, deliver your order, handle exchanges, and keep the shop&apos;s sales records. We
          don&apos;t sell or share your details, except with the courier who delivers your parcel.
        </p>
        <h2>Cookies and tracking</h2>
        <p>This website doesn&apos;t use advertising cookies or third-party trackers.</p>
        <h2>Your choices</h2>
        <p>
          Ask us to see, correct or delete your details{s.shop_email ? ` at ${s.shop_email}` : ""}
          {s.shop_phone ? ` or on ${s.shop_phone}` : ""}. We keep order records as long as the law requires for business
          accounts.
        </p>
      </div>
    </InfoPage>
  );
}
