import { describe, expect, it } from "vitest";
import { buildShowcaseTimeline } from "@/components/home/ios-showcase-scroll";

describe("buildShowcaseTimeline", () => {
  it("keeps the original two-project copy timing", () => {
    const timeline = buildShowcaseTimeline(2);

    expect(timeline.boundaries).toEqual([0.5]);
    expect(0.5 - timeline.copyLead).toBeCloseTo(0.42);
    expect(0.5 + timeline.copyTrail).toBeCloseTo(0.53);
  });

  it("turns the phone's back to the viewer at every project boundary", () => {
    for (const count of [2, 3, 4, 5]) {
      const timeline = buildShowcaseTimeline(count);

      expect(timeline.boundaries).toHaveLength(count - 1);
      for (const [index, boundary] of timeline.boundaries.entries()) {
        const stop = timeline.turnStops.findIndex((at) => Math.abs(at - boundary) < 1e-9);
        expect(timeline.turnDegrees[stop]).toBe(360 * index + 180);
      }
    }
  });

  it("produces strictly increasing stops and angles so reverse scrolling retraces the same path", () => {
    for (const count of [2, 3, 4, 5]) {
      const { turnStops, turnDegrees } = buildShowcaseTimeline(count);

      expect(turnStops[0]).toBe(0);
      expect(turnStops.at(-1)).toBe(1);
      for (let index = 1; index < turnStops.length; index += 1) {
        expect(turnStops[index]).toBeGreaterThan(turnStops[index - 1]);
        expect(turnDegrees[index]).toBeGreaterThan(turnDegrees[index - 1]);
      }
    }
  });
});
