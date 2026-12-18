import { describe, expect, it } from "vitest";
import { getFeaturedLayoutClasses } from "@/lib/featured-layout";

function lgSpans(total: number) {
  return getFeaturedLayoutClasses(total).map((classes) => Number(classes.match(/lg:col-span-(\d+)/)?.[1]));
}

function rowsOf(spans: number[]) {
  const rows: number[] = [];
  let current = 0;
  for (const span of spans) {
    current += span;
    if (current === 12) {
      rows.push(current);
      current = 0;
    }
  }
  return { rows, rest: current };
}

describe("getFeaturedLayoutClasses", () => {
  it("fills every 12-column row exactly for any project count", () => {
    for (let total = 1; total <= 14; total += 1) {
      const spans = lgSpans(total);
      expect(spans).toHaveLength(total);
      expect(rowsOf(spans).rest).toBe(0);
    }
  });

  it("never leaves a single card alone on the last row when there are several cards", () => {
    for (let total = 2; total <= 14; total += 1) {
      expect(lgSpans(total).at(-1)).not.toBe(12);
    }
  });

  it("widens only an odd last card on the two-column grid", () => {
    expect(getFeaturedLayoutClasses(3).map((classes) => classes.split(" ")[0])).toEqual([
      "md:col-span-1",
      "md:col-span-1",
      "md:col-span-2",
    ]);
    expect(getFeaturedLayoutClasses(8).every((classes) => classes.startsWith("md:col-span-1"))).toBe(true);
  });
});
