import { describe, expect, it } from "vitest";
import { clearErrors, deliveryFor, EMPTY, freeDeliveryGap, serverErrors, validate, withChange } from "./form";

const filled = {
  ...EMPTY,
  full_name: "Sita Sharma",
  phone: "+977 981-2345678",
  province: "bagmati",
  district: "Kathmandu",
  city: "Kathmandu",
  street: "Near the temple",
  zone: "inside_valley",
};

describe("checkout form", () => {
  it("accepts a complete form, with +977 and dashes in the phone", () => {
    expect(validate(filled)).toEqual({});
  });

  it("flags every required field on an empty form", () => {
    expect(Object.keys(validate(EMPTY)).sort()).toEqual(
      ["city", "district", "full_name", "phone", "province", "street", "zone"].sort(),
    );
  });

  it("checks optional fields only when they're filled in", () => {
    const e = validate({ ...filled, alt_phone: "12345", email: "not-an-email" });
    expect(e.alt_phone).toBeTruthy();
    expect(e.email).toBeTruthy();
  });

  it("clears the district when the province changes", () => {
    expect(withChange(filled, "province", "koshi").district).toBe("");
  });

  it("picks the delivery zone from the district", () => {
    expect(withChange(EMPTY, "district", "Lalitpur").zone).toBe("inside_valley");
    expect(withChange(EMPTY, "district", "Kaski").zone).toBe("outside_valley");
  });

  it("clears the zone error when a district fills the zone in", () => {
    expect(clearErrors({ zone: "Choose", city: "Enter" }, "district")).toEqual({
      zone: undefined,
      district: undefined,
      city: "Enter",
    });
    const same = { city: "Enter" };
    expect(clearErrors(same, "phone")).toBe(same); // unchanged object: no re-render
  });

  it("reads field errors from the server, ignoring unknown keys", () => {
    expect(serverErrors({ phone: ["Bad number"], website: ["x"], detail: "y" })).toEqual({ phone: "Bad number" });
  });
});

describe("free delivery", () => {
  it("is off when the threshold is 0", () => {
    expect(deliveryFor(10_000, 99_999_999, 0)).toBe(10_000);
    expect(freeDeliveryGap(100, 0)).toBe(0);
  });
  it("is free from the threshold up, counted after the coupon", () => {
    expect(deliveryFor(10_000, 500_000, 500_000)).toBe(0);
    expect(deliveryFor(10_000, 499_999, 500_000)).toBe(10_000);
    expect(freeDeliveryGap(450_000, 500_000)).toBe(50_000);
    expect(freeDeliveryGap(500_000, 500_000)).toBe(0);
  });
});
