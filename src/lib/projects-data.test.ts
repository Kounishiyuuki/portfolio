import { describe, expect, it } from "vitest";
import {
  allWorkProjectItems,
  featuredProjectItems,
  getProjectsByFilter,
  isOnAppStore,
  projectFilterOptions,
  projectItems,
} from "@/lib/projects-data";

describe("projects data", () => {
  it("keeps the all filter aligned with the full project list", () => {
    expect(projectFilterOptions.map((option) => option.id)).toEqual([
      "all",
      "mobile",
      "web",
      "ai",
      "hackathon",
    ]);
    expect(getProjectsByFilter("all")).toEqual(projectItems);
  });

  it("filters projects by user-facing categories", () => {
    const mobileProjects = getProjectsByFilter("mobile");
    const webProjects = getProjectsByFilter("web");
    const aiProjects = getProjectsByFilter("ai");
    const hackathonProjects = getProjectsByFilter("hackathon");

    expect(mobileProjects.map((project) => project.title)).toEqual(["MannerPath", "PulseCue", "Tsurimeguri（つりめぐり）", "Barns", "WinCook", "Share Fit", "AIVY"]);
    expect(webProjects.map((project) => project.title)).toEqual(["TabFlow", "Portfolio"]);
    expect(aiProjects.map((project) => project.title)).toEqual(["WinCook", "AIVY"]);
    expect(hackathonProjects.map((project) => project.title)).toEqual(["WinCook", "Share Fit"]);
  });

  it("exports only showcase-ready featured projects", () => {
    expect(featuredProjectItems.map((project) => project.title)).toEqual(["MannerPath", "PulseCue", "Tsurimeguri（つりめぐり）", "Barns", "WinCook", "Share Fit", "AIVY", "TabFlow"]);
    expect(featuredProjectItems.every((project) => project.featured && project.showcase)).toBe(true);
    expect(featuredProjectItems.map((project) => project.href)).toEqual([
      "/projects/mannerpath",
      "/projects/pulsecue-ios",
      "/projects/tsurimeguri",
      "/projects/barns",
      "/projects/wincook",
      "/projects/share-fit",
      "/projects/aivy",
      "/projects/tabflow",
    ]);
  });

  it("provides real app icon assets for MannerPath, PulseCue and Barns", () => {
    expect(projectItems.find((project) => project.title === "MannerPath")?.appIcon).toEqual({
      src: "/images/projects/mannerpath/icon.png",
      alt: "MannerPathのアプリアイコン",
    });
    expect(projectItems.find((project) => project.title === "PulseCue")?.appIcon).toEqual({
      src: "/images/projects/pulsecue/icon.png",
      alt: "PulseCueのアプリアイコン",
    });
    expect(projectItems.find((project) => project.title === "Barns")?.appIcon).toEqual({
      src: "/images/projects/barns/icon.png",
      alt: "Barnsのアプリアイコン",
    });
  });

  it("keeps release readiness separate from a published release", () => {
    const mannerpath = projectItems.find((project) => project.slug === "mannerpath");

    expect(mannerpath?.status).toBe("App Store提出準備中");
    expect(mannerpath && isOnAppStore(mannerpath)).toBe(false);
    expect(projectItems.filter(isOnAppStore).map((project) => project.slug)).toEqual(["pulsecue-ios", "tsurimeguri"]);
  });

  it("labels every App Store release consistently and links to the verified listings", () => {
    const released = projectItems.filter(isOnAppStore);

    expect(released.every((project) => project.status === "App Store公開中")).toBe(true);
    expect(projectItems.filter((project) => project.status === "App Store公開中")).toEqual(released);
    expect(released.map((project) => project.appStore?.url)).toEqual([
      "https://apps.apple.com/jp/app/pulse-cue/id6827976006",
      "https://apps.apple.com/jp/app/id6845424040",
    ]);
  });

  it("adds Tsurimeguri with its official icon, real screens and no private repository link", () => {
    const tsurimeguri = projectItems.find((project) => project.slug === "tsurimeguri");

    expect(tsurimeguri?.appIcon?.src).toBe("/images/projects/tsurimeguri/icon.png");
    expect(tsurimeguri?.coverImage).toBe("/images/projects/tsurimeguri/store-1-gauge-screen.jpg");
    expect(tsurimeguri && "githubUrl" in tsurimeguri).toBe(false);
    // Unreleased v1.3 work stays out of the shipped feature list and is labelled where it is shown.
    expect(tsurimeguri?.features.some((feature) => feature.includes("福引"))).toBe(false);
    expect(tsurimeguri?.roadmap?.inProgress.some((item) => item.includes("v1.3"))).toBe(true);
    // Only the published version's screens are shown, all taken from the live App Store listing.
    expect(tsurimeguri?.screenshots?.every((image) => image.source === "App Store")).toBe(true);
  });

  it("shows MannerPath walking route alongside the existing screenshots", () => {
    expect(projectItems.find((project) => project.slug === "mannerpath")?.screenshots?.map((image) => image.src)).toEqual([
      "/images/projects/mannerpath/iphone-detail.png",
      "/images/projects/mannerpath/iphone-route.png",
      "/images/projects/mannerpath/watch-nearby.png",
    ]);
  });

  it("describes the released PulseCue and keeps unreleased work in the roadmap", () => {
    const pulsecue = projectItems.find((project) => project.slug === "pulsecue-ios");

    expect(pulsecue?.techStack).toContain("HealthKit（読み取りのみ）");
    expect(pulsecue?.features.some((feature) => feature.includes("写真からの栄養推定"))).toBe(false);
    expect(pulsecue?.roadmap?.planned.some((item) => item.includes("写真からの栄養推定"))).toBe(true);
  });

  it("frames Barns as a modest request-based MVP project", () => {
    const barns = projectItems.find((project) => project.title === "Barns");

    expect(barns).toMatchObject({
      kind: "依頼制作",
      status: "MVPまで構築",
      summary: "知人からの依頼をもとにMVPまで形にしたアプリ",
    });
    expect(barns?.description).toContain("知人からの依頼");
    expect(barns?.description).toContain("MVPまで構築");
  });

  it("keeps non-featured works separate from featured projects", () => {
    expect(allWorkProjectItems.map((project) => project.title)).toEqual(["Portfolio"]);
    expect(allWorkProjectItems.every((project) => !project.featured)).toBe(true);
  });
});
