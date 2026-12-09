import { homePage } from './documents/homePage';
import { settings } from './documents/settings';
import { button } from './objects/button';
import { mapPoint } from './objects/mapPoint';
import { navItem } from './objects/navItem';
import { seo } from './objects/seo';
import { about } from './sections/about';
import { audience } from './sections/audience';
import { cta } from './sections/cta';
import { hero } from './sections/hero';
import { numbers } from './sections/numbers';
import { slavsko } from './sections/slavsko';

export const schemaTypes = [
  // Documents
  homePage,
  settings,
  // Sections
  hero,
  about,
  numbers,
  audience,
  slavsko,
  cta,
  // Objects
  button,
  navItem,
  mapPoint,
  seo,
];

/** Singleton documents: exist in a single instance, can't be created again or deleted */
export const singletonTypes = new Set(['homePage', 'settings']);
