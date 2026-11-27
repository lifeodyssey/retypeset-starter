---
title: 排版、公式、代码与图表展示
published: 2026-06-12
tags:
  - KaTeX
  - Mermaid
  - 代码
  - MDX
  - CI/CD
categories:
  - 示例
slug: math-code-and-diagrams
lang: zh
toc: true
---

技术写作很少只由纯文本构成。本文展示 Retypeset Odyssey 如何将克制的书卷排版与 KaTeX 数学公式、代码高亮以及构建期 Mermaid 矢量图表融合在同一篇长文中。

## 数学公式排版

行内公式如 $O(n \log n)$ 与 $e^{i\pi} + 1 = 0$ 与正文基线自然对齐；独立公式块同样清晰锐利，例如连续傅里叶变换与高斯积分：

$$
\hat{f}(\xi) = \int_{-\infty}^{\infty} f(x)\, e^{-2\pi i x \xi}\, dx, \qquad \int_{-\infty}^{\infty} e^{-x^2}\, dx = \sqrt{\pi}
$$

## 语法高亮代码块

使用主题集成后，只需三行 `astro.config.ts` 即可同时启用 UnoCSS、MDX、KaTeX、Mermaid、Pagefind 与多语言路由：

```ts
import { defineConfig } from 'astro/config'
import retypeset from 'retypeset-odyssey/integration'

export default defineConfig({
  site: 'https://retypeset-starter.pages.dev',
  integrations: [retypeset()],
})
```

## 构建期 Mermaid 架构图

Mermaid 代码块会在 `astro build` 阶段编译为内联 SVG，既保证高分屏清晰度，又无需在浏览器端加载庞大的渲染脚本：

```mermaid
flowchart TD
    A["retypeset.config.yaml"] --> B["Zod 校验与默认配置合并"]
    C["content/posts/*.md"] --> D["Astro 内容层"]
    B --> E["retypeset() 主题集成"]
    D --> E
    E --> F["多语言路由 (en / ja / zh)"]
    E --> G["KaTeX + Shiki + Mermaid SVG"]
    E --> H["Pagefind 索引 + RSS + llms.txt"]
    F --> I["静态 dist/ 构建产物"]
    G --> I
    H --> I
```

文章标签中还包含了带斜杠的 `CI/CD`，用于演示主题对特殊字符标签路径的安全编码支持：

```mermaid
flowchart LR
    Commit["Git 推送"] --> Install["pnpm install --frozen-lockfile"]
    Install --> Build["astro build"]
    Build --> Index["Pagefind 构建索引"]
    Index --> Edge["静态边缘部署"]
```

## 表格与引用

| 能力 | 底层引擎 | 构建期渲染 | 客户端开销 |
| :--- | :--- | :--- | :--- |
| 数学公式 | KaTeX (`rehype-katex`) | 是 | 仅样式与字体 |
| 矢量图表 | Mermaid (`rehype-mermaid`) | 是 | 内联 SVG |
| 全文搜索 | Pagefind (`astro-pagefind`) | 是 | 按需加载 WASM |
| 订阅与摘要 | Atom / RSS + `/llms.txt` | 是 | 无 |

> 将繁重的渲染尽量前移到构建阶段，读者获得首屏即达的阅读体验，站点也保持纯粹的静态部署能力。
