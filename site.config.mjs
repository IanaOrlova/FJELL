// The site's address and search visibility — the only place to change them at launch.
// Used by astro.config.mjs (canonical, sitemap), BaseLayout (robots meta) and src/pages/robots.txt.ts.

/** Production address. With a custom domain: change it here (and add the domain in Cloudflare Pages) */
export const SITE_URL = 'https://fjell.pages.dev';

/** Test stage: the whole site is hidden from search results, links are still followed. Set to false at launch */
export const SITE_NOINDEX = true;
