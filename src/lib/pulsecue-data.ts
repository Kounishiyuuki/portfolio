import { createMailtoHref } from "@/lib/contact-data";

export type PulseCueSection = {
  title: string;
  paragraphs: readonly string[];
  items?: readonly string[];
};

export const pulseCueSupportPath = "/pulsecue/support";
export const pulseCuePrivacyPath = "/pulsecue/privacy";

// The app identifies itself to Open Food Facts with this address, so the public pages use it too.
export const pulseCueSupportEmail = "kounishi.dev@gmail.com";

export const pulseCueSupportMailtoHref = createMailtoHref(pulseCueSupportEmail, {
  subject: "Pulse Cue についてのお問い合わせ",
  bodyLines: ["お問い合わせの種類（不具合報告 / 機能についての質問・要望 / その他）:", "", "内容:", ""],
});

export const pulseCueAccountDeletionText =
  "Pulse Cueアカウントは、アプリ内の「マイページ → アカウント → アカウントを削除」（バージョン 1.0 では「設定 → アカウント → アカウントを削除」）から削除できます。";

export const pulseCuePrivacyEffectiveDate = "2026年10月30日";

// Set to the publication date (e.g. "2026年12月20日") when the revised policy goes live; null hides the line.
export const pulseCuePrivacyRevisedDate: string | null = "2026年12月18日";

export const pulseCueSupportSections: readonly PulseCueSection[] = [
  {
    title: "Pulse Cueについての問い合わせ",
    paragraphs: [
      "Pulse Cue の使い方やご不明な点については、下記のメールアドレスまでお問い合わせください。内容を確認のうえ、順次ご返信いたします。",
    ],
  },
  {
    title: "不具合報告",
    paragraphs: ["不具合を見つけた場合は、以下の情報を添えてお知らせいただけると調査がスムーズです。"],
    items: [
      "お使いの iPhone の機種と iOS のバージョン",
      "Pulse Cue のバージョン",
      "発生した画面と操作の手順",
      "可能であればスクリーンショット",
    ],
  },
  {
    title: "機能についての質問・要望",
    paragraphs: [
      "機能の使い方に関するご質問や、追加・改善してほしい機能のご要望もメールで受け付けています。",
    ],
  },
  {
    title: "アカウント削除について",
    paragraphs: [
      pulseCueAccountDeletionText,
      "削除するとサーバー上のアカウント情報（ユーザーID、メールアドレス、セッション情報など）とクラウド同期のデータが削除されます。Apple でサインインしていた場合は、Apple との連携も解除します。",
    ],
  },
];

export const pulseCuePrivacySections: readonly PulseCueSection[] = [
  {
    title: "1. 端末内に保存される記録",
    paragraphs: [
      "トレーニング、食事・栄養、体重、睡眠、ジム設定などの記録は、基本的にお使いの端末内に保存されます。これらの記録を Pulse Cue のサーバーへ送信することはありません（トレーニングの記録とルーティンは、§4 のクラウド同期をオンにした場合を除きます）。",
    ],
  },
  {
    title: "2. HealthKit（ヘルスケア）",
    paragraphs: [
      "Pulse Cue は、許可をいただいた場合に HealthKit から体重と睡眠のデータを読み取り、記録の入力補助に利用します。",
    ],
    items: [
      "HealthKit へのデータの書き込みは行いません。",
      "HealthKit から取得した健康情報を端末外へ送信しません。",
      "HealthKit 由来の健康情報を広告・マーケティングの目的で使用しません。",
    ],
  },
  {
    title: "3. アカウントとサインイン",
    paragraphs: [
      "Apple または Google でサインインした場合、認証とアカウント機能の提供のために、以下の情報を Pulse Cue のサーバーで扱う場合があります。",
    ],
    items: [
      "メールアドレス（Apple / Google から提供された場合。Apple の非公開リレーアドレスを含む）",
      "ユーザーID（Pulse Cue のユーザーID、サインインに使用したサービスの識別子）",
      "セッション管理情報（セッショントークン、端末名など）",
    ],
  },
  {
    title: "4. クラウド同期",
    paragraphs: [
      "クラウド同期を利用できるバージョンで同期をオンにした場合に限り、トレーニングの記録とルーティン（種目、回数、重量、時間、ルーティン名、メモ）を Pulse Cue のサーバーに保存し、同じアカウントでサインインした端末間で同期します。同期はいつでもオフにできます。",
    ],
  },
  {
    title: "5. トラッキング",
    paragraphs: [
      "Pulse Cue は、取得した情報をトラッキングや広告の目的で利用しません。他社のアプリや Web サイトをまたいだ追跡も行いません。",
    ],
  },
  {
    title: "6. 食品バーコード検索（Open Food Facts）",
    paragraphs: [
      "食品のバーコードを読み取った場合、食品の名前と栄養値を取得するために、バーコードの番号を Open Food Facts（外部の食品データベース）へ送信します。通信の仕組み上、IP アドレスも相手に届きます。",
      "Open Food Facts へ Pulse Cue のアカウントIDやメールアドレスは送信しません。アプリの名前とバージョン、開発者の連絡先だけを添えて送ります。",
      "Open Food Facts は、同団体のプライバシーポリシーで、訪問者の IP アドレスとアクセスログを最長3年保存すると公表しています。照会したバーコードがこのログに含まれる可能性があります。詳しくは同団体のプライバシーポリシーをご確認ください。",
    ],
  },
  {
    title: "7. 位置情報",
    paragraphs: [
      "位置情報は、許可した場合に「近くのジム」を探すときだけ、Apple マップ（MapKit）の検索範囲の中心として使います（約 100 m の精度、1 回だけ取得）。現在地と検索語は検索のために Apple のサービスへ送られ、Apple のプライバシーポリシーに従って扱われます。Pulse Cue のサーバーには送らず、端末にも保存しません。登録したジムは、名前と、入力した場合は公式サイトの URL だけを保存します。",
    ],
  },
  {
    title: "8. カメラ",
    paragraphs: ["カメラは、食品のバーコードと栄養成分表示を読み取るために使用します。画像は保存・送信しません。"],
  },
  {
    title: "9. アカウントの削除",
    paragraphs: [
      pulseCueAccountDeletionText,
      "削除すると、サーバー上のアカウント情報（ユーザーID、メールアドレス、セッション情報など）とクラウド同期のデータが削除されます。Apple でサインインしていた場合は、Apple との連携も解除します。",
    ],
  },
  {
    title: "10. お問い合わせ",
    paragraphs: ["本ポリシーに関するお問い合わせは、下記のメールアドレスまでご連絡ください。"],
  },
  {
    title: "11. 改定",
    paragraphs: ["本ポリシーの内容は、必要に応じて改定することがあります。改定した場合は本ページでお知らせします。"],
  },
];
