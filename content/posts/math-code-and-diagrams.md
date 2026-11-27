---
title: Typography, Math, Code, and Diagrams
published: 2026-06-12
tags:
  - Astro
  - Typography
  - KaTeX
  - Mermaid
  - MDX
  - Markdown
  - CI/CD
categories:
  - Showcase
slug: math-code-and-diagrams
lang: en
toc: true
---

Technical articles rarely consist of prose alone. This sample post demonstrates how Retypeset Odyssey pairs clean book-inspired typography with KaTeX equations, syntax-highlighted code blocks, and Mermaid diagrams compiled at build time.

## Mathematical Typesetting

Inline notation like $O(n \log n)$ and $e^{i\pi} + 1 = 0$ aligns seamlessly with surrounding text, while display blocks handle multi-term formulas such as the continuous Fourier transform:

$$
\hat{f}(\xi) = \int_{-\infty}^{\infty} f(x)\, e^{-2\pi i x \xi}\, dx, \qquad \int_{-\infty}^{\infty} e^{-x^2}\, dx = \sqrt{\pi}
$$

## Syntax-Highlighted Code

A consumer site only needs a minimal `astro.config.ts` to activate UnoCSS, MDX, KaTeX, Mermaid, Pagefind, and localized route injection:

```ts
import { defineConfig } from 'astro/config'
import retypeset from 'retypeset-odyssey/integration'

export default defineConfig({
  site: 'https://retypeset-starter.pages.dev',
  integrations: [retypeset()],
})
```

## Architecture Diagrams with Mermaid

Mermaid fenced blocks compile into crisp inline SVGs during `astro build`, so readers see sharp vector diagrams without shipping a heavy client-side diagram runtime.

Below is how the theme integration transforms your minimal starter repository into a static trilingual site:

```mermaid
flowchart TD
    A["retypeset.config.yaml"] --> B["Zod Validation + Deep Merge"]
    C["content/posts/*.md"] --> D["Astro Content Layer"]
    B --> E["retypeset() Integration"]
    D --> E
    E --> F["Localized Routes (en / ja / zh)"]
    E --> G["KaTeX + Shiki + Mermaid SVG"]
    E --> H["Pagefind Index + RSS + llms.txt"]
    F --> I["Static dist/ Bundle"]
    G --> I
    H --> I
```

Every diagram adapts cleanly to the reading column width and pairs naturally with explanatory prose. You can also visualize multi-stage deployment pipelines — notice the `CI/CD` tag on this post, which exercises slash-safe URL encoding in tag routes:

```mermaid
flowchart LR
    Commit["Git Push"] --> Install["pnpm install --frozen-lockfile"]
    Install --> Build["astro build"]
    Build --> Index["Pagefind Indexing"]
    Index --> Edge["Static Edge Deploy"]
```

## Tables and Blockquotes

| Feature | Engine | Build-Time | Client Runtime |
| :--- | :--- | :--- | :--- |
| Math | KaTeX (`rehype-katex`) | Yes | CSS + fonts only |
| Diagrams | Mermaid (`rehype-mermaid`) | Yes | Inline SVG |
| Search | Pagefind (`astro-pagefind`) | Yes | On-demand WASM |
| Feeds | Atom / RSS + `/llms.txt` | Yes | None |

> Keep complex rendering in the build step whenever possible — readers get instant first paint, and static hosting remains effortless.
