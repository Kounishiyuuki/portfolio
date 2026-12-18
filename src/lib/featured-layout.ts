// Rows on the 12-column grid repeat this rhythm, so adding a project never needs a new class list.
const featuredRowPatterns = [[7, 5], [5, 7], [4, 4, 4]] as const;
const lgSpanClasses: Record<number, string> = {
  4: "lg:col-span-4",
  5: "lg:col-span-5",
  6: "lg:col-span-6",
  7: "lg:col-span-7",
  12: "lg:col-span-12",
};

export function getFeaturedLayoutClasses(total: number) {
  const spans: number[] = [];

  for (let row = 0; spans.length < total; row += 1) {
    const left = total - spans.length;
    let pattern: readonly number[] = featuredRowPatterns[row % featuredRowPatterns.length];

    // Avoid leaving a single card alone on the last row by switching between 2- and 3-card rows.
    if (left === 1) {
      pattern = [12];
    } else if (left < pattern.length || left - pattern.length === 1) {
      pattern = pattern.length === 3 ? [7, 5] : [4, 4, 4];
    }

    spans.push(...pattern.slice(0, left));
  }

  // On the 2-column (md) grid only an odd last card needs the full width.
  return spans.map((span, index) =>
    [index === total - 1 && total % 2 === 1 ? "md:col-span-2" : "md:col-span-1", lgSpanClasses[span]].join(" ")
  );
}
