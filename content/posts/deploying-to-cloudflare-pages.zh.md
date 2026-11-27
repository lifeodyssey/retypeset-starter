---
title: 将极简内容仓库部署到 Cloudflare Pages
published: 2026-05-20
tags:
  - Astro
  - Cloudflare Pages
  - DevOps
  - SEO
  - Mermaid
categories:
  - 指南
slug: deploying-to-cloudflare-pages
lang: zh
toc: true
---

Retypeset Odyssey 会将全部页面、样式、SVG 图表与 Pagefind 搜索分片编译为纯静态文件输出至 `dist/`，部署到 Cloudflare Pages 时无需额外适配器或服务端函数。

## 推荐构建配置

在 Cloudflare Pages 中关联你的模板仓库并填写三项配置即可：

- **Build command**：`pnpm install --frozen-lockfile && pnpm build`
- **Build output directory**：`dist`
- **Environment variable**：`NODE_VERSION=22`

每次推送到主分支后，都会自动构建并全球边缘分发完整的静态站点。
