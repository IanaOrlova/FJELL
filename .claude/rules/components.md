# Компоненти Astro

## Структура
```
src/
├─ components/
│  ├─ ui/        # універсальний мінімум, переходить із проєкту в проєкт
│  ├─ blocks/    # компоненти конкретного проєкту: Card, FaqItem, ProductCard…
│  └─ sections/  # секції сторінок: Hero, About, Faq… (кожна повʼязана зі схемою Sanity)
├─ layouts/      # BaseLayout (head, fluid.js, шрифти, SEO), PageLayout
├─ pages/
├─ scripts/      # fluid.js, forms.js, form-submit.js, lenis-menu.js
└─ styles/       # tokens/, global.css
```

**Універсальний мінімум `ui/`:** Button, Link, Icon, SanityImage, Input (+ textarea) / Checkbox / RadioGroup, Modal, VideoEmbed, Slider, Pagination, Breadcrumbs.

- **Заголовки й текст — звичайні теги з класом стилю**, без компонентів-обгорток: `<h1 class="title-h2">`, `<p class="body-md">`. Тег — для SEO, клас — для вигляду.
- **Контейнер** — клас `.container`, без компонента.
- **Форма повністю** (поля, кнопка, success / fail, атрибути Netlify) — блок у `blocks/` (`LeadForm`). Секція лише ставить її й задає ширину класом. Поля всередині — компоненти `ui/` (`Input`, `RadioGroup`), щоб збирати з них і інші форми.

## Структура секції: секція → контейнер → контент
Увесь контент секції лежить у `.container` (`src/styles/fluid.css`):
```astro
<section class="about">
  <div class="about_bg">…</div>            <!-- фон на всю ширину — поза контейнером -->
  <div class="about_inner container">…</div>  <!-- увесь контент — всередині -->
</section>
```
- **Desktop:** ширина = 12 колонок Figma (`--container-width-12col`, зараз 1420), по центру.
- **Tablet / mobile:** 100% ширини + бічні відступи `--container-padding-left-right` з Figma (зараз 40 / 20).
- Секція сама бічних відступів не задає: лише вертикальні (`--section-padding-*`) і фон.
- Поза контейнером — лише те, що за макетом іде до краю екрана: фонові фото, фото «в край» (як у CTA з картинкою на пів екрана). Текст і елементи поруч із таким фото все одно вирівнюються по краю контейнера.

## Імена
- Файл — PascalCase: `MiniCourse.astro`.
- Кореневий клас — блок за методологією: `mini-course`; елементи — `mini-course_title`.
- Секція: `sections/About.astro` ↔ схема Sanity `about` ↔ клас `about`.

## Пропси й атрибути
- Кожен компонент приймає **будь-які атрибути** й прокидає їх на кореневий елемент (аналог custom element у Webflow):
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
- **Варіанти** — пропс `variant` (та інші явні пропси) → модифікатор `type--big`. Усі варіанти й модифікації беремо з компонентів Figma.
- Пропси типізуємо через `interface Props`.

## Slot чи пропси
- **`<slot>`**, коли:
  - дочірніх елементів невідома кількість (faq items, картки в списку);
  - усередині довільна розмітка.
- **Пропси**, коли структура фіксована (заголовок, текст, картинка).
- Дочірній компонент із великою кількістю налаштувань (Button) усередині батьківського: батьківський приймає **обʼєкт**, а не десяток пропсів:
  ```astro
  <Hero title="…" button={{ text: 'Записатися', href: '/form', variant: 'primary' }} />
  ```
- Якщо макет батьківського компонента не передбачає компонентів усередині — звичайні елементи.

## Перед розробкою (обовʼязкова частина плану завдання)
1. Список компонентів: нові / перевикористані / змінені.
2. Глибина компонентизації: що окремий компонент, а що розмітка всередині.
3. Що налаштовується пропсами, які варіанти.
4. Що редагує клієнт у Sanity, які варіанти він перемикає сам (наприклад, «картинка зліва / справа»).

## Чек-лист компонента
- Зрозуміле імʼя, логічна папка.
- Атрибути прокидаються на корінь (`...rest`).
- Усі стани з `rules/css.md` (hover, pressed, focus, disabled).
- Стилі — `<style is:global>` з `@layer components { … }` усередині, без `!important` (`rules/css.md` → «Шари»).
- Скрипт компонента — один `<script>` у цьому ж файлі (див. `rules/scripts.md`).
- Семантичний тег кореня (`section`, `article`, `nav`, `header`, `footer`, `ul/li`…).
