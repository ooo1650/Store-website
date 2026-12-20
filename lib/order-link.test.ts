import { describe, expect, it } from "vitest";

import { orderHref, orderNumberFrom } from "./order-link";

describe("order links", () => {
  it("round-trips an order number through the URL", () => {
    const href = orderHref("PS-2612-0001");
    expect(href).toBe("/order?n=PS-2612-0001");
    expect(orderNumberFrom(new URL(href, "https://shop.test").searchParams.get("n"))).toBe("PS-2612-0001");
  });

  it("upper-cases and strips anything that is not part of an order number", () => {
    expect(orderNumberFrom("ps-2612-0001")).toBe("PS-2612-0001");
    expect(orderNumberFrom("PS-1<script>")).toBe("PS-1SCRIPT");
    expect(orderNumberFrom("x".repeat(50))).toHaveLength(20);
  });

  it("is empty when there is no number", () => {
    expect(orderNumberFrom(null)).toBe("");
  });
});
