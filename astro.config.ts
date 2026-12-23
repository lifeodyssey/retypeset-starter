import { defineConfig } from 'astro/config'
import retypeset from 'retypeset-odyssey/integration'

// Most of the Astro config — UnoCSS, MDX, sitemap, pagefind, content
// collections, route injection — comes from the retypeset() integration
// which reads `retypeset.config.yaml`. To configure your site, edit that
// YAML, not this file.
//
// Keep `site` in sync with `site.url` in `retypeset.config.yaml` so Astro
// resolves canonical URLs and `Astro.url.origin` consistently.

export default defineConfig({
  site: 'https://retypeset-starter.pages.dev',
  // Cloudflare rejects uncached speculative requests with 503. Fetch pages
  // when readers navigate instead of prefetching every visible link.
  prefetch: false,
  integrations: [retypeset()],
})
