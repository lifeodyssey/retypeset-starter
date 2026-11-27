---
title: Retypeset Odyssey はじめの一歩
published: 2026-06-15
tags:
  - Astro
  - タイポグラフィ
  - i18n
  - Markdown
categories:
  - ガイド
slug: getting-started-with-retypeset
lang: ja
pin: 1
toc: true
---

Retypeset Odyssey は、英語・日本語・中国語の多言語執筆に対応した、タイポグラフィ重視の Astro ブログテーマです。テーマ本体をフォークして管理する代わりに、単一の npm パッケージとして導入できます。

リポジトリには執筆に必要な最小限のファイルだけを置きます。依存関係が 2 つだけの `package.json`、3 行の `astro.config.ts`、設定ファイル `retypeset.config.yaml`、そして Markdown / MDX ファイルを収める `content/` ディレクトリです。

## ミニマルな構成

記事一覧、ノート、日記、タグ、カテゴリー、タイムライン、Pagefind 検索、RSS/Atom フィード、OG 画像、`/llms.txt` まで、すべてのルートは統合プラグインによって自動生成されます。

```text
retypeset-starter/
├── package.json            # astro + retypeset-odyssey
├── astro.config.ts         # integrations: [retypeset()]
├── retypeset.config.yaml   # サイトタイトル・言語・フッター設定
└── content/
    ├── posts/              # slug.md, slug.ja.md, slug.zh.md
    ├── notes/              # 短い技術メモ
    ├── journals/           # 更新ログ
    └── about/              # 多言語のプロフィールページ
```

## 主な機能

- **多言語ルーティング**：英語・日本語・中国語の切り替えに対応し、サイドバーからワンクリックで移動できます。
- **技術記事向け機能**：KaTeX 数式、Shiki シンタックスハイライト、ビルド時の Mermaid SVG 図表描画を標準装備。
- **静的全文検索**：Pagefind により、サーバー不要で高速な記事検索を提供します。
- **フォルダベースのコレクション**：`content/` 配下にフォルダを追加するだけで一覧と詳細ルートが自動生成されます。

> 優れた組版は主張しすぎず、文章そのものを際立たせます。`retypeset.config.yaml` を編集して、サンプル記事をあなたのコンテンツに置き換えてみてください。
