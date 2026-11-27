---
title: Getting Started with Retypeset Odyssey
published: 2026-06-15
tags:
  - Astro
  - Typography
  - i18n
  - Markdown
  - MDX
  - Design
categories:
  - Guide
slug: getting-started-with-retypeset
lang: en
pin: 1
toc: true
---

Retypeset Odyssey is a typography-first Astro blog theme built for calm, long-form reading across English, Chinese, and Japanese. Rather than asking you to fork an entire theme repository and merge upstream layout changes by hand, it ships as a single installable npm package.

Your repository stays focused on writing: a two-dependency `package.json`, a three-line `astro.config.ts`, one `retypeset.config.yaml` file, and a `content/` folder of plain Markdown or MDX documents.

## Minimal Project Layout

Every page you see in this demo — posts, notes, journal entries, tags, categories, timeline, search, RSS/Atom feeds, Open Graph images, and `/llms.txt` — is injected automatically by the theme integration.

```text
retypeset-starter/
├── package.json            # astro + retypeset-odyssey
├── astro.config.ts         # integrations: [retypeset()]
├── retypeset.config.yaml   # site title, locales, footer, collections
└── content/
    ├── posts/              # slug.md, slug.ja.md, slug.zh.md
    ├── notes/              # short references
    ├── journals/           # release notes & logs
    └── about/              # localized About pages
```

## Key Features Included

- **Trilingual i18n**: First-class routing for `en`, `ja`, and `zh` (plus 8 more built-in UI locales), with a single-click language switcher in the sidebar.
- **Technical writing ready**: Built-in KaTeX math rendering, Shiki syntax highlighting, and build-time Mermaid SVG diagrams.
- **Static full-text search**: Powered by Pagefind with zero runtime server dependencies.
- **Folder-based collections**: Drop any new folder under `content/` to automatically publish a dedicated list and detail route.
- **Agent-ready outputs**: Generates `/llms.txt` and `/llms-full.txt` at build time alongside an `AI_USAGE.md` configuration handbook.

> Good typography gets out of the way so ideas can breathe. Adjust `retypeset.config.yaml` to set your title, palette, and locales, then replace these sample posts with your own writing.
