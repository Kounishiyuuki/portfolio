import { render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import { IosShowcaseScroll } from "@/components/home/ios-showcase-scroll";

function stubViewport(matchingQueries: (query: string) => boolean) {
  vi.stubGlobal(
    "matchMedia",
    vi.fn((query: string) => ({
      matches: matchingQueries(query),
      media: query,
      addEventListener: vi.fn(),
      removeEventListener: vi.fn(),
    }))
  );
}

describe("IosShowcaseScroll", () => {
  afterEach(() => {
    vi.unstubAllGlobals();
  });

  it("falls back to the static layout on screens too short for the pinned stage", () => {
    // e.g. a phone in landscape (844x390) or a 320x568 phone.
    stubViewport((query) => query.startsWith("(max-height:"));

    render(<IosShowcaseScroll />);

    expect(screen.getByRole("region", { name: "主軸にしているiOSアプリ" })).toBeInTheDocument();
    expect(document.getElementById("ios-showcase-static")).not.toBeNull();
    expect(screen.getByRole("link", { name: /Tsurimeguri（つりめぐり）をApp Storeでダウンロード/ })).toBeVisible();
    expect(screen.getByRole("link", { name: /PulseCueをApp Storeでダウンロード/ })).toBeVisible();
  });
});
