import { homePage } from './documents/homePage';
import { leadSettings } from './documents/leadSettings';
import { settings } from './documents/settings';
import { button } from './objects/button';
import { mapPoint } from './objects/mapPoint';
import { navItem } from './objects/navItem';
import { seo } from './objects/seo';
import { about } from './sections/about';
import { architecture } from './sections/architecture';
import { audience } from './sections/audience';
import { cta } from './sections/cta';
import { hero } from './sections/hero';
import { investment } from './sections/investment';
import { construction } from './sections/construction';
import { faq } from './sections/faq';
import { numbers } from './sections/numbers';
import { seasons } from './sections/seasons';
import { slavsko } from './sections/slavsko';
import { territory } from './sections/territory';
import { units } from './sections/units';
import { wellness } from './sections/wellness';

export const schemaTypes = [
  // Documents
  homePage,
  settings,
  leadSettings,
  // Sections
  hero,
  about,
  numbers,
  audience,
  slavsko,
  architecture,
  units,
  seasons,
  wellness,
  territory,
  investment,
  construction,
  faq,
  cta,
  // Objects
  button,
  navItem,
  mapPoint,
  seo,
];

/** Singleton documents: exist in a single instance, can't be created again or deleted */
export const singletonTypes = new Set(['homePage', 'settings', 'leadSettings']);
