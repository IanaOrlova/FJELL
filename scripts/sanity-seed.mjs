// Початкове наповнення Sanity контентом за замовчуванням (src/data/defaults.ts — тексти з макета Figma)
// і фото з src/assets/images/defaults (вже підготовлені за правилами figma-images).
// Запуск: node scripts/sanity-seed.mjs          — створює документи, лише якщо їх ще немає
//         node scripts/sanity-seed.mjs --force  — перезаписує (правки клієнта буде втрачено!)
// Токен: SANITY_API_WRITE_TOKEN у .env (у код і вивід не потрапляє).
import { createClient } from '@sanity/client';
import { apiVersion, dataset, projectId } from '../sanity/env.ts';
import { defaultAlts, defaultCta, defaultHero, defaultSettings, defaultSlavsko } from '../src/data/defaults.ts';
import { uploadImage } from './lib/sanity-images.mjs';

try {
  process.loadEnvFile('.env');
} catch {
  // .env може не бути — тоді беремо змінні середовища
}

const token = process.env.SANITY_API_WRITE_TOKEN;
if (!token) {
  console.error(
    'Немає SANITY_API_WRITE_TOKEN у .env. Створіть токен з правами Editor: sanity.io/manage → API → Tokens.',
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
  if (!force && (await exists('settings'))) return console.log('settings: вже існує, пропускаю');
  await client.createOrReplace({
    _id: 'settings',
    _type: 'settings',
    ...defaultSettings,
    nav: defaultSettings.nav.map((item) => ({ _type: 'navItem', _key: key(), ...item })),
    menuButton: button(defaultSettings.menuButton),
  });
  console.log('settings: готово');
}

async function seedHome() {
  if (!force && (await exists('homePage'))) return console.log('homePage: вже існує, пропускаю');
  console.log('Завантажую фото:');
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
  console.log('homePage: готово');
}

await seedSettings();
await seedHome();
