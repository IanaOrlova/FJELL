// Default content — texts from the Figma design.
// Shown on the site if the matching Sanity field is empty; scripts/sanity-seed.mjs fills Sanity with it too.
// Default photos — src/data/defaultImages.ts.
import type {
  AboutData,
  ArchitectureData,
  AudienceData,
  CtaData,
  HeroData,
  NumbersData,
  SettingsData,
  SlavskoData,
  UnitsData,
} from '../lib/sanity/types';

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

export const defaultAbout = {
  titleLine1: 'Гірський резорт',
  titleLine2: 'нового формату',
  lead: 'FJELL поєднує приватність, сервіс, архітектуру та природний ритм Карпат.',
  text: 'Комплекс передбачає апарт-готель на 99 номерів, окремі котеджі з просторими терасами та власну інфраструктуру для комфортного відпочинку: ресторан, SPA, басейни, дитячі й спортивні зони.\n\nЦе не масовий курорт і не класичний готель. FJELL створюється для людей, які цінують тишу, естетику, якісний сервіс і можливість повертатися в гори в будь-який сезон.',
} satisfies AboutData;

export const defaultNumbers = {
  title: 'FJELL у цифрах',
  text: 'Коротко про масштаб, формат і можливості комплексу.',
  stats: [
    { value: '15+', label: 'лижних трас у радіусі 2-10 км' },
    { value: '2', label: 'Спортивні зони і 2 басейни' },
    { value: '365', label: 'днів потенційного використання' },
    { value: '99', label: 'номерів в апарт-готелі' },
    { value: '1,5 км', label: 'до залізничного сполучення' },
  ],
} satisfies NumbersData;

export const defaultAudience = {
  titleLine1: 'Для тих,',
  titleLine2: 'хто їде в гори',
  titleLine3: 'за станом',
  lead: 'FJELL підходить людям, які хочуть сповільнитися, відновитися і провести час без шуму масових курортів.',
  text: 'Проєкт орієнтований на мешканців великих міст, підприємців, креативний клас, пари, сім’ї з дітьми, remote workers і гостей, які шукають якісний відпочинок у природі без хаосу, черг і візуального шуму.',
  cards: [
    { title: 'Для короткої втечі на вихідні', text: 'Ідеальне місце для швидкого перезавантаження.' },
    { title: 'Для пар і приватного відпочинку', text: 'Атмосфера тиші та затишку.' },
    { title: 'Для wellness і відновлення', text: 'Програми догляду та SPA-ритуали.' },
    { title: 'Для інвестицій у lifestyle-нерухомість', text: 'Актив, що працює та приносить задоволення.' },
    { title: 'Для роботи з видом на гори', text: 'Простір для творчості та концентрації.' },
    { title: 'Для сімейного часу', text: 'Безпека та розваги для дітей.' },
  ],
} satisfies AudienceData;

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

export const defaultArchitecture = {
  titleLine1: 'Архітектура,',
  titleLine2: 'що не змагається',
  titleLine3: 'з природою',
  lead: 'Мінімалістична, стримана й тепла архітектура, інтегрована в карпатський ландшафт.',
  text: 'FJELL має передавати відчуття спокою ще до моменту заселення. Архітектура комплексу будується навколо панорамних видів, природних матеріалів, терас, повітря, світла й мінімуму візуального шуму.',
  features: [
    'інтеграція в ландшафт',
    'панорамні вікна',
    'тераси',
    'приватність',
    'відчуття камерності',
    'скандинавська стриманість',
  ],
} satisfies ArchitectureData;

export const defaultUnits = {
  titleLine1: 'Простори для відпочинку,',
  titleLine2: 'роботи й повернення до себе',
  lead: 'Оберіть формат, що відповідає вашому сценарію. Апартаменти та котеджі FJELL створені для коротких подорожей, довшого перебування й інвестиційного використання.',
  text: 'У комплексі передбачено апарт-готель і окремі котеджі. Формати проживання мають відповідати різним сценаріям: weekend escape, family stay, workation, приватний відпочинок або інвестиційна модель з професійним управлінням.',
  cards: [
    {
      title: 'Студія',
      specs: [
        { label: 'Площа:', value: 'від 42 м²' },
        { label: 'Кількість кімнат:', value: '1' },
        { label: 'Тераса:', value: 'ні' },
        { label: 'Статус:', value: 'у продажі' },
      ],
      button: { text: 'Детальніше' },
    },
    {
      title: 'Апартамент',
      specs: [
        { label: 'Площа:', value: 'від 26,1 м²' },
        { label: 'Кількість кімнат:', value: 'від 1' },
        { label: 'Тераса:', value: 'ні' },
        { label: 'Статус:', value: 'у продажі' },
      ],
      button: { text: 'Детальніше' },
    },
    {
      title: 'Котедж',
      specs: [
        { label: 'Площа:', value: 'від 62 м²' },
        { label: 'Кількість кімнат:', value: 'від 2' },
        { label: 'Тераса:', value: 'так' },
        { label: 'Статус:', value: 'у продажі' },
      ],
      button: { text: 'Детальніше' },
    },
  ],
} satisfies UnitsData;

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

/** Alt for default photos (also seeded into Sanity) */
export const defaultAlts = {
  hero: 'Туманний хвойний ліс у Карпатах',
  slavskoBackground: 'Карпатський ліс у тумані, вид згори',
  slavskoMain: 'Апарт-комплекс FJELL з басейном серед ялин',
  slavskoSecondary: 'Гори в тумані біля Славсько',
  cta: 'Територія FJELL: сходи, тераси та апарт-комплекс',
  aboutMain: 'Інтерʼєр котеджу з панорамними вікнами на ліс',
  aboutSmall: 'Пара на гірській стежці біля котеджу',
  aboutTop: 'Сімʼя в басейні апарт-комплексу',
  numbers: 'Апарт-комплекс FJELL з басейном і шезлонгами',
  audienceBackground: 'Гірський схил, вкритий високою травою',
  architectureSlides: ['Котеджі FJELL серед ялин із кам’яними сходами', 'Котедж FJELL з панорамними вікнами'],
  unitCards: ['Спальня студії в теплих тонах', 'Спальня апартаменту з деревʼяними панелями', 'Вітальня котеджу з каміном і видом на ліс'],
  audienceCards: [
    'Гість читає книгу біля вікна з видом на ліс',
    'Пара йде стежкою до котеджу в горах',
    'Ранкова йога на терасі серед ялин',
    'Котедж FJELL на трав’янистому схилі',
    'Робота за ноутбуком з видом на гори',
    'Сімʼя відпочиває в басейні апарт-комплексу',
  ],
};

/**
 * Design content for a section that is missing in Sanity (before seeding).
 * Only the whole section falls back: a field the client emptied stays empty on the site.
 */
export function withDefaults<T extends object>(data: T | undefined | null, defaults: T): T {
  return data ?? defaults;
}
