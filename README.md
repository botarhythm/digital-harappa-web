This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app).

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.

---

## 運用メモ / Site Operational Notes

このリポジトリは [https://digital.harappa-daigaku.jp](https://digital.harappa-daigaku.jp) のソースです。
作業を行う AI / 開発者向けの運用情報を以下にまとめます。

### 現在のサイト状態（2026-05-21 時点）

第1期は **満員御礼（SOLD OUT）** のためエントリー受付を終了し、サイト全体は
「キャンセル待ち・第2期優先案内」の登録誘導モードで運用しています。

- 全ての申込導線 CTA は同一の Google フォーム（キャンセル待ち / 第2期案内兼用）へ
- Hero / Header / Entry / Footer のラベルは「キャンセル待ち・2期案内」「キャンセル待ち＆2期優先案内」等で統一
- Hero に「満員御礼 / 1st COHORT SOLD OUT」赤グラデの円形バッジ
- Entry セクション冒頭に `COHORT 01 SOLD OUT` バッジと SOLD OUT メッセージ
- 第1期の募集要項（specs, 日程, 申込条件, 流れ, キャンセルポリシー）は
  `opacity: 0.8` の「第1期 募集要項（参考情報）」として保持
- Entry 下部の動的「残り枠数」表示と条件分岐 CTA は非表示（後述のフラグでオフ）

### 申込フォーム URL

申込先 Google フォームの URL は以下のファイルに配置されています。差し替える際は
全ての箇所を同時に更新してください。

- `app/components/Entry.tsx`（上部の primary CTA、フラグオン時の動的 CTA 2 箇所）

現行 URL: `https://docs.google.com/forms/d/e/1FAIpQLSfwEmw1Cy6dneceC_bCtc6RvYdbI8x8mWVnUtNE5qgIOJb1pQ/viewform`

### 第2期開催時の復活手順

第2期の募集を開始する際は `app/components/Entry.tsx` 上部の以下の定数を `true`
に変更すると、残り枠数表示と動的 CTA（残り>0時の「エントリー」／残り0時の
「キャンセル待ち」分岐）が復活します。

```ts
// 第2期開催時に true へ変更すると、残り枠数表示と動的CTAが復活します。
const SHOW_REMAINING_SECTION = false;
```

合わせて以下も第2期向けに更新が必要になる可能性があります。

- `getRemainingSeats()` 内のスプレッドシート ID / GID（`app/components/Entry.tsx`）
- 定員（現状 `15 - responseCount`）
- `specs` 配列（Opening Day / Closing Day / Fee / Capacity）
- `conditions` 配列（申込条件）
- 各 CTA のラベル / Hero の「NEXT COHORT」表記 / SOLD OUT バッジ類

### 残り枠数 API（参考）

`getRemainingSeats()` は Google スプレッドシートの CSV エクスポートを
fetch し、タイムスタンプ行（`YYYY/MM/DD ` 始まり）の件数から残り枠を計算する
仕組みです（`{ next: { revalidate: 300 } }` で 5 分 ISR キャッシュ）。
スプレッドシート側は Google フォームと連携した回答ログ用シートを想定しています。

### AI / 開発者への注意

- 修正を加える際は **必ず `origin/main` 最新から作業ブランチを切ってください**。
  古いフォークやローカル feature ブランチからの修正は、過去にバージョン乖離による
  競合と陳腐化を起こしています。
- 申込フォーム URL、SOLD OUT 表示、`SHOW_REMAINING_SECTION` フラグなどの状態は
  本ファイルを正としてください。コンポーネント内のコメントとも整合させてください。


