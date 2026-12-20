/** Checkout form fields and their rules. Pure functions: no React, no network (unit-tested in form.test.ts). */
import { normalisePhone } from "@/lib/format";
import { VALLEY_DISTRICTS } from "@/lib/nepal";

export type Field =
  | "full_name"
  | "phone"
  | "alt_phone"
  | "email"
  | "province"
  | "district"
  | "city"
  | "ward"
  | "street"
  | "delivery_note"
  | "zone"
  | "payment_method";
export type Values = Record<Field, string>;
export type Errors = Partial<Record<Field, string>>;

/** Blank form, in the order the fields appear on the page (used to focus the first error). */
export const EMPTY: Values = {
  full_name: "",
  phone: "",
  alt_phone: "",
  email: "",
  province: "",
  district: "",
  city: "",
  ward: "",
  street: "",
  delivery_note: "",
  zone: "",
  payment_method: "cod",
};
export const FIELDS = Object.keys(EMPTY) as Field[];

/** Same rules as the server, so most mistakes are caught before sending. The server still checks everything. */
export function validate(v: Values): Errors {
  const e: Errors = {};
  if (v.full_name.trim().length < 2) e.full_name = "Enter your full name.";
  if (!normalisePhone(v.phone)) e.phone = "Enter a 10-digit mobile number starting with 98 or 97.";
  if (v.alt_phone.trim() && !normalisePhone(v.alt_phone))
    e.alt_phone = "Enter a 10-digit mobile number starting with 98 or 97, or leave it empty.";
  if (v.email.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.email.trim()))
    e.email = "Check the email address, or leave it empty.";
  if (!v.province) e.province = "Choose your province.";
  if (!v.district) e.district = "Choose your district.";
  if (!v.city.trim()) e.city = "Enter your city or municipality.";
  if (v.street.trim().length < 3) e.street = "Tell us the street or a landmark so the rider can find you.";
  if (!v.zone) e.zone = "Choose where we deliver.";
  return e;
}

/** Apply one field change. A new province clears the district; a district picks the delivery zone. */
export function withChange(v: Values, field: Field, value: string): Values {
  const next = { ...v, [field]: value };
  if (field === "province") next.district = "";
  if (field === "district" && value) next.zone = VALLEY_DISTRICTS.has(value) ? "inside_valley" : "outside_valley";
  return next;
}

/** Errors to clear after a change: the field's own, plus the zone error when a district fills the zone in. */
export function clearErrors(errors: Errors, field: Field): Errors {
  if (!errors[field] && !(field === "district" && errors.zone)) return errors;
  return { ...errors, [field]: undefined, ...(field === "district" ? { zone: undefined } : {}) };
}

/** Field errors from a DRF 400 body ({"phone": ["..."]}), in form order. */
export function serverErrors(body: Record<string, unknown>): Errors {
  const out: Errors = {};
  for (const k of FIELDS) {
    const m = body[k];
    if (Array.isArray(m) && m.length) out[k] = String(m[0]);
  }
  return out;
}

/**
 * Delivery for these shoes: free once they cost at least `freeOver` after any coupon (0 = never free). Mirrors the
 * server's `delivery_for`; the server's figure is the one that counts.
 */
export function deliveryFor(charge: number, goodsPaisa: number, freeOver: number): number {
  return freeOver > 0 && goodsPaisa >= freeOver ? 0 : charge;
}

/** How much more (paisa) would make delivery free, or 0 when it already is or there is no free-delivery offer. */
export function freeDeliveryGap(goodsPaisa: number, freeOver: number): number {
  return freeOver > 0 && goodsPaisa < freeOver ? freeOver - goodsPaisa : 0;
}
