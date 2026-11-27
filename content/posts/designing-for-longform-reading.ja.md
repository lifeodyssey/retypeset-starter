---
title: 落ち着いた長文読書のためのデザイン設計
published: 2026-06-01
tags:
  - タイポグラフィ
  - デザイン
  - ダークモード
  - Pagefind
  - アクセシビリティ
categories:
  - デザイン
slug: designing-for-longform-reading
lang: ja
toc: true
---

心地よい読書体験は、紙の書籍が培ってきた余白・行長・コントラストのバランスから生まれます。Retypeset Odyssey は本文を主役に据え、装飾を抑えたレイアウトを採用しています。

## OKLCH によるライト／ダーク配色

ライトモードとダークモードの配色を OKLCH 空間で設計することで、目に優しい視覚的コントラストを保ちます。テーマ切り替えには View Transitions API を用い、`prefers-reduced-motion` 設定も尊重します。

```yaml
color:
  mode: light
  light:
    primary: oklch(25% 0.005 298)
    secondary: oklch(40% 0.005 298)
    background: oklch(96% 0.005 298)
    highlight: oklch(0.93 0.195089 103.2532 / 0.5)
  dark:
    primary: oklch(92% 0.005 298)
    secondary: oklch(77% 0.005 298)
    background: oklch(22% 0.005 298)
    highlight: oklch(0.93 0.195089 103.2532 / 0.2)
```

## 和文・中文・欧文の調和

日本語・中国語・英語が混在する記事でも読みやすさを損なわないよう、行間と約物のバランスを丁寧に整えています。

## ビルド時インデックスによる高速検索

サイドバーの検索アイコンから、Pagefind によるクライアント完結型の全文検索を利用できます。
