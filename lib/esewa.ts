/**
 * eSewa online payment, browser side. The API signs the form (it holds the secret); the browser only posts it to
 * eSewa, which sends the customer back through the API to /order?n=…&pay=paid|pending|failed.
 */
import { DEMO, publicFetch } from "./public-client";

export type EsewaForm = { action: string; fields: Record<string, string> };

/** Only ever post a customer to eSewa's own form pages (test or live). */
export function isEsewaFormUrl(url: string): boolean {
  try {
    const u = new URL(url);
    return u.protocol === "https:" && /^(rc-epay|epay)\.esewa\.com\.np$/.test(u.hostname);
  } catch {
    return false;
  }
}

export type PayResult = "paid" | "pending" | "failed";

/** The `pay` the API puts on the order link after eSewa; anything else is ignored. */
export function payResultFrom(raw: string | null): PayResult | null {
  return raw === "paid" || raw === "pending" || raw === "failed" ? raw : null;
}

/** Ask the API for a signed eSewa form for this order, then leave for eSewa. Throws PublicApiError on refusal. */
export async function payWithEsewa(number: string, phone: string): Promise<void> {
  const form = await publicFetch<EsewaForm>(`/api/public/orders/${encodeURIComponent(number)}/esewa/`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ phone }),
  });
  if (DEMO) {
    // Demo: no real eSewa. The simulated payment succeeds and we go straight back to the order page.
    window.location.assign((form as unknown as { demo_redirect: string }).demo_redirect);
    return;
  }
  if (!isEsewaFormUrl(form.action)) throw new Error("Unexpected payment page");
  const el = document.createElement("form");
  el.method = "POST";
  el.action = form.action;
  el.style.display = "none";
  for (const [name, value] of Object.entries(form.fields)) {
    const input = document.createElement("input");
    input.type = "hidden";
    input.name = name;
    input.value = value;
    el.appendChild(input);
  }
  document.body.appendChild(el);
  el.submit();
}
