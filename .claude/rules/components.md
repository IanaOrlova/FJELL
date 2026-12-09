# Компоненты Astro

## Структура
```
src/
├─ components/
│  ├─ ui/        # универсальный минимум, переходит из проекта в проект
│  ├─ blocks/    # компоненты конкретного проекта: Card, FaqItem, ProductCard…
│  └─ sections/  # секции страниц: Hero, About, Faq… (каждая связана со схемой Sanity)
├─ layouts/      # BaseLayout (head, fluid.js, шрифты, SEO), PageLayout
├─ pages/
├─ scripts/      # fluid.js, forms.js, form-submit.js, lenis-menu.js
└─ styles/       # tokens/, global.css
```

**Универсальный минимум `ui/`:** Button, Link, Icon, SanityImage, Input (+ textarea) / Checkbox / RadioGroup, Modal, VideoEmbed, Slider, Pagination, Breadcrumbs.

- **Заголовки и текст — обычные теги с классом стиля**, без компонентов-обёрток: `<h1 class="title-h2">`, `<p class="body-md">`. Тег — для SEO, класс — для вида.
- **Контейнер** — класс `.container`, без компонента.
- **Форма целиком** (поля, кнопка, success / fail, атрибуты Netlify) — блок в `blocks/` (`LeadForm`). Секция только ставит её и задаёт ширину классом. Поля внутри — компоненты `ui/` (`Input`, `RadioGroup`), чтобы собирать из них и другие формы.

## Структура секции: секция → контейнер → контент
Весь контент секции лежит в `.container` (`src/styles/fluid.css`):
```astro
<section class="about">
  <div class="about_bg">…</div>            <!-- фон на всю ширину — вне контейнера -->
  <div class="about_inner container">…</div>  <!-- весь контент — внутри -->
</section>
```
- **Desktop:** ширина = 12 колонок Figma (`--container-width-12col`, сейчас 1420), по центру.
- **Tablet / mobile:** 100% ширины + боковые отступы `--container-padding-left-right` из Figma (сейчас 40 / 20).
- Секция сама боковых отступов не задаёт: только вертикальные (`--section-padding-*`) и фон.
- Вне контейнера — только то, что по макету идёт до края экрана: фоновые фото, фото «в край» (как в CTA с картинкой на половину экрана). Текст и элементы рядом с таким фото всё равно выравниваются по краю контейнера.

## Имена
- Файл — PascalCase: `MiniCourse.astro`.
- Корневой класс — блок по методологии: `mini-course`; элементы — `mini-course_title`.
- Секция: `sections/About.astro` ↔ схема Sanity `about` ↔ класс `about`.

## Пропы и атрибуты
- Каждый компонент принимает **любые атрибуты** и прокидывает их на корневой элемент (аналог custom element в Webflow):
  ```astro
  ---
  interface Props extends astroHTML.JSX.HTMLAttributes {
    variant?: 'default' | 'big';
  }
  const { variant = 'default', class: className, ...rest } = Astro.props;
  ---
  <div class:list={['card', variant !== 'default' && `type--${variant}`, className]} {...rest}>
    <slot />
  </div>
  ```
- **Варианты** — проп `variant` (и другие явные пропы) → модификатор `type--big`. Все варианты и модификации берём из компонентов Figma.
- Пропы типизируем через `interface Props`.

## Slot или пропы
- **`<slot>`**, когда:
  - дочерних элементов неизвестное количество (faq items, карточки в списке);
  - внутри произвольная разметка.
- **Пропы**, когда структура фиксирована (заголовок, текст, картинка).
- Ребёнок с большим количеством настроек (Button) внутри родителя: родитель принимает **объект**, а не десяток пропов:
  ```astro
  <Hero title="…" button={{ text: 'Записаться', href: '/form', variant: 'primary' }} />
  ```
- Если макет родителя не предполагает компонентов внутри — обычные элементы.

## Перед разработкой (обязательная часть плана задачи)
1. Список компонентов: новые / переиспользуемые / модифицируемые.
2. Глубина компонентизации: что отдельный компонент, а что разметка внутри.
3. Что настраивается пропами, какие варианты.
4. Что редактирует клиент в Sanity, какие варианты он переключает сам (например, «картинка слева / справа»).

## Чек-лист компонента
- Понятное имя, логичная папка.
- Атрибуты прокидываются на корень (`...rest`).
- Все состояния из `rules/css.md` (hover, pressed, focus, disabled).
- Скрипт компонента — один `<script>` в этом же файле (см. `rules/scripts.md`).
- Семантичный тег корня (`section`, `article`, `nav`, `header`, `footer`, `ul/li`…).
