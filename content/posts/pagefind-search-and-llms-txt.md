---
title: Static Search with Pagefind and Build-Time llms.txt
published: 2026-05-26
tags:
  - Astro
  - Pagefind
  - SEO
  - Cloudflare Pages
  - Multilingual
  - i18n
  - Dark Mode
  - KaTeX
categories:
  - Showcase
slug: pagefind-search-and-llms-txt
lang: en
toc: true
---

Static blogs should stay fast without requiring an external search service. Retypeset Odyssey integrates Pagefind directly into the Astro build so readers get instant full-text search across English, Chinese, and Japanese posts out of the box.

## Zero-Backend Full-Text Search

During `astro build`, Pagefind indexes every generated page into compact chunked WebAssembly fragments under `dist/pagefind/`. Opening the search dialog from the sidebar loads only the index shards needed for the active query, preserving instant page loads in both light and dark modes.

## Agent-Ready `/llms.txt` Outputs

Alongside RSS, Atom, and XML sitemaps, the theme automatically emits two machine-readable endpoints at the root of your site:

- `/llms.txt` — a curated index of your site metadata and published articles
- `/llms-full.txt` — the full Markdown body of your posts for AI assistants and documentation indexers

You can curate featured posts in `retypeset.config.yaml` under `seo.llms.featured`, or leave it empty to include every published article in the default locale.
