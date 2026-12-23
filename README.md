# Retypeset Starter

A minimal Astro 7 blog starter powered by [retypeset-odyssey](https://github.com/lifeodyssey/retypeset-odyssey) — a typography-first blog theme with trilingual i18n (`en` / `ja` / `zh`), MDX, KaTeX, Mermaid, Pagefind full-text search, and build-time `/llms.txt` generation.

- **Live Demo**: <https://retypeset-starter.pages.dev> *(deployed directly from this repository)*
- **Theme Package**: [lifeodyssey/retypeset-odyssey](https://github.com/lifeodyssey/retypeset-odyssey) ([npm](https://www.npmjs.com/package/retypeset-odyssey))

## Quick Start

1. Click **Use this template** on GitHub (or clone this repository)
2. Install dependencies and start the dev server (requires Node.js `>=22.12.0` and `pnpm`):

```bash
pnpm install
pnpm dev
```

3. Open <http://localhost:4321>

## Project Structure

```text
retypeset-starter/
├── retypeset.config.yaml     # Site title, author, locales, footer, collections
├── astro.config.ts           # Minimal Astro config calling retypeset()
├── src/content.config.ts     # Re-exports content collections from the theme
├── content/
│   ├── posts/                # Blog posts (slug.md, slug.zh.md, slug.ja.md)
│   ├── notes/                # Short notes (optional)
│   ├── journals/             # Journal entries (optional)
│   └── about/                # Localized About pages (about-{en,zh,ja}.md)
├── public/
│   ├── _headers              # Cloudflare Pages cache, CORS, and Speed Brain headers
│   └── speculation-rules.json # Empty ruleset overriding Cloudflare Speed Brain
├── package.json              # Only astro + retypeset-odyssey
└── .npmrc                    # pnpm hoist rules for UnoCSS & CanvasKit
```

## Configuration

All site settings live in `retypeset.config.yaml`. Override only the keys you need; everything else falls back to [`default-config.yaml`](https://github.com/lifeodyssey/retypeset-odyssey/blob/master/default-config.yaml):

```yaml
site:
  title: Your Blog Title
  subtitle:
    en: Your English tagline
    zh: 你的中文副标题
    ja: あなたの日本語サブタイトル
  i18nTitle: false
  author: Your Name
  url: https://your-domain.example.com

global:
  locale: en
  moreLocales: [ja, zh]
```

Keep `site` in `astro.config.ts` in sync with `site.url` in `retypeset.config.yaml`.

## Writing Multilingual Posts

Drop Markdown or MDX files into `content/posts/`. Translations share a single `slug` and live side by side using filename suffixes:

- `content/posts/hello.md` (`lang: en`) → `/posts/hello`
- `content/posts/hello.ja.md` (`lang: ja`) → `/ja/posts/hello`
- `content/posts/hello.zh.md` (`lang: zh`) → `/zh/posts/hello`

Example frontmatter:

```yaml
---
title: My Post Title
published: 2026-06-15
tags:
  - Astro
  - Typography
categories:
  - Guide
slug: my-post
lang: en
toc: true
---
```

## Deployment

### Cloudflare Pages

- **Build command**: `pnpm install --frozen-lockfile && pnpm build`
- **Build output directory**: `dist`
- **Environment variable**: `NODE_VERSION=22`

`public/_headers` and `public/speculation-rules.json` are copied into `dist/` automatically to enable 1-year immutable CDN caching for hashed assets and disable Cloudflare Speed Brain.

Netlify, Vercel, and GitHub Pages also work with standard Astro static output (`dist/`). On non-Cloudflare hosts, you can ignore or remove `public/_headers` (or adapt the caching rules to your platform's header configuration).

## License

MIT. Theme is MIT (forked from [astro-theme-retypeset](https://github.com/radishzzz/astro-theme-retypeset)).
