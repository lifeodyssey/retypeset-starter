---
title: フォルダを増やさない多言語ブログ運用
published: 2026-06-08
tags:
  - i18n
  - 多言語
  - Astro
  - Cloudflare Pages
  - SEO
categories:
  - ガイド
slug: multilingual-publishing-workflow
lang: ja
toc: true
---

静的ブログで翻訳記事を管理する際、言語ごとにディレクトリを分けると記事の対応関係が崩れがちです。Retypeset Odyssey ではファイル名サフィックスを使い、同じ記事の各言語版をひとつのフォルダに並べて管理します。

## 同じフォルダで翻訳を並べる

各記事は共通の `slug` を持ち、拡張子の前の言語コードで識別します。

- `content/posts/my-essay.md`（`lang: en`）→ `/posts/my-essay`
- `content/posts/my-essay.ja.md`（`lang: ja`）→ `/ja/posts/my-essay`
- `content/posts/my-essay.zh.md`（`lang: zh`）→ `/zh/posts/my-essay`

サイドバーの言語切り替えアイコンをクリックすると、現在の記事に対応する翻訳版へ直接移動できます。

## 言語ごとのフィードとメタデータ

設定した各言語に対して、次の出力が自動生成されます。

1. 言語別のサブタイトルおよびコレクション紹介文
2. 言語ごとのタグクラウド・カテゴリー・タイムライン
3. Atom（`/atom.xml`）および RSS（`/rss.xml`）フィード
4. 検索エンジン向けの正規 URL と `hreflang` リンク

さらにビルド時には `/llms.txt` と `/llms-full.txt` も生成されます。
