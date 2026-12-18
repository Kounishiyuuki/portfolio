import { render, screen, within } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { IosShowcaseStatic, iosShowcaseProjects } from "@/components/home/ios-showcase-static";

describe("IosShowcaseStatic", () => {
  it("shows MannerPath, PulseCue and Tsurimeguri in order with their current status", () => {
    render(<IosShowcaseStatic />);

    expect(iosShowcaseProjects.map((project) => project.title)).toEqual([
      "MannerPath",
      "PulseCue",
      "Tsurimeguri（つりめぐり）",
    ]);
    expect(iosShowcaseProjects.map((project) => project.screen)).toEqual([
      "/images/projects/mannerpath/iphone-nearby.png",
      "/images/projects/pulsecue/runner-active.png",
      "/images/projects/tsurimeguri/store-1-gauge-screen.jpg",
    ]);
    const region = screen.getByRole("region", { name: "主軸にしているiOSアプリ" });
    expect(within(region).getByText("App Store提出準備中")).toBeInTheDocument();
    expect(within(region).getAllByText("App Store公開中")).toHaveLength(2);
    expect(within(region).getByText(/PulseCueとTsurimeguri（つりめぐり）はApp Storeで公開中です。/)).toBeInTheDocument();
  });

  it("links only released apps to their App Store listings", () => {
    render(<IosShowcaseStatic />);

    expect(screen.getByRole("link", { name: /PulseCueをApp Storeでダウンロード/ })).toHaveAttribute(
      "href",
      "https://apps.apple.com/jp/app/pulse-cue/id6827976006"
    );
    expect(screen.getByRole("link", { name: /Tsurimeguri（つりめぐり）をApp Storeでダウンロード/ })).toHaveAttribute(
      "href",
      "https://apps.apple.com/jp/app/id6845424040"
    );
    expect(screen.queryByRole("link", { name: /MannerPathをApp Storeでダウンロード/ })).not.toBeInTheDocument();
  });
});
