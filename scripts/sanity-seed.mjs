// Initial Sanity content from the defaults (src/data/defaults.ts — texts from the Figma design)
// and photos from src/assets/images/defaults (already prepared per the figma-images rules).
// Run: node scripts/sanity-seed.mjs          — creates documents only if they don't exist yet
//      node scripts/sanity-seed.mjs --force  — overwrites (the client's edits will be lost!)
// Token: SANITY_API_WRITE_TOKEN in .env (never goes into code or output).
import { createClient } from '@sanity/client';
import { apiVersion, dataset, projectId } from '../sanity/env.ts';
import { defaultAlts, defaultCta, defaultHero, defaultSettings, defaultSlavsko } from '../src/data/defaults.ts';
import { uploadImage } from './lib/sanity-images.mjs';

try {
  process.loadEnvFile('.env');
} catch {
  // .env may be missing — then use environment variables
}

const token = process.env.SANITY_API_WRITE_TOKEN;
if (!token) {
  console.error(
    'No SANITY_API_WRITE_TOKEN in .env. Create a token with Editor rights: sanity.io/manage → API → Tokens.',
  );
  process.exit(1);
}

const force = process.argv.includes('--force');
const client = createClient({ projectId, dataset, apiVersion, token, useCdn: false });
const images = 'src/assets/images/defaults';
let keyIndex = 0;
const key = () => `k${(++keyIndex).toString(36)}`;

const exists = async (id) => Boolean(await client.getDocument(id));
const button = (data) => ({ _type: 'button', ...data });
const point = (data) => ({ _type: 'mapPoint', ...data });

async function seedSettings() {
  if (!force && (await exists('settings'))) return console.log('settings: already exists, skipping');
  await client.createOrReplace({
    _id: 'settings',
    _type: 'settings',
    ...defaultSettings,
    nav: defaultSettings.nav.map((item) => ({ _type: 'navItem', _key: key(), ...item })),
    menuButton: button(defaultSettings.menuButton),
  });
  console.log('settings: done');
}

async function seedHome() {
  if (!force && (await exists('homePage'))) return console.log('homePage: already exists, skipping');
  console.log('Uploading photos:');
  const upload = (file, layerWidth, alt, hotspot) =>
    uploadImage(client, { file: `${images}/${file}.jpg`, layerWidth, filename: file, alt, hotspot });

  await client.createOrReplace({
    _id: 'homePage',
    _type: 'homePage',
    hero: {
      _type: 'hero',
      ...defaultHero,
      primaryButton: button(defaultHero.primaryButton),
      secondaryButton: button(defaultHero.secondaryButton),
      image: await upload('hero', 1536, defaultAlts.hero, { x: 0.5, y: 0.2 }),
    },
    slavsko: {
      _type: 'slavsko',
      ...defaultSlavsko,
      pointSkole: point(defaultSlavsko.pointSkole),
      pointTustan: point(defaultSlavsko.pointTustan),
      pointStation: point(defaultSlavsko.pointStation),
      pointPylypets: point(defaultSlavsko.pointPylypets),
      pointShypit: point(defaultSlavsko.pointShypit),
      pointBorzhava: point(defaultSlavsko.pointBorzhava),
      background: await upload('slavsko-bg', 1536, defaultAlts.slavskoBackground),
      imageMain: await upload('slavsko-resort', 637, defaultAlts.slavskoMain),
      imageSecondary: await upload('slavsko-forest', 297, defaultAlts.slavskoSecondary),
    },
    cta: {
      _type: 'cta',
      ...defaultCta,
      image: await upload('cta', 768, defaultAlts.cta),
    },
    seo: { _type: 'seo', metaTitle: 'FJELL Mountain Resort — гірський резорт у Славсько' },
  });
  console.log('homePage: done');
}

await seedSettings();
await seedHome();
