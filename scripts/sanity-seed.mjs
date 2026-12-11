// Initial Sanity content from the defaults (src/data/defaults.ts — texts from the Figma design)
// and photos from src/assets/images/defaults (already prepared per the figma-images rules).
// Run: node scripts/sanity-seed.mjs          — creates documents if missing; adds sections missing in an existing document
//      node scripts/sanity-seed.mjs --force  — overwrites (the client's edits will be lost!)
// Token: SANITY_API_WRITE_TOKEN in .env (never goes into code or output).
import { createClient } from '@sanity/client';
import { apiVersion, dataset, projectId } from '../sanity/env.ts';
import {
  defaultAbout,
  defaultAlts,
  defaultArchitecture,
  defaultAudience,
  defaultCta,
  defaultHero,
  defaultInvestment,
  defaultConstruction,
  defaultFaq,
  defaultNumbers,
  defaultSeasons,
  defaultSettings,
  defaultSlavsko,
  defaultTerritory,
  defaultUnits,
  defaultWellness,
} from '../src/data/defaults.ts';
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
// SANITY_DATASET=staging node scripts/sanity-seed.mjs — seeds the test dataset instead of the live one
const client = createClient({ projectId, dataset: process.env.SANITY_DATASET || dataset, apiVersion, token, useCdn: false });
const images = 'src/assets/images/defaults';
let keyIndex = 0;
const key = () => `k${(++keyIndex).toString(36)}`;

const exists = async (id) => Boolean(await client.getDocument(id));
const button = (data) => ({ _type: 'button', ...data });
const point = (data) => ({ _type: 'mapPoint', ...data });

const navItems = (list) => list.map((item) => ({ _type: 'navItem', _key: key(), ...item }));

// Fields added to settings after the first seed: filled only where still empty
const settingsExtras = () => ({
  address: defaultSettings.address,
  phone: defaultSettings.phone,
  email: defaultSettings.email,
  footerNav: navItems(defaultSettings.footerNav),
  facebook: defaultSettings.facebook,
  instagram: defaultSettings.instagram,
  youtube: defaultSettings.youtube,
  requestPopup: defaultSettings.requestPopup,
  notFound: defaultSettings.notFound,
});

async function seedSettings() {
  if (!force && (await exists('settings'))) {
    await client.patch('settings').setIfMissing(settingsExtras()).commit();
    return console.log('settings: exists, missing fields filled');
  }
  await client.createOrReplace({
    _id: 'settings',
    _type: 'settings',
    ...defaultSettings,
    nav: defaultSettings.nav.map((item) => ({ _type: 'navItem', _key: key(), ...item })),
    menuButton: button(defaultSettings.menuButton),
    ...settingsExtras(),
  });
  console.log('settings: done');
}

const upload = (file, layerWidth, alt, hotspot) =>
  uploadImage(client, { file: `${images}/${file}.jpg`, layerWidth, filename: file, alt, hotspot });

// Sections added after the first seed: built lazily, so photos are uploaded only when needed
const sections = {
  about: async () => ({
    _type: 'about',
    ...defaultAbout,
    imageSmall: await upload('about-couple', 215, defaultAlts.aboutSmall),
    imageMain: await upload('about-interior', 365, defaultAlts.aboutMain),
    imageTop: await upload('about-pool', 237, defaultAlts.aboutTop),
  }),
  numbers: async () => ({
    _type: 'numbers',
    ...defaultNumbers,
    stats: defaultNumbers.stats.map((stat) => ({ _type: 'stat', _key: key(), ...stat })),
    image: await upload('numbers-resort', 295, defaultAlts.numbers),
  }),
  audience: async () => {
    const files = ['weekend', 'couple', 'wellness', 'invest', 'work', 'family'];
    const widths = [244, 236, 363, 275, 236, 244];
    const cards = [];
    for (const [i, card] of defaultAudience.cards.entries()) {
      cards.push({
        _type: 'audienceCard',
        _key: key(),
        ...card,
        image: await upload(`audience-${files[i]}`, widths[i], defaultAlts.audienceCards[i]),
      });
    }
    return {
      _type: 'audience',
      ...defaultAudience,
      cards,
      background: await upload('audience-bg', 1536, defaultAlts.audienceBackground),
    };
  },
  architecture: async () => {
    const slides = [];
    for (const [i, file] of ['architecture-1', 'architecture-2'].entries()) {
      const image = await upload(file, 768, defaultAlts.architectureSlides[i]);
      slides.push({ ...image, _type: 'slide', _key: key() });
    }
    return { _type: 'architecture', ...defaultArchitecture, slides };
  },
  units: async () => {
    const files = ['studio', 'apartment', 'cottage'];
    const cards = [];
    for (const [i, card] of defaultUnits.cards.entries()) {
      cards.push({
        _type: 'unitCard',
        _key: key(),
        title: card.title,
        specs: card.specs.map((spec) => ({ _type: 'spec', _key: key(), ...spec })),
        button: button(card.button),
        image: await upload(`units-${files[i]}`, 460, defaultAlts.unitCards[i]),
      });
    }
    return { _type: 'units', ...defaultUnits, cards };
  },
  seasons: async () => {
    const files = ['winter', 'spring', 'summer', 'autumn', 'workation', 'weekend'];
    const cards = [];
    for (const [i, card] of defaultSeasons.cards.entries()) {
      cards.push({
        _type: 'seasonCard',
        _key: key(),
        ...card,
        image: await upload(`seasons-${files[i]}`, 706, defaultAlts.seasonCards[i]),
      });
    }
    return { _type: 'seasons', ...defaultSeasons, cards };
  },
  territory: async () => ({ _type: 'territory', ...defaultTerritory }),
  investment: async () => ({
    _type: 'investment',
    ...defaultInvestment,
    background: await upload('investment-bg', 1536, defaultAlts.investment),
  }),
  construction: async () => ({
    _type: 'construction',
    ...defaultConstruction,
    stages: defaultConstruction.stages.map((stage) => ({ _type: 'stage', _key: key(), ...stage })),
  }),
  faq: async () => ({
    _type: 'faq',
    ...defaultFaq,
    items: defaultFaq.items.map((item) => ({ _type: 'faqItem', _key: key(), ...item })),
  }),
  wellness: async () => ({
    _type: 'wellness',
    ...defaultWellness,
    background: await upload('wellness-bg', 1536, defaultAlts.wellness),
  }),
};

/** Adds sections that the existing document doesn't have yet (never overwrites the client's content) */
async function seedMissingSections() {
  const doc = await client.getDocument('homePage');
  const patch = {};
  for (const [name, build] of Object.entries(sections)) {
    if (doc[name]) continue;
    console.log(`homePage.${name}: adding`);
    patch[name] = await build();
  }
  if (Object.keys(patch).length === 0) return console.log('homePage: all sections present, skipping');
  await client.patch('homePage').setIfMissing(patch).commit();
  console.log('homePage: sections added');
}

async function seedHome() {
  if (!force && (await exists('homePage'))) return seedMissingSections();
  console.log('Uploading photos:');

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
    about: await sections.about(),
    numbers: await sections.numbers(),
    audience: await sections.audience(),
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
    architecture: await sections.architecture(),
    units: await sections.units(),
    seasons: await sections.seasons(),
    wellness: await sections.wellness(),
    territory: await sections.territory(),
    investment: await sections.investment(),
    construction: await sections.construction(),
    faq: await sections.faq(),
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
