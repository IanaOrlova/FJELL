# SEO, доступність, картинки, шрифти

## Семантика — з першого дня
Виправляти потім довго. Кожна секція — `<section>` із заголовком; навігація — `<nav>`; списки — `<ul>/<li>`; картки — `<article>`; один `<h1>` на сторінку; рівні заголовків не перескакують. Тег задає зміст, вигляд — клас стилю тексту.

## Head (BaseLayout)
- `<html lang="…">` — мова контенту з Figma. Якщо локалей більше однієї — `hreflang`.
- `<title>` і `<meta name="description">` — у кожної сторінки й кожного документа CMS (обʼєкт `seo` у Sanity, з fallback).
- OG: `og:title`, `og:description`, `og:image` (за замовчуванням із `settings`), `twitter:card`.
- Favicon (svg + ico) і `apple-touch-icon`.
- JSON-LD (Organization, BreadcrumbList, Article) — **за погодженням із клієнтом**, дані з Sanity.

## Індексація
- `@astrojs/sitemap` → `sitemap.xml`.
- `robots.txt`: закритий `/admin`, вказаний sitemap.
- Превʼю Netlify, гілки й піддомени → `X-Robots-Tag: noindex` (через `netlify.toml` за контекстом деплою). Індексується лише прод-домен.
- Важливий для індексації контент **не ховаємо** в модалки, «read more» і `display: none` при завантаженні.
- Зайвих брейкпоінтів, локалей і e-commerce без критичної потреби немає.

## Хлібні крихти
Над `<h1>`, не дублюються на сторінці, останній елемент (поточна сторінка) — не посилання, в один рядок із `…`. Плюс BreadcrumbList у JSON-LD.

## Посилання (`<Link>`)
- У кожного посилання є реальний `href`.
- Посилання описові. Якщо тексту немає (іконка, картинка) — `aria-label`. Якщо текст неінформативний («Детальніше») — `aria-label` із контекстом.
- Зовнішні посилання: `target="_blank" rel="nofollow noreferrer noopener"` — компонент ставить сам.
- Кнопка-дія — `<button>`, перехід — `<a>`.

## Картинки (`<SanityImage>`)
- Формат: avif із запасним webp (`<picture>`), srcset через CDN Sanity, ширина до **2560**, урахування hotspot і crop.
- `width` і `height` з метаданих Sanity; якщо пропорції задає обгортка — `aspect-ratio` на ній (проти CLS).
- `loading="lazy"` для всіх, **крім hero й біжучих рядків**: там `loading="eager" fetchpriority="high"`.
- Alt і title: із Sanity; якщо порожньо — шаблон `{Назва сторінки} - N` (N — номер картинки на сторінці).
- `draggable="false"`.
- Статичні картинки проєкту (декор) — `<Image>` / `<Picture>` з `astro:assets`.
- **SVG — розміткою**, не картинкою: `import Logo from '../icons/logo.svg'` → `<Logo />`.

## Шрифти
- Лише **self-hosted** woff2 (Astro Fonts API / Fontsource), не Google Fonts за посиланням.
- Вантажимо **лише використані накреслення**.
- `font-display: swap`.
- `preload` для шрифту, який видно в hero.
- `font-family` — на `body` (через `--font-primary`), не на кожному елементі.

## Доступність
- Видимий `:focus-visible` у всіх інтерактивних елементів.
- Модалки — `<dialog>` з поверненням фокусу.
- Іконки-кнопки — `aria-label`. Декоративні svg — `aria-hidden="true"`.
- Поля форм — `<label>` (видимий або `sr-only`).
- `prefers-reduced-motion` враховується.

## Продуктивність
- Lighthouse (PageSpeed) перевіряємо регулярно, а не лише наприкінці.
- Стороннє — наприкінці `<body>`, `async` / `defer`, чати з затримкою (`rules/scripts.md`).
- Без CDN-запитів для маленьких бібліотек.

## Наприкінці роботи
- Видалені зайві стилі й скрипти.
- 301-редиректи налаштовані (документи `redirect` у Sanity).
- Sitemap згенерований, robots.txt перевірений.
- **Користувач** додає sitemap у Google Search Console.
