// Default content — texts from the Figma design.
// Used only when a whole section is missing in Sanity (see withDefaults): an emptied field stays empty.
// scripts/sanity-seed.mjs fills Sanity with the same content.
// Default photos — src/data/defaultImages.ts.
import type { AboutData, ArchitectureData, AudienceData, ConstructionData, CtaData, FaqData, HeroData, InvestmentData, NumbersData, SeasonsData, SettingsData, SlavskoData, TerritoryData, UnitsData, WellnessData } from '../lib/sanity/types';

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
  address: 'Львівська область, селище Славсько, провулок Устияновича, 32',
  phone: '+38 000 00 00',
  email: 'hello@fjell.com',
  footerNav: [
    { label: 'Про проєкт', href: '#about' },
    { label: 'Цифри', href: '#numbers' },
    { label: 'Для кого', href: '#audience' },
    { label: 'Локація', href: '#location' },
    { label: 'Юніти', href: '#units' },
    { label: 'Для інвесторів', href: '#investors' },
    { label: 'Девелопер', href: '#developer' },
    { label: 'Хід будівництва', href: '#construction' },
  ],
  // Placeholders until the client sends real profiles (agreed with the user)
  facebook: 'https://facebook.com',
  instagram: 'https://instagram.com',
  youtube: 'https://youtube.com',
  siteTitle: 'FJELL Mountain Resort',
  metaDescription:
    'FJELL Mountain Resort — бутиковий апарт-комплекс і котеджі у Славсько для відпочинку, відновлення та інвестицій у Карпатах.',
  notFound: {
    title: 'Ой, схоже такої сторінки не існує',
    text: 'Скоріш за все, сторінка видалена, або переміщена на іншу адресу. Радимо вам перейти на головну сторінку сайту',
    buttonText: 'На головну',
  },
  requestPopup: {
    title: 'Дізнайтесь більше про інвестицію у FJELL',
    text: 'Залиште заявку, і команда проєкту надішле презентацію, доступні формати нерухомості та умови придбання.',
  },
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

export const defaultSeasons = {
  titleLine1: 'Одна локація',
  titleLine2: '— різні стани',
  lead: 'FJELL створюється не навколо одного сезону, а навколо різних сценаріїв відпочинку протягом року.',
  text: 'Взимку — лижі, камін, SPA і тиша після активного дня. Навесні — прогулянки, свіже повітря й перезавантаження. Влітку — басейн, маршрути, сімейний відпочинок і робота з видом на гори. Восени — туман, гастрономія, повільний темп і час для себе.',
  cards: [
    { title: 'Winter: лижі, SPA, камін', text: 'Зимова казка з активним відпочинком та релаксом.' },
    { title: 'Spring: прогулянки, природа, reset', text: 'Відновлення сил під час пробудження гір.' },
    { title: 'Summer: басейн, тераси, сімейний відпочинок', text: 'Теплі дні біля води та гірські маршрути.' },
    { title: 'Autumn: туман, гастрономія, slow living', text: 'Час для роздумів, смачної їжі та тиші.' },
    { title: 'Workation: тиша, приватність, remote work', text: 'Ваш ідеальний офіс з краєвидом на Карпати.' },
    { title: 'Weekend escape: коротка втеча з міста', text: 'Швидке перезавантаження за 2-3 дні.' },
  ],
} satisfies SeasonsData;

export const defaultWellness = {
  titleLine1: 'Відпочинок,',
  titleLine2: 'який повертає',
  titleLine3: 'баланс',
  lead: 'SPA, вода, тиша, природа й повільний темп як частини досвіду FJELL.',
  text: 'Wellness у FJELL — це не окрема послуга, а логіка всього комплексу. Тут важливі світло, матеріали, звук, запахи, вода, тепло й відчуття приватності. Все має працювати на стан спокою та відновлення.',
  features: ['SPA-зона', 'Басейни', 'Камін', 'Wellness-процедури', 'Маршрути для прогулянок', 'Тиша і приватність'],
} satisfies WellnessData;

export const defaultTerritory = {
  titleLine1: 'Продумана',
  titleLine2: 'територія',
  titleLine3: 'для різних',
  titleLine4: 'сценаріїв',
  titleLine5: 'перебування',
  lead: 'FJELL поєднує проживання, відновлення, гастрономію, активність і сімейний відпочинок в межах одного комплексу.',
  text: 'Власна інфраструктура робить FJELL не просто місцем для ночівлі, а повноцінною destination-локацією. Гість може приїхати на кілька днів і отримати все необхідне для відпочинку без потреби шукати сервіси за межами комплексу.',
} satisfies TerritoryData;

