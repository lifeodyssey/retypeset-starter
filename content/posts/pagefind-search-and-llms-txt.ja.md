---
title: Pagefind 静的全文検索とビルド時 llms.txt
published: 2026-05-26
tags:
  - Astro
  - Pagefind
  - SEO
  - Cloudflare Pages
  - 多言語
  - i18n
  - ダークモード
  - KaTeX
categories:
  - ショーケース
slug: pagefind-search-and-llms-txt
lang: ja
toc: true
---

静的ブログでも外部検索サービスに頼らず高速な全文検索を実現できます。Retypeset Odyssey は Astro のビルド工程に Pagefind を組み込み、英語・日本語・中国語の記事検索を標準で提供します。

## サーバーレスな全文検索

`astro build` 実行時に `dist/pagefind/` 配下へ分割インデックスが生成され、検索クエリに必要な断片だけをオンデマンドで読み込みます。

## `/llms.txt` と `/llms-full.txt` の自動生成

RSS・Atom・サイトマップに加えて、ルート配下に `/llms.txt` と `/llms-full.txt` を自動出力し、ドキュメントツールや AI アシスタントが記事構造を容易に把握できるようにします。
