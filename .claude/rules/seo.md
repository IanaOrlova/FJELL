# SEO, accessibility, images, fonts

## Semantics — from day one
Fixing it later takes long. Every section is a `<section>` with a heading; navigation — `<nav>`; lists — `<ul>/<li>`; cards — `<article>`; one `<h1>` per page; heading levels don't skip. The tag sets the meaning, the text style class sets the look.

## Head (BaseLayout)
- `<html lang="…">` — the language of the Figma content. With more than one locale — `hreflang`.
- `<title>` and `<meta name="description">` — on every page and every CMS document (`seo` object in Sanity, with a fallback).
- OG: `og:title`, `og:description`, `og:image` (default from `settings`), `twitter:card`.
- Favicon (svg + ico) and `apple-touch-icon`.
- JSON-LD (Organization, BreadcrumbList, Article) — **agreed with the client**, data from Sanity.

## Indexing
- `@astrojs/sitemap` → `sitemap.xml`.
- `robots.txt`: `/admin` disallowed, sitemap listed.
- Netlify previews, branches and subdomains → `X-Robots-Tag: noindex` (via `netlify.toml` per deploy context). Only the production domain is indexed.
- Content important for indexing is **not hidden** in modals, "read more" or `display: none` on load.
- No extra breakpoints, locales or e-commerce without a critical need.

## Breadcrumbs
Above `<h1>`, not duplicated on the page, the last item (current page) is not a link, one line with `…`. Plus BreadcrumbList in JSON-LD.

## Links (`<Link>`)
- Every link has a real `href`.
- Links are descriptive. No text (icon, image) — `aria-label`. Uninformative text ("Read more") — `aria-label` with context.
- External links: `target="_blank" rel="nofollow noreferrer noopener"` — the component adds it.
- An action is a `<button>`, navigation is an `<a>`.

## Images (`<SanityImage>`)
- Format: avif with a webp fallback (`<picture>`), srcset via the Sanity CDN, width up to **2560**, hotspot and crop respected.
- `width` and `height` from Sanity metadata; if a wrapper sets the proportions — `aspect-ratio` on it (against CLS).
- `loading="lazy"` for everything **except hero and marquees**: those get `loading="eager" fetchpriority="high"`.
- Alt and title: from Sanity; if empty — the pattern `{Page title} - N` (N — image number on the page).
- `draggable="false"`.
- Static project images (decor) — `<Image>` / `<Picture>` from `astro:assets`.
- **SVG as markup**, not as an image: `import Logo from '../icons/logo.svg'` → `<Logo />`.

## Fonts
- Only **self-hosted** woff2 (Astro Fonts API / Fontsource), not Google Fonts via link.
- Load **only the weights in use**.
- `font-display: swap`.
- `preload` for the font visible in the hero.
- `font-family` on `body` (via `--font-primary`), not on every element.

## Accessibility
- Visible `:focus-visible` on all interactive elements.
- Modals — `<dialog>` with focus return.
- Icon buttons — `aria-label`. Decorative svg — `aria-hidden="true"`.
- Form fields — `<label>` (visible or `sr-only`).
- `prefers-reduced-motion` is respected.

## Performance
- Check Lighthouse (PageSpeed) regularly, not only at the end.
- Third-party code — at the end of `<body>`, `async` / `defer`, chats delayed (`rules/scripts.md`).
- No CDN requests for small libraries.

## At the end of the work
- Unused styles and scripts removed.
- 301 redirects configured (`redirect` documents in Sanity).
- Sitemap generated, robots.txt checked.
- **The user** adds the sitemap to Google Search Console.
