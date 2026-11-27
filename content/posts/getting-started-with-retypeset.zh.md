---
title: 开始使用 Retypeset Odyssey
published: 2026-06-15
tags:
  - Astro
  - 排版
  - i18n
  - Markdown
categories:
  - 指南
slug: getting-started-with-retypeset
lang: zh
pin: 1
toc: true
---

Retypeset Odyssey 是一款以排印与阅读体验为先的 Astro 博客主题，原生支持中、英、日三语长文写作。你无需复刻整套主题源码并在日后手动合并更新，只需将其作为一个普通的 npm 包安装即可。

你的内容仓库可以保持极简：只包含两个依赖的 `package.json`、三行 `astro.config.ts`、一份 `retypeset.config.yaml` 配置文件，以及存放 Markdown 或 MDX 文章的 `content/` 目录。

## 极简目录结构

你在本演示站中看到的全部页面——文章、笔记、日记、标签、分类、时间线、站内搜索、RSS/Atom 订阅、Open Graph 卡片以及 `/llms.txt`——均由主题集成自动注入。

```text
retypeset-starter/
├── package.json            # astro + retypeset-odyssey
├── astro.config.ts         # integrations: [retypeset()]
├── retypeset.config.yaml   # 站点标题、语言、页脚与集合配置
└── content/
    ├── posts/              # slug.md, slug.ja.md, slug.zh.md
    ├── notes/              # 简短笔记
    ├── journals/           # 写作日志
    └── about/              # 多语言关于页面
```

## 核心特性

- **原生多语言支持**：开箱支持英文、日文与中文路由切换（另内置多种界面语言），侧边栏一键切换。
- **技术写作友好**：内置 KaTeX 数学公式、Shiki 代码高亮与构建期 Mermaid 矢量图表渲染。
- **静态全文搜索**：基于 Pagefind，无需任何后端服务即可获得毫秒级检索体验。
- **基于文件夹的内容集合**：在 `content/` 下新增任意文件夹即可自动生成列表页与详情页。
- **面向 AI 代理的文档输出**：构建时自动生成 `/llms.txt` 与 `/llms-full.txt`，并附带 `AI_USAGE.md` 配置手册。

> 好的排版应当隐于无形，让内容自然呼吸。修改 `retypeset.config.yaml` 中的站点信息后，即可将这里的示例文章替换为你自己的文字。
