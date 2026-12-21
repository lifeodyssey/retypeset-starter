import assert from 'node:assert/strict'
import { readdirSync, readFileSync } from 'node:fs'
import { resolve } from 'node:path'
import process from 'node:process'

const DIST_DIR = resolve(process.cwd(), 'dist')

function readDistFile(relativePath) {
  return readFileSync(resolve(DIST_DIR, relativePath), 'utf8')
}

function extractTag(html, pattern, description) {
  const match = html.match(pattern)
  assert.ok(match, `Missing ${description}`)
  return match[0]
}

function getAttr(tag, name) {
  const match = tag.match(new RegExp(`\\b${name}=(?:"([^"]*)"|'([^']*)')`, 'i'))
  return match ? (match[1] ?? match[2] ?? '') : null
}

function parseOklchTriplet(raw) {
  const parts = raw.trim().split(/\s+/)
  assert.equal(parts.length, 3, `Expected 3 OKLCH components, got: ${raw}`)
  const l = parts[0].endsWith('%') ? Number.parseFloat(parts[0]) / 100 : Number.parseFloat(parts[0])
  const c = Number.parseFloat(parts[1])
  const h = Number.parseFloat(parts[2])
  assert.ok(Number.isFinite(l) && Number.isFinite(c) && Number.isFinite(h), `Invalid OKLCH values: ${raw}`)
  return { l, c, h }
}

function oklchToSrgb({ l: lVal, c: cVal, h: hDeg }) {
  const h = (hDeg * Math.PI) / 180
  const a = cVal * Math.cos(h)
  const b = cVal * Math.sin(h)

  const l_ = lVal + 0.3963377774 * a + 0.2158037573 * b
  const m_ = lVal - 0.1055613458 * a - 0.0638541728 * b
  const s_ = lVal - 0.0894841775 * a - 1.2914855480 * b

  const l = l_ ** 3
  const m = m_ ** 3
  const s = s_ ** 3

  const clamp = v => Math.min(1, Math.max(0, v))
  const gamma = v => (v <= 0.0031308 ? 12.92 * v : 1.055 * (v ** (1 / 2.4)) - 0.055)

  return [
    gamma(clamp(4.0767416621 * l - 3.3077115913 * m + 0.2309699292 * s)),
    gamma(clamp(-1.2684380046 * l + 2.6097574011 * m - 0.3413193965 * s)),
    gamma(clamp(-0.0041960863 * l - 0.7034186147 * m + 1.7076147010 * s)),
  ]
}

function relativeLuminance([r, g, b]) {
  const lin = c => (c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4)
  return 0.2126 * lin(r) + 0.7152 * lin(g) + 0.0722 * lin(b)
}

function contrastRatio(c1, c2) {
  const l1 = relativeLuminance(c1)
  const l2 = relativeLuminance(c2)
  return (Math.max(l1, l2) + 0.05) / (Math.min(l1, l2) + 0.05)
}

function parseThemeTokens(css, selectorRegex, themeName) {
  let blockBody = null
  for (const match of css.matchAll(/([^{}]+)\{([^{}]*--un-preset-theme-colors-background[^{}]*)\}/g)) {
    const selector = match[1].trim()
    if (selectorRegex.test(selector)) {
      blockBody = match[2]
      break
    }
  }
  assert.ok(blockBody, `Missing ${themeName} theme color token block in built CSS`)

  const tokens = {}
  for (const match of blockBody.matchAll(/--un-preset-theme-colors-([a-z-]+)\s*:\s*([^;]+)/g)) {
    tokens[match[1]] = match[2].trim()
  }
  return tokens
}

// 1. WCAG 2.2 SC 2.4.1 (Bypass Blocks), SC 2.1.1 (Keyboard), SC 4.1.2 (Name, Role, Value)
const localizedHomePages = ['index.html', 'ja.html', 'zh.html']
for (const page of localizedHomePages) {
  const html = readDistFile(page)

  // Skip link and main landmark target
  const skipLink = extractTag(html, /<a\b[^>]*\bclass="[^"]*\bskip-link\b[^"]*"[^>]*>/i, `skip-link in ${page}`)
  assert.equal(getAttr(skipLink, 'href'), '#main-content', `${page}: skip-link must target #main-content`)

  const mainTag = extractTag(html, /<main\b[^>]*\bid="main-content"[^>]*>/i, `<main id="main-content"> in ${page}`)
  assert.equal(getAttr(mainTag, 'tabindex'), '-1', `${page}: #main-content must be programmatically focusable`)

  // Site chrome must not be wrapped inside <aside aria-label="Site chrome">
  assert.ok(!/<aside\b[^>]*aria-label="Site chrome"/i.test(html), `${page}: site chrome must not be wrapped in <aside>`)

  // Native <dialog> image zoom viewer with accessible name and close button
  const dialogTag = extractTag(
    html,
    /<dialog\b[^>]*\bid="image-zoom-dialog"[^>]*>/i,
    `native <dialog id="image-zoom-dialog"> in ${page}`,
  )
  assert.ok(getAttr(dialogTag, 'aria-label')?.trim(), `${page}: #image-zoom-dialog must have a non-empty aria-label`)

  const zoomCloseBtn = extractTag(
    html,
    /<button\b[^>]*\bclass="[^"]*\bzoom-close\b[^"]*"[^>]*>/i,
    `.zoom-close <button> in ${page}`,
  )
  assert.equal(getAttr(zoomCloseBtn, 'type'), 'button', `${page}: .zoom-close must have type="button"`)
  assert.ok(getAttr(zoomCloseBtn, 'aria-label')?.trim(), `${page}: .zoom-close must have a non-empty aria-label`)
}

