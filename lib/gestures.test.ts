import { axisOf, FLING_SPEED, rubber, shouldFinish, SLOP, Velocity } from "@premium-shoe/brand/gestures";
import { describe, expect, it } from "vitest";

describe("rubber band", () => {
  it("starts close to the finger, then stiffens, never past the size", () => {
    expect(rubber(0, 800)).toBe(0);
    expect(rubber(10, 800)).toBeGreaterThan(5);
    const a = rubber(100, 800);
    const b = rubber(200, 800);
    expect(b - a).toBeLessThan(a); // the second 100 px moves less than the first
    expect(rubber(100_000, 800)).toBeLessThan(800);
  });
  it("keeps the sign", () => {
    expect(rubber(-100, 800)).toBeCloseTo(-rubber(100, 800));
  });
});

describe("finishing a swipe", () => {
  it("finishes past a quarter of the size", () => {
    expect(shouldFinish(101, 400, 0)).toBe(true);
    expect(shouldFinish(99, 400, 0)).toBe(false);
  });
  it("finishes on a quick flick even if short", () => {
    expect(shouldFinish(30, 400, FLING_SPEED)).toBe(true);
    expect(shouldFinish(SLOP - 1, 400, 2)).toBe(false); // a tap that twitched is not a flick
  });
  it("does not finish when flicked back the other way", () => {
    expect(shouldFinish(300, 400, -FLING_SPEED)).toBe(false);
  });
});

describe("axis lock", () => {
  it("waits for the slop, then picks the bigger move", () => {
    expect(axisOf(3, 4)).toBeNull();
    expect(axisOf(20, 5)).toBe("x");
    expect(axisOf(-4, -15)).toBe("y");
  });
});

describe("release velocity", () => {
  it("measures the last moments, and a finger that stopped reads as 0", () => {
    const v = new Velocity();
    v.add(0, 0);
    v.add(40, 50);
    v.add(80, 100);
    expect(v.get(100)).toBeCloseTo(0.8); // 40 px in the last 50 ms (the first sample fell out of the window)
    expect(v.get(300)).toBe(0);
  });
});
