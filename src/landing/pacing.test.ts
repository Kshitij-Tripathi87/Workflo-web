import { describe, expect, test } from "bun:test";
import { gesture, interval, storyLength, wheelGain, wheelPixels } from "./pacing";

describe("cinematic pacing", () => {
  test("tiny gestures separated by a pause never enter the film", () => {
    const wheel = gesture();
    for (let i = 0; i < 10; i++) expect(wheel.push(20, 140, i * 410)).toBe(false);
  });
  test("one deliberate flick advances once, even with a long tail", () => {
    const wheel = gesture();
    expect(wheel.push(80, 140, 0)).toBe(false);
    expect(wheel.push(60, 140, 40)).toBe(true);
    for (let i = 1; i <= 30; i++) expect(wheel.push(65, 140, 40 + i * 50)).toBe(false);
    expect(wheel.push(160, 140, 2000)).toBe(true);
  });
  test("reversal, phase changes and line-mode mouse wheels", () => {
    const wheel = gesture();
    const delta = wheelPixels({ deltaY: 5, deltaMode: 1 } as WheelEvent);
    expect(wheel.push(delta, 100, 0)).toBe(false);
    expect(wheel.push(-delta, 100, 60)).toBe(false);
    expect(wheel.push(-delta, 100, 100)).toBe(true);
    expect(wheel.push(100, 100, 150)).toBe(true);
    wheel.reset();
    expect(wheel.push(100, 100, 160)).toBe(true);
  });
  test("a full wheel viewport advances less than half a chapter, with a final reading hold", () => {
    expect(wheelGain / interval).toBeLessThan(0.5);
    expect((storyLength - 4) * interval).toBeGreaterThan(0.8);
  });
});
