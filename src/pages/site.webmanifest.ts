// Web app manifest: name and icons when the site is added to a phone's home screen.
// Icons — the web clip from the Figma "Media" section; colors — the site background (--natural-300).
import type { APIRoute } from 'astro';
import { getSettings } from '../lib/sanity/queries';
import { defaultSettings, withDefaults } from '../data/defaults';

export const GET: APIRoute = async () => {
  const settings = withDefaults(await getSettings(), defaultSettings);
  const manifest = {
    name: settings.siteTitle || 'FJELL',
    short_name: 'FJELL',
    lang: 'uk',
    start_url: '/',
    display: 'browser',
    background_color: '#c7c4c3',
    theme_color: '#c7c4c3',
    icons: [
      { src: '/icon-192.png', sizes: '192x192', type: 'image/png' },
      { src: '/icon-512.png', sizes: '512x512', type: 'image/png' },
    ],
  };
  return new Response(JSON.stringify(manifest, null, 2), {
    headers: { 'Content-Type': 'application/manifest+json' },
  });
};
