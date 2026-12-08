import { homePage } from './documents/homePage';
import { settings } from './documents/settings';
import { button } from './objects/button';
import { mapPoint } from './objects/mapPoint';
import { navItem } from './objects/navItem';
import { seo } from './objects/seo';
import { cta } from './sections/cta';
import { hero } from './sections/hero';
import { slavsko } from './sections/slavsko';

export const schemaTypes = [
  // Документи
  homePage,
  settings,
  // Секції
  hero,
  slavsko,
  cta,
  // Об'єкти
  button,
  navItem,
  mapPoint,
  seo,
];

/** Документи-одинаки: існують в одному екземплярі, їх не можна створити ще раз чи видалити */
export const singletonTypes = new Set(['homePage', 'settings']);
