---
title: タイポグラフィ・数式・コード・図表ショーケース
published: 2026-06-12
tags:
  - KaTeX
  - Mermaid
  - コード
  - MDX
  - CI/CD
categories:
  - ショーケース
slug: math-code-and-diagrams
lang: ja
toc: true
---

技術記事は本文だけで完結することはまれです。この記事では、Retypeset Odyssey が KaTeX 数式、シンタックスハイライト付きコード、そしてビルド時に生成される Mermaid 図表をどのように美しく組み合わせるかを紹介します。

## 数式組版（KaTeX）

インライン数式 $O(n \log n)$ や $e^{i\pi} + 1 = 0$ は本文に自然に馴染み、ブロック数式ではフーリエ変換やガウス積分も明瞭に表示されます。

$$
\hat{f}(\xi) = \int_{-\infty}^{\infty} f(x)\, e^{-2\pi i x \xi}\, dx, \qquad \int_{-\infty}^{\infty} e^{-x^2}\, dx = \sqrt{\pi}
$$

## シンタックスハイライト

最小構成の `astro.config.ts` を用意するだけで、UnoCSS・MDX・KaTeX・Mermaid・Pagefind・多言語ルートが一括で有効になります。

```ts
import { defineConfig } from 'astro/config'
import retypeset from 'retypeset-odyssey/integration'

export default defineConfig({
  site: 'https://retypeset-starter.pages.dev',
  integrations: [retypeset()],
})
```

## ビルド時 Mermaid 図表

Mermaid ブロックは `astro build` 実行時にインライン SVG へ変換されるため、クライアント側に重い描画ライブラリを配信する必要がありません。

```mermaid
flowchart TD
    A["retypeset.config.yaml"] --> B["Zod 検証 + デフォルト統合"]
    C["content/posts/*.md"] --> D["Astro コンテンツレイヤー"]
    B --> E["retypeset() インテグレーション"]
    D --> E
    E --> F["多言語ルート (en / ja / zh)"]
    E --> G["KaTeX + Shiki + Mermaid SVG"]
    E --> H["Pagefind 検索 + RSS + llms.txt"]
    F --> I["静的 dist/ 出力"]
    G --> I
    H --> I
```

また、この記事の `CI/CD` タグのようにスラッシュを含むタグ名も安全に URL エンコードされます。

```mermaid
flowchart LR
    Commit["Git Push"] --> Install["pnpm install --frozen-lockfile"]
    Install --> Build["astro build"]
    Build --> Index["Pagefind インデックス生成"]
    Index --> Edge["静的エッジ配信"]
```

> 重い描画処理をビルド時に済ませることで、読者には軽快な表示速度を、運営者にはシンプルな静的ホスティングをもたらします。
