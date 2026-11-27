---
title: Cloudflare Pages へのシンプルな静的デプロイ
published: 2026-05-20
tags:
  - Astro
  - Cloudflare Pages
  - DevOps
  - SEO
  - Mermaid
categories:
  - ガイド
slug: deploying-to-cloudflare-pages
lang: ja
toc: true
---

Retypeset Odyssey はすべてのページ、スタイル、SVG 図表、Pagefind インデックスを `dist/` 配下の静的ファイルとして出力するため、Cloudflare Pages へのデプロイに特別なアダプター設定は不要です。

## 推奨ビルド設定

- **Build command**: `pnpm install --frozen-lockfile && pnpm build`
- **Build output directory**: `dist`
- **Environment variable**: `NODE_VERSION=22`

デフォルトブランチへプッシュするだけで、圧縮済みの静的サイトと OGP 画像、各種フィードが自動的にエッジへ配信されます。