// 2. WCAG 2.2 SC 2.1.1 (Keyboard) & SC 4.1.2 (Name, Role, Value) — TOC disclosure controls on post pages
const localizedPostPages = [
  'posts/getting-started-with-retypeset.html',
  'ja/posts/getting-started-with-retypeset.html',
  'zh/posts/getting-started-with-retypeset.html',
]
for (const page of localizedPostPages) {
  const html = readDistFile(page)

  const tocToggle = extractTag(html, /<button\b[^>]*\bid="toc-toggle"[^>]*>/i, `TOC toggle <button> in ${page}`)
  assert.equal(getAttr(tocToggle, 'type'), 'button', `${page}: #toc-toggle must have type="button"`)
  assert.equal(
    getAttr(tocToggle, 'aria-controls'),
    'toc-accordion-wrapper',
    `${page}: #toc-toggle must control toc-accordion-wrapper`,
  )
  assert.ok(
    ['true', 'false'].includes(getAttr(tocToggle, 'aria-expanded')),
    `${page}: #toc-toggle must expose aria-expanded`,
  )
  assert.ok(getAttr(tocToggle, 'aria-label')?.trim(), `${page}: #toc-toggle must have a non-empty aria-label`)

  const floatingTocTrigger = extractTag(
    html,
    /<button\b[^>]*\bid="floating-toc-trigger"[^>]*>/i,
    `floating TOC trigger <button> in ${page}`,
  )
  assert.equal(getAttr(floatingTocTrigger, 'type'), 'button', `${page}: #floating-toc-trigger must have type="button"`)
  assert.equal(
    getAttr(floatingTocTrigger, 'aria-controls'),
    'floating-toc-panel',
    `${page}: #floating-toc-trigger must control floating-toc-panel`,
  )
  assert.ok(
    ['true', 'false'].includes(getAttr(floatingTocTrigger, 'aria-expanded')),
    `${page}: #floating-toc-trigger must expose aria-expanded`,
  )
  assert.ok(
    getAttr(floatingTocTrigger, 'aria-label')?.trim(),
    `${page}: #floating-toc-trigger must have a non-empty aria-label`,
  )
}

// 3. WCAG 2.2 SC 1.4.3 (Contrast Minimum >= 4.5:1) — Calibrated light and dark theme tokens in built CSS
const astroDir = resolve(DIST_DIR, '_astro')
const cssFiles = readdirSync(astroDir).filter(file => file.endsWith('.css'))
const combinedCss = cssFiles.map(file => readFileSync(resolve(astroDir, file), 'utf8')).join('\n')

const lightTokens = parseThemeTokens(combinedCss, /(?:^|,)\s*:root\s*(?:$|,)/, 'light (:root)')
const darkTokens = parseThemeTokens(combinedCss, /(?:^|,|\s)\.dark\s*(?:$|,)/, 'dark (.dark)')

const requiredForegroundTokens = ['primary', 'secondary', 'muted', 'note', 'tip', 'important', 'warning', 'caution']

for (const [themeName, tokens] of [
  ['light', lightTokens],
  ['dark', darkTokens],
]) {
  assert.ok(tokens.background, `${themeName}: missing background token`)
  const bgSrgb = oklchToSrgb(parseOklchTriplet(tokens.background))

  for (const tokenName of requiredForegroundTokens) {
    assert.ok(tokens[tokenName], `${themeName}: missing ${tokenName} token`)
    const fgSrgb = oklchToSrgb(parseOklchTriplet(tokens[tokenName]))
    const ratio = contrastRatio(fgSrgb, bgSrgb)
    assert.ok(
      ratio >= 4.5,
      `${themeName} ${tokenName} contrast ratio ${ratio.toFixed(2)}:1 is below WCAG AA 4.5:1 (${tokens[tokenName]} on ${tokens.background})`,
    )
  }
}

console.log('WCAG 2.2 smoke checks passed for en/ja/zh routes and light/dark contrast tokens.')
