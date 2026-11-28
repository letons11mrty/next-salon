This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app).

## Getting Started

Install dependencies first:

```bash
npm install
```

Then run the development server:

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

Windows PowerShell で `npm.ps1` の実行が拒否される場合は、`npm.cmd install`、
`npm.cmd run dev` を使用してください。

店舗一覧・詳細・予約ページは Firebase の設定なしで利用できます。
Google ログインを利用する場合は `.env.example` を `.env.local` にコピーし、
Firebase プロジェクトの設定値を入力して開発サーバーを再起動してください。

## slug を使ったダイナミックルーティング

`app/shop/[slug]/page.tsx` が URL の `slug` を受け取り、対応する店舗の詳細を表示します。
Next.js の `params` は Promise のため、`await params` で取得しています。

| 店舗 | 詳細ページ | 予約ページ |
| --- | --- | --- |
| atelier toi | `/shop/atelier-toi` | `/shop/atelier-toi/book` |
| nook by linen | `/shop/nook-by-linen` | `/shop/nook-by-linen/book` |
| morrow skin hair | `/shop/morrow-skin-hair` | `/shop/morrow-skin-hair/book` |

`/shop` の「詳細を見る」から各店舗へ移動できます。詳細ページの「この店舗で予約する」から、
同じ slug の予約ページへ移動できます。存在しない slug は 404 になります。
従来の ID を使った URL（例: `/shop/1`）も引き続き利用できます。

slug は `data/MockData.ts` の各店舗に定義し、メニュー・スタッフの取得には店舗 ID を使用しています。
アプリを 3000 番以外のポートで起動する場合は、`.env.local` に
`NEXT_PUBLIC_APP_URL=http://localhost:起動ポート` を設定してください。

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
