// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import react from '@astrojs/react';
import sanity from '@sanity/astro';
import { apiVersion, dataset, projectId } from './sanity/env.ts';

// Production address (Cloudflare Pages). With a custom domain: change it here and in public/robots.txt
const SITE_URL = 'https://fjell.pages.dev';

export default defineConfig({
  site: SITE_URL,
  output: 'static',
  trailingSlash: 'never',
  integrations: [
    sanity({
      projectId,
      dataset,
      apiVersion,
      // Static site: data is fetched from the API at build time, without the CDN cache
      useCdn: false,
      // Studio for the client
      studioBasePath: '/admin',
    }),
    react(),
    sitemap({ filter: (page) => !page.includes('/admin') }),
  ],
  build: {
    // Small stylesheets are inlined into HTML, large ones go to a separate file
    inlineStylesheets: 'auto',
  },
});
