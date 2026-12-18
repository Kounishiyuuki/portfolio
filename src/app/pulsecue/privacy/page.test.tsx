import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import PulseCuePrivacyPage from "@/app/pulsecue/privacy/page";
import { pulseCueSupportEmail } from "@/lib/pulsecue-data";

describe("PulseCuePrivacyPage", () => {
  it("renders the policy heading, effective date, and key disclosures", () => {
    const { container } = render(<PulseCuePrivacyPage />);

    expect(
      screen.getByRole("heading", { level: 1, name: "Pulse Cue プライバシーポリシー" })
    ).toBeInTheDocument();
    expect(screen.getByText("制定日: 2026年10月30日 / 改定日: 2026年12月18日")).toBeInTheDocument();
    expect(screen.getByText("HealthKit へのデータの書き込みは行いません。")).toBeInTheDocument();
    expect(screen.getByText(/Open Food Facts へ Pulse Cue のアカウントIDやメールアドレスは送信しません/)).toBeInTheDocument();
    expect(screen.getByText(/マイページ → アカウント → アカウントを削除/)).toBeInTheDocument();

    const text = container.textContent ?? "";
    expect(screen.getByText(/クラウド同期を利用できるバージョンで同期をオンにした場合に限り/)).toBeInTheDocument();
    expect(screen.getByText(/Pulse Cue のサーバーには送らず、端末にも保存しません/)).toBeInTheDocument();
    expect(text).toContain("kounishi.dev@gmail.com");
    expect(text).not.toContain("kounishi.y@gmail.com");
    for (const excluded of ["クラウドバックアップ", "Apple Watch", "サブスクリプション", "AI"]) {
      expect(text).not.toContain(excluded);
    }
  });

  it("links to the support email and the support page", () => {
    render(<PulseCuePrivacyPage />);

    expect(screen.getByRole("link", { name: "メールで問い合わせる" })).toHaveAttribute(
      "href",
      expect.stringContaining(`mailto:${pulseCueSupportEmail}`)
    );
    expect(screen.getByRole("link", { name: "サポートページ" })).toHaveAttribute("href", "/pulsecue/support");
  });
});
