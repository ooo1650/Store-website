/** Money is integer paisa everywhere; format to "Rs 12,500" only here, for display. */
export function rs(paisa: number): string {
  const rupees = paisa / 100;
  const whole = Number.isInteger(rupees);
  return `Rs ${rupees.toLocaleString("en-IN", { minimumFractionDigits: whole ? 0 : 2, maximumFractionDigits: 2 })}`;
}

/** Plain rupees for JSON-LD / meta (e.g. "18500.00"). */
export function rupeesString(paisa: number): string {
  return (paisa / 100).toFixed(2);
}

export function discountPct(price: number, compareAt: number | null): number | null {
  if (!compareAt || compareAt <= price) return null;
  return Math.round((100 * (compareAt - price)) / compareAt);
}

const KTM = "Asia/Kathmandu";
export function dateTime(iso: string): string {
  return new Intl.DateTimeFormat("en-GB", {
    timeZone: KTM,
    day: "numeric",
    month: "short",
    hour: "numeric",
    minute: "2-digit",
  }).format(new Date(iso));
}

export const GENDER_LABEL: Record<string, string> = { men: "Men", women: "Women", unisex: "Unisex", kids: "Kids" };

export function sizeName(system: string, label: string): string {
  const s = { EU: "EU", UK: "UK", US_M: "US", US_W: "US W" }[system] ?? system;
  return `${s} ${label}`;
}

/** Nepali mobile: 10 digits starting 98 or 97; +977 / 977 prefix allowed (backend strips it). */
export function normalisePhone(value: string): string | null {
  let d = value.replace(/[\s\-().]/g, "");
  if (d.startsWith("+977")) d = d.slice(4);
  else if (d.startsWith("977") && d.length === 13) d = d.slice(3);
  return /^9[78]\d{8}$/.test(d) ? d : null;
}

export function telHref(phone: string): string {
  return `tel:${phone.replace(/[^\d+]/g, "")}`;
}

export function whatsappHref(phone: string, text: string): string | null {
  const d = normalisePhone(phone);
  return d ? `https://wa.me/977${d}?text=${encodeURIComponent(text)}` : null;
}

/** "25 Dec" for a release date (a plain YYYY-MM-DD in Kathmandu). */
export function shortDate(date: string): string {
  return new Date(`${date}T12:00:00+05:45`).toLocaleDateString("en-GB", {
    day: "numeric",
    month: "short",
    timeZone: "Asia/Kathmandu",
  });
}
