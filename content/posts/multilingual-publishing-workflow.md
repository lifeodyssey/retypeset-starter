---
title: Multilingual Publishing Without Folder Sprawl
published: 2026-06-08
tags:
  - Astro
  - i18n
  - Multilingual
  - Typography
  - Cloudflare Pages
  - SEO
categories:
  - Guide
slug: multilingual-publishing-workflow
lang: en
toc: true
---

Managing translations in a static blog often breaks down once posts live in separate language trees that slowly drift apart. Retypeset Odyssey keeps every translation of an article together in the same folder using a simple filename convention.

## Side-by-Side Translations

Each post shares one canonical `slug` while suffixes distinguish language editions:

- `content/posts/my-essay.md` (`lang: en`) → `/posts/my-essay`
- `content/posts/my-essay.ja.md` (`lang: ja`) → `/ja/posts/my-essay`
- `content/posts/my-essay.zh.md` (`lang: zh`) → `/zh/posts/my-essay`

When a reader clicks the language switcher in the sidebar, the theme automatically routes to the matching translation of the current article if it exists, or smoothly cycles through the site's configured locales.

## Localized Metadata and Feeds

Every configured locale receives its own:

1. Subtitle and collection tagline (via per-language maps in `retypeset.config.yaml`)
2. Tag cloud, category archive, and chronological timeline
3. Atom (`/atom.xml`) and RSS (`/rss.xml`) syndication feeds
4. Canonical and `hreflang` links for search engine indexing

At build time, the theme also emits `/llms.txt` and `/llms-full.txt`, giving documentation indexers and AI assistants a clean Markdown overview of published posts.
