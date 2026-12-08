// Контент за замовчуванням — тексти з макета Figma.
// Показується на сайті, якщо відповідне поле в Sanity порожнє; ним же наповнює Sanity scripts/sanity-seed.mjs.
// Фото за замовчуванням — src/data/defaultImages.ts.
import type { CtaData, HeroData, SettingsData, SlavskoData } from '../lib/sanity/types';

export const defaultSettings = {
  nav: [
    { label: 'Про проєкт', href: '#about' },
    { label: 'Цифри', href: '#numbers' },
    { label: 'Для кого', href: '#audience' },
    { label: 'Локація', href: '#location' },
    { label: 'Юніти', href: '#units' },
    { label: 'Для інвесторів', href: '#investors' },
    { label: 'Девелопер', href: '#developer' },
    { label: 'Хід будівництва', href: '#construction' },
  ],
  menuButton: { text: 'Залишити заявку', href: '#request' },
  siteTitle: 'FJELL Mountain Resort',
  metaDescription:
    'FJELL Mountain Resort — бутиковий апарт-комплекс і котеджі у Славсько для відпочинку, відновлення та інвестицій у Карпатах.',
} satisfies SettingsData;

export const defaultHero = {
  eyebrow: 'відчуття, що сягають вершини',
  title: 'FJELL Mountain Resort — сучасний гірський резорт у Славсько',
  subtitle: 'Бутиковий апарт-комплекс і котеджі для відпочинку, відновлення та інвестицій у Карпатах.',
  noteLeft: 'FJELL створюється як місце для тих, хто шукає не просто номер у горах, а стан.',
  noteRight: 'Тиша, комфорт, природа, сервіс і простір для перезавантаження протягом усього року.',
  primaryButton: { text: 'Отримати презентацію' },
  secondaryButton: { text: 'Залишити заявку', href: '#request' },
} satisfies HeroData;

export const defaultSlavsko = {
  titleLine1: 'Славсько — нова хвиля',
  titleLine2: 'карпатської нерухомості',
  lead: 'Локація з природою, транспортною доступністю, туристичним потенціалом і зростаючим інтересом інвесторів.',
  text: 'FJELL розташований у Славсько — гірському напрямку, який поступово переходить від сезонного туризму до цілорічної destination-моделі. Тут поєднуються Карпати, лижна інфраструктура, маршрути для відпочинку, пряме залізничне сполучення та нові інвестиції в регіон.',
  features: [
    'Формат для відпочинку протягом 365 днів на рік',
    '15+ лижних трас у радіусі 1–5 км',
    'Потенціал розвитку регіону',
    'Інтерес великих інвесторів до напрямку',
  ],
  pointSkole: { title: 'Сколівські бескиди', line1: '40 км', line2: '50 хв. на авто' },
  pointTustan: { title: 'Тустань', line1: '25 км', line2: '35 хв. на авто' },
  pointStation: { title: 'ЖД Станція “Славсько”', line1: '500 метрів' },
  pointPylypets: { title: 'Гора Пилипець', line1: '18 км', line2: '25 хв. на авто' },
  pointShypit: { title: 'Водоспад Шипіт', line1: '17 км', line2: '25 хв. на авто' },
  pointBorzhava: { title: 'Гора Боржава', line1: '22 км', line2: '30 хв. на авто' },
} satisfies SlavskoData;

export const defaultCta = {
  title: 'Дізнайтесь більше про інвестицію у FJELL',
  text: 'Залиште заявку, і команда проєкту надішле презентацію, доступні формати нерухомості та умови придбання.',
  namePlaceholder: 'Ім’я',
  phonePlaceholder: 'Телефон',
  emailPlaceholder: 'Email',
  commentPlaceholder: 'Коментар',
  formatLabel: 'Який формат цікавить',
  formatOptions: ['не знаю', 'апартаменти', 'котедж', 'студія'],
  submitText: 'Надіслати заявку',
  waitingText: 'Надсилаємо…',
  errorName: 'Введіть ім’я',
  errorPhone: 'Введіть телефон',
  errorEmailEmpty: 'Введіть email',
  errorEmail: 'Вкажіть коректний email',
  successTitle: 'Дякуємо! Заявку отримано',
  successText: 'Команда FJELL зв’яжеться з вами найближчим часом і надішле презентацію.',
  failText: 'Не вдалося надіслати заявку. Перевірте з’єднання з інтернетом і спробуйте ще раз.',
} satisfies CtaData;

/** Alt фото за замовчуванням (ними ж наповнюється Sanity) */
export const defaultAlts = {
  hero: 'Туманний хвойний ліс у Карпатах',
  slavskoBackground: 'Карпатський ліс у тумані, вид згори',
  slavskoMain: 'Апарт-комплекс FJELL з басейном серед ялин',
  slavskoSecondary: 'Гори в тумані біля Славсько',
  cta: 'Територія FJELL: сходи, тераси та апарт-комплекс',
};

/**
 * Підставляє значення за замовчуванням туди, де в Sanity порожньо:
 * порожній рядок або масив → значення з макета; вкладені об'єкти — так само, поле за полем.
 */
export function withDefaults<T extends object>(data: T | undefined, defaults: Partial<T>): T {
  const result: Record<string, unknown> = { ...defaults, ...(data ?? {}) };
  for (const [key, fallback] of Object.entries(defaults)) {
    const value = (data as Record<string, unknown> | undefined)?.[key];
    const isEmpty =
      value === undefined ||
      value === null ||
      (typeof value === 'string' && value.trim() === '') ||
      (Array.isArray(value) && value.length === 0);
    if (isEmpty) {
      result[key] = fallback;
    } else if (fallback && typeof fallback === 'object' && !Array.isArray(fallback) && typeof value === 'object') {
      result[key] = withDefaults(value as object, fallback as object);
    }
  }
  return result as T;
}