export const defaultInvestment = {
  investTitleLine1: 'Інвестиція',
  investTitleLine2: 'у гірський напрямок',
  investTitleLine3: 'ранньої хвилі',
  investLead: 'FJELL створюється в регіоні, який має потенціал зростання, туристичний попит і нову інфраструктурну динаміку.',
  investText: "Славсько поступово стає одним із напрямків нової карпатської нерухомості. Розвиток туристичної інфраструктури, інтерес великих інвесторів і цілорічний потенціал локації створюють передумови для капіталізації об'єктів у регіоні.",
  benefits: [
    'Ранній вхід у напрямок',
    'Потенціал капіталізації',
    '365-day destination model',
    'Туристичний попит на Карпати',
    'Продукт не тільки для відпочинку, а й для доходу',
    'Сусідство з великими інфраструктурними інвестиціями',
  ],
  managementTitleLine1: 'Професійне управління',
  managementTitleLine2: 'без операційного навантаження',
  managementTitleLine3: 'для власника',
  managementLead: 'Комплексом керуватиме Maestro Hotel Management — команда з досвідом у преміальному hospitality-сегменті.',
  managementText: 'Лідер ринку, що увійшов до рейтингу Forbes Next 250. Понад 10 років керує преміальними готелями, курортами та ресторанними комплексами в Україні, поєднуючи стратегічний підхід, міжнародні стандарти гостинності та глибоку експертизу у створенні сучасних lifestyle-дестинацій.',
  developerTitle: 'FORMA 2.0 — девелопер нового покоління',
  developerLead: 'Команда, що створює не просто квадратні метри, а культуру життя.',
  developerText: 'FORMA 2.0 відповідає за девелопмент проєкту та реалізацію комплексу. У фокусі — якісна інфраструктура, сучасні технології будівництва, довговічність експлуатації та продукт, який зберігає цінність у часі.',
} satisfies InvestmentData;

export const defaultConstruction = {
  title: 'Хід будівництва',
  stages: [
    { percent: 75, date: 'Липень 2026', title: 'Підготовчі роботи' },
    { percent: 45, date: 'Липень 2026', title: 'Земляні роботи' },
    { percent: 32, date: 'Липень 2026', title: 'Інженерні мережі' },
    { percent: 32, date: 'Липень 2026', title: 'Фундаментні роботи' },
    { percent: 5, date: 'Липень 2026', title: 'Мурування стін' },
    { percent: 10, date: 'Липень 2026', title: 'Монолітні роботи' },
  ],
} satisfies ConstructionData;

/** Placeholder answers until the client writes real ones (agreed with the user) */
const LOREM =
  'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.';

export const defaultFaq = {
  title: 'Питання, які важливо поставити до купівлі',
  subtitle: 'Короткі відповіді на головні питання покупців та інвесторів.',
  items: [
    { question: 'Що саме можна придбати у FJELL?', answer: LOREM },
    { question: 'Чи можна користуватися апартаментами самому?', answer: LOREM },
    { question: 'Хто управляє нерухомістю?', answer: LOREM },
    { question: 'Як формується дохід інвестора?', answer: LOREM },
    { question: 'Які витрати має власник?', answer: LOREM },
    { question: 'Коли планується завершення будівництва?', answer: LOREM },
    { question: 'Які документи є по проєкту?', answer: LOREM },
    { question: 'Чи є розтермінування?', answer: LOREM },
    { question: 'Що входить у вартість?', answer: LOREM },
    { question: 'Чим FJELL відрізняється від класичного готелю чи апарт-комплексу?', answer: LOREM },
  ],
} satisfies FaqData;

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
  consentText: 'Надсилаючи заявку, ви погоджуєтеся на обробку персональних даних.',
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
  seasonCards: [
    'Вітальня котеджу з каміном і видом на засніжений ліс',
    'Пара туристів на гірській стежці на заході сонця',
    'Басейн апарт-комплексу з шезлонгами',
    'Плетені крісла на терасі серед зелені',
    'Чоловік працює за ноутбуком біля вікна',
    'Тераси апарт-комплексу FJELL з квітами',
  ],
  investment: 'Туманний хвойний ліс на схилі гори',
  wellness: 'Двір апарт-комплексу FJELL з басейном, кафе та ялинами',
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
