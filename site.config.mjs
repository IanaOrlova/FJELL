// The site's address, search visibility and Sanity dataset — the only place to change them at launch.
// Used by astro.config.mjs (canonical, sitemap), BaseLayout (robots meta), src/pages/robots.txt.ts
// and src/lib/sanity/client.ts (which dataset the build reads).
//
// Two environments, chosen by SITE_ENV at build time (GitHub Actions sets it, see .github/workflows/deploy.yml):
//   production (default) — branch main → Worker "fjell", dataset "production";
//   staging              — branch dev  → Worker "fjell-staging", dataset "staging": for work in progress,
//                          never indexed, its own test content.
import { dataset, STAGING_DATASET } from './sanity/env.ts';

export const IS_STAGING = globalThis.process?.env?.SITE_ENV === 'staging';

/** Production address. With a custom domain: change it here (and attach the domain to the Worker in Cloudflare) */
const PRODUCTION_URL = 'https://fjell.word-page-numbering.workers.dev';
const STAGING_URL = 'https://fjell-staging.word-page-numbering.workers.dev';

export const SITE_URL = IS_STAGING ? STAGING_URL : PRODUCTION_URL;

/** Test stage: the whole site is hidden from search results, links are still followed. Set to false at launch
 *  (staging stays hidden anyway) */
const PRODUCTION_NOINDEX = true;
export const SITE_NOINDEX = IS_STAGING || PRODUCTION_NOINDEX;

/** Sanity dataset the build reads */
export const SITE_DATASET = IS_STAGING ? STAGING_DATASET : dataset;
