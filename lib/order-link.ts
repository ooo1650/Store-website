/** Links to the order page. The site is static, so one page serves every order: /order?n=PS-2612-0001. */
export function orderHref(number: string): string {
  return `/order?n=${encodeURIComponent(number)}`;
}

/** Order numbers look like PS-2612-0001; anything else in ?n= is cut down to that alphabet. */
export function orderNumberFrom(raw: string | null): string {
  return (raw ?? "")
    .toUpperCase()
    .replace(/[^A-Z0-9-]/g, "")
    .slice(0, 20);
}
