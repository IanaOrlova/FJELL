# SEO, доступность, картинки, шрифты

## Семантика — с первого дня
Исправлять потом долго. Каждая секция — `<section>` с заголовком; навигация — `<nav>`; списки — `<ul>/<li>`; карточки — `<article>`; один `<h1>` на страницу; уровни заголовков не перескакивают. Тег задаёт смысл, вид — класс стиля текста.

## Head (BaseLayout)
- `<html lang="…">` — язык контента из Figma. Если локалей больше одной — `hreflang`.
- `<title>` и `<meta name="description">` — у каждой страницы и каждого документа CMS (объект `seo` в Sanity, с fallback).
- OG: `og:title`, `og:description`, `og:image` (по умолчанию из `settings`), `twitter:card`.
- Favicon (svg + ico) и `apple-touch-icon`.
- JSON-LD (Organization, BreadcrumbList, Article) — **по согласованию с клиентом**, данные из Sanity.

## Индексация
- `@astrojs/sitemap` → `sitemap.xml`.
- `robots.txt`: закрыт `/admin`, указан sitemap.
- Превью Netlify, ветки и поддомены → `X-Robots-Tag: noindex` (через `netlify.toml` по контексту деплоя). Индексируется только прод-домен.
- Важный для индексации контент **не прячем** в модалки, «read more» и `display: none` при загрузке.
- Лишних брейкпоинтов, локалей и e-commerce без критичной необходимости нет.

## Хлебные крошки
Над `<h1>`, не дублируются на странице, последний элемент (текущая страница) — не ссылка, в одну строку с `…`. Плюс BreadcrumbList в JSON-LD.

## Ссылки (`<Link>`)
- У каждой ссылки есть реальный `href`.
- Ссылки описательные. Если текста нет (иконка, картинка) — `aria-label`. Если текст неинформативный («Подробнее») — `aria-label` с контекстом.
- Внешние ссылки: `target="_blank" rel="nofollow noreferrer noopener"` — компонент ставит сам.
- Кнопка-действие — `<button>`, переход — `<a>`.

## Картинки (`<SanityImage>`)
- Формат: avif с запасным webp (`<picture>`), srcset через CDN Sanity, ширина до **2560**, учёт hotspot и crop.
- `width` и `height` из метаданных Sanity; если пропорции задаёт обёртка — `aspect-ratio` на ней (против CLS).
- `loading="lazy"` для всех, **кроме hero и бегущих строк**: там `loading="eager" fetchpriority="high"`.
- Alt и title: из Sanity; если пусто — шаблон `{Название страницы} - N` (N — номер картинки на странице).
- `draggable="false"`.
- Статичные картинки проекта (декор) — `<Image>` / `<Picture>` из `astro:assets`.
- **SVG — разметкой**, не картинкой: `import Logo from '../icons/logo.svg'` → `<Logo />`.

## Шрифты
- Только **self-hosted** woff2 (Astro Fonts API / Fontsource), не Google Fonts по ссылке.
- Грузим **только используемые начертания**.
- `font-display: swap`.
- `preload` для шрифта, который виден в hero.
- `font-family` — на `body` (через `--font-primary`), не на каждом элементе.

## Доступность
- Видимый `:focus-visible` у всех интерактивных элементов.
- Модалки — `<dialog>` с возвратом фокуса.
- Иконки-кнопки — `aria-label`. Декоративные svg — `aria-hidden="true"`.
- Поля форм — `<label>` (видимый или `sr-only`).
- `prefers-reduced-motion` учитывается.

## Производительность
- Lighthouse (PageSpeed) проверяем регулярно, а не только в конце.
- Стороннее — в конце `<body>`, `async` / `defer`, чаты с задержкой (`rules/scripts.md`).
- Без CDN-запросов для маленьких библиотек.

## В конце работы
- Удалены лишние стили и скрипты.
- 301-редиректы настроены (документы `redirect` в Sanity).
- Sitemap сгенерирован, robots.txt проверен.
- **Пользователь** добавляет sitemap в Google Search Console.
