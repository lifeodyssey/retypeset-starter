---
title: Deploying a Content-Only Blog to Cloudflare Pages
published: 2026-05-20
tags:
  - Astro
  - Cloudflare Pages
  - DevOps
  - SEO
  - Mermaid
categories:
  - Guide
slug: deploying-to-cloudflare-pages
lang: en
toc: true
---

Because Retypeset Odyssey compiles everything to static HTML, CSS, SVG, and Pagefind chunks inside `dist/`, deploying to Cloudflare Pages requires zero adapter configuration or serverless functions.

## Recommended Build Settings

Connect your starter repository to Cloudflare Pages with three settings:

- **Build command**: `pnpm install --frozen-lockfile && pnpm build`
- **Build output directory**: `dist`
- **Environment variable**: `NODE_VERSION=22`

Every push to your default branch builds a clean static bundle with compressed HTML, generated Open Graph cards, canonical URLs, and localized Atom/RSS feeds ready for global edge delivery.
