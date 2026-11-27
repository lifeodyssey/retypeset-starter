---
title: Pagefind 静态搜索与构建期 llms.txt
published: 2026-05-26
tags:
  - Astro
  - Pagefind
  - SEO
  - Cloudflare Pages
  - 多语言
  - i18n
  - 深色模式
  - KaTeX
categories:
  - 示例
slug: pagefind-search-and-llms-txt
lang: zh
toc: true
---

静态博客无需依赖第三方搜索服务也能提供出色的站内检索体验。Retypeset Odyssey 将 Pagefind 直接集成在 Astro 构建流程中，开箱即支持中、英、日三语全文搜索。

## 零后端静态全文检索

在执行 `astro build` 时，Pagefind 会自动将生成的页面索引为按需加载的分片文件并输出到 `dist/pagefind/`。点击侧边栏搜索图标即可在浅色与深色模式下流畅检索文章。

## 面向 AI 的 `/llms.txt` 输出

除 RSS、Atom 与 Sitemap 外，主题还会在站点根目录自动生成：

- `/llms.txt`：站点简介与文章索引列表
- `/llms-full.txt`：包含完整正文的 Markdown 汇总，便于文档工具与 AI 助手直接读取

你可以在 `retypeset.config.yaml` 中通过 `seo.llms.featured` 指定精选文章，或留空以自动包含默认语言的全部文章。
