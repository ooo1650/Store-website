import { describe, expect, it } from "vitest";

import { isEsewaFormUrl, payResultFrom } from "./esewa";

describe("isEsewaFormUrl", () => {
  it("allows eSewa's test and live form pages", () => {
    expect(isEsewaFormUrl("https://rc-epay.esewa.com.np/api/epay/main/v2/form")).toBe(true);
    expect(isEsewaFormUrl("https://epay.esewa.com.np/api/epay/main/v2/form")).toBe(true);
  });
  it("refuses anything else", () => {
    expect(isEsewaFormUrl("http://epay.esewa.com.np/api/epay/main/v2/form")).toBe(false);
    expect(isEsewaFormUrl("https://epay.esewa.com.np.evil.test/form")).toBe(false);
    expect(isEsewaFormUrl("https://evil.test/?epay.esewa.com.np")).toBe(false);
    expect(isEsewaFormUrl("javascript:alert(1)")).toBe(false);
    expect(isEsewaFormUrl("")).toBe(false);
  });
});

describe("payResultFrom", () => {
  it("reads only known results", () => {
    expect(payResultFrom("paid")).toBe("paid");
    expect(payResultFrom("pending")).toBe("pending");
    expect(payResultFrom("failed")).toBe("failed");
    expect(payResultFrom("PAID")).toBeNull();
    expect(payResultFrom(null)).toBeNull();
  });
});
