// The site's address and search visibility — the only place to change them at launch.
// Used by astro.config.mjs (canonical, sitemap), BaseLayout (robots meta) and src/pages/robots.txt.ts.

/** Production address. With a custom domain: change it here (and attach the domain to the Worker in Cloudflare) */
export const SITE_URL = 'https://fjell.word-page-numbering.workers.dev';

/** Test stage: the whole site is hidden from search results, links are still followed. Set to false at launch */
export const SITE_NOINDEX = true;
