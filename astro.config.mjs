// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import react from '@astrojs/react';
import sanity from '@sanity/astro';
import { apiVersion, dataset, projectId } from './sanity/env.ts';

// TODO: замінити на прод-домен перед запуском
const SITE_URL = 'https://example.com';

export default defineConfig({
  site: SITE_URL,
  output: 'static',
  trailingSlash: 'never',
  integrations: [
    sanity({
      projectId,
      dataset,
      apiVersion,
      // Сайт статичний: дані беремо під час збірки напряму з API, без CDN-кешу
      useCdn: false,
      // Studio для клієнта
      studioBasePath: '/admin',
    }),
    react(),
    sitemap({ filter: (page) => !page.includes('/admin') }),
  ],
  build: {
    // Маленькі стилі вбудовуються в HTML, великі — окремим файлом
    inlineStylesheets: 'auto',
  },
});
