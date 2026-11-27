---
title: 面向沉浸长文阅读的排版设计
published: 2026-06-01
tags:
  - 排版
  - 设计
  - 深色模式
  - Pagefind
  - 无障碍
categories:
  - 设计
slug: designing-for-longform-reading
lang: zh
toc: true
---

令人安心的阅读界面往往借鉴纸质书籍的比例：克制的留白、舒适的行宽、柔和的对比度，以及不喧宾夺主的侧边栏导航。

## 基于 OKLCH 的浅色与深色配色

Retypeset Odyssey 使用 OKLCH 色彩空间定义浅色与深色主题，避免纯黑纯白带来的刺眼反差；切换明暗模式时结合 View Transitions API 提供平滑过渡，同时尊重系统的减弱动态效果偏好。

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

## 中日英混排韵律

在同一博客中同时呈现中文、日文与英文，需要细致处理行高、字距与标点挤压。主题融合了受 `heti` 启发的中日文排印规则与清晰的代码等宽字体，使多语种文章拥有一致的阅读质感。

## 零服务端静态搜索

点击侧边栏的放大镜图标即可体验由 Pagefind 驱动的静态全文检索，所有索引都在构建时自动完成，无需外部 API 或数据库。
