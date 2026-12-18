import { render, screen } from "@testing-library/react";
import { notFound } from "next/navigation";
import { describe, expect, it, vi } from "vitest";
import FeaturedProjectDetailPage, {
  generateMetadata,
  generateStaticParams,
} from "@/app/projects/[slug]/page";
import { featuredProjectItems } from "@/lib/projects-data";

vi.mock("next/navigation", () => ({
  notFound: vi.fn(() => {
    throw new Error("NEXT_NOT_FOUND");
  }),
}));

describe("FeaturedProjectDetailPage", () => {
  it("generates static params for the final featured projects", () => {
    expect(generateStaticParams()).toEqual([
      { slug: "mannerpath" },
      { slug: "pulsecue-ios" },
      { slug: "tsurimeguri" },
      { slug: "barns" },
      { slug: "wincook" },
      { slug: "share-fit" },
      { slug: "aivy" },
      { slug: "tabflow" },
    ]);
  });

  it("renders a featured project detail page with real repository media", async () => {
    const page = await FeaturedProjectDetailPage({
      params: Promise.resolve({ slug: "wincook" }),
    });

    render(page);

    const project = featuredProjectItems.find((item) => item.slug === "wincook");
    expect(screen.getByRole("heading", { level: 1, name: "WinCook" })).toBeInTheDocument();
    expect(screen.getByText(project?.role ?? "")).toBeInTheDocument();
    expect(screen.getByRole("link", { name: /GitHubを見る/ })).toHaveAttribute(
      "href",
      project?.githubUrl
    );
    expect(screen.getAllByAltText("WinCookのREADMEに掲載されているアプリビジュアル").length).toBeGreaterThanOrEqual(1);
    expect(screen.getByAltText("WinCookのロゴ画像")).toBeInTheDocument();
  });

  it("separates in-progress and planned work on the PulseCue detail page", async () => {
    const page = await FeaturedProjectDetailPage({
      params: Promise.resolve({ slug: "pulsecue-ios" }),
    });

    render(page);

    expect(screen.getByRole("heading", { name: "現在取り組んでいること" })).toBeInTheDocument();
    expect(screen.getByRole("heading", { name: "未実装の予定" })).toBeInTheDocument();
    expect(
      screen.getByText("写真からの栄養推定（現在はモックの候補フローのみで、公開版には含めていない）")
    ).toBeInTheDocument();
  });

  it("leads released apps with the official App Store badge and their release status", async () => {
    const page = await FeaturedProjectDetailPage({
      params: Promise.resolve({ slug: "tsurimeguri" }),
    });

    render(page);

    expect(screen.getByRole("heading", { level: 1, name: "Tsurimeguri（つりめぐり）" })).toBeInTheDocument();
    expect(screen.getByText("App Store公開中")).toBeInTheDocument();
    const badge = screen.getByRole("link", { name: /Tsurimeguri（つりめぐり）をApp Storeでダウンロード/ });
    expect(badge).toHaveAttribute("href", "https://apps.apple.com/jp/app/id6845424040");
    expect(badge).toHaveAttribute("target", "_blank");
    expect(badge).toHaveAttribute("rel", "noopener noreferrer");
    expect(screen.getByAltText("Tsurimeguriのアプリアイコン")).toBeInTheDocument();
    expect(screen.queryByRole("link", { name: /GitHub/ })).not.toBeInTheDocument();
    expect(screen.getAllByText("App Store").length).toBeGreaterThanOrEqual(4);
  });

  it("does not present an unreleased app as downloadable", async () => {
    const page = await FeaturedProjectDetailPage({
      params: Promise.resolve({ slug: "mannerpath" }),
    });

    render(page);

    expect(screen.getAllByText("App Store提出準備中").length).toBeGreaterThanOrEqual(1);
    expect(screen.queryByText("App Store公開中")).not.toBeInTheDocument();
    expect(screen.queryByRole("link", { name: /App Storeでダウンロード/ })).not.toBeInTheDocument();
  });

  it("returns project metadata from the selected project", async () => {
    await expect(
      generateMetadata({
        params: Promise.resolve({ slug: "aivy" }),
      })
    ).resolves.toMatchObject({
      title: "AIVY | 制作詳細",
      description: "AIキャラクターとの会話体験を扱うメディアアプリ",
    });
  });

  it("renders the TabFlow detail page with the repository link", async () => {
    const page = await FeaturedProjectDetailPage({
      params: Promise.resolve({ slug: "tabflow" }),
    });

    render(page);

    expect(screen.getByRole("heading", { level: 1, name: "TabFlow" })).toBeInTheDocument();
    expect(screen.getByText(/Popup・Options・Background Service Worker/)).toBeInTheDocument();
    expect(screen.getByRole("link", { name: /GitHubを見る/ })).toHaveAttribute(
      "href",
      "https://github.com/Kounishiyuuki/tabflow"
    );
    expect(screen.queryByText("Project Media")).not.toBeInTheDocument();
  });

  it("renders app icons for PulseCue and Barns detail pages", async () => {
    const pulsecuePage = await FeaturedProjectDetailPage({
      params: Promise.resolve({ slug: "pulsecue-ios" }),
    });
    const { unmount } = render(pulsecuePage);

    expect(screen.getByAltText("PulseCueのアプリアイコン")).toBeInTheDocument();

    unmount();

    const barnsPage = await FeaturedProjectDetailPage({
      params: Promise.resolve({ slug: "barns" }),
    });
    render(barnsPage);

    expect(screen.getByAltText("Barnsのアプリアイコン")).toBeInTheDocument();
  });

  it("uses notFound for non-featured or stale project detail routes", async () => {
    await expect(
      FeaturedProjectDetailPage({
        params: Promise.resolve({ slug: "nexus-quant" }),
      })
    ).rejects.toThrow("NEXT_NOT_FOUND");

    expect(vi.mocked(notFound)).toHaveBeenCalled();
  });
});
