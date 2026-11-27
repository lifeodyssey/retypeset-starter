---
title: Designing for Calm Long-Form Reading
published: 2026-06-01
tags:
  - Typography
  - Design
  - Dark Mode
  - Pagefind
  - i18n
  - Markdown
categories:
  - Design
slug: designing-for-longform-reading
lang: en
toc: true
---

A good reading interface borrows its proportions from printed books: generous margins, comfortable line length, restrained color contrast, and predictable navigation that never competes with the prose.

## OKLCH Light and Dark Palettes

Retypeset Odyssey defines its color system in OKLCH so both light and dark modes maintain perceptual balance without harsh pure-black or pure-white glare. Switching themes uses the View Transitions API while respecting `prefers-reduced-motion`.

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

## CJK and Latin Harmony

Mixing English, Chinese, and Japanese on the same site requires careful vertical rhythm and punctuation spacing. The theme combines `heti`-inspired CJK styling with clean web fonts (`Snell Roundhand` display accents, balanced serif/sans body choices, and crisp monospace code blocks).

## Instant Static Search

Click the magnifying glass icon in the sidebar to search across posts using Pagefind — indexed at build time with zero third-party API keys or runtime servers required.
