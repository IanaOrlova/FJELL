// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// TODO: замінити на прод-домен перед запуском
const SITE_URL = 'https://example.com';

export default defineConfig({
  site: SITE_URL,
  output: 'static',
  trailingSlash: 'never',
  integrations: [sitemap({ filter: (page) => !page.includes('/admin') })],
  build: {
    // Маленькі стилі вбудовуються в HTML, великі — окремим файлом
    inlineStylesheets: 'auto',
  },
});
