---
title: 无需目录分裂的多语言写作流
published: 2026-06-08
tags:
  - i18n
  - 多语言
  - Astro
  - Cloudflare Pages
  - SEO
categories:
  - 指南
slug: multilingual-publishing-workflow
lang: zh
toc: true
---

在静态博客中维护多语言译文时，按语言拆分多层目录往往容易导致文件逐渐失步。Retypeset Odyssey 采用同目录文件名后缀约定，让同一篇文章的各语言版本始终并肩存放。

## 同目录并排管理

同一篇文章共享一个 `slug`，仅通过后缀区分语言版本：

- `content/posts/my-essay.md`（`lang: en`）→ `/posts/my-essay`
- `content/posts/my-essay.ja.md`（`lang: ja`）→ `/ja/posts/my-essay`
- `content/posts/my-essay.zh.md`（`lang: zh`）→ `/zh/posts/my-essay`

当读者点击侧边栏的语言切换图标时，主题会自动跳转到当前文章对应的译文版本；在列表与聚合页则按配置顺序切换站点语言。

## 本地化元数据与订阅源

每个已启用的语言都会自动生成完整的独立体验：

1. 副标题与内容集合导语（通过 `retypeset.config.yaml` 多语言映射配置）
2. 对应语言的标签云、分类归档与时间线
3. 独立的 Atom（`/atom.xml`）与 RSS（`/rss.xml`）订阅源
4. 完善的规范链接与 `hreflang` 标记，提升搜索引擎收录质量

构建阶段还会自动生成 `/llms.txt` 与 `/llms-full.txt`，便于文档检索器与 AI 助手快速理解站点内容。
