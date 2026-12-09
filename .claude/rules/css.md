# CSS: одиниці, стилі, анімації

## Структура стилів
- `src/styles/tokens/*.css`: токени (генеруються, вручну не правимо).
- `src/styles/global.css`: порядок шарів, скидання, базові стилі, утиліти. Підключається один раз у базовому лейауті.
- Блоки й елементи — у `<style is:global>` компонента. Стилі однієї сторінки — у цій сторінці.
- **Стилі лише через клас, як у Webflow:** без scoped-стилів Astro, щоб у HTML не було службових `astro-xxxx` / `data-astro-cid-*`, а в CSS — хвостів до селекторів. Ізоляцію дає методологія: кожен селектор починається з класу свого блоку (`.hero_…`), селекторів за тегами без класу немає. `:global()` не потрібен.

## Шари (`@layer`) — порядок важливості стилів
Порядок оголошено один раз (першим у `<head>` BaseLayout і на початку `global.css`), **один на всі проєкти**:
```css
@layer tokens, reset, base, vendor, typography, components, utilities;
```
Що правіше шар, то він сильніший, **незалежно від специфічності селектора**. Тому утиліта перебиває стиль компонента без `!important`.

| Шар | Що кладемо | Де |
|---|---|---|
| `tokens` | змінні `:root`, `[data-theme]`, токени анімацій | `fluid.css`, `tokens/*` (генератор), початок `global.css` |
| `reset` | скидання браузерних стилів | `global.css` |
| `base` | базові стилі тегів, `.wrapper`, фокус, автозаповнення, скролбар, reduced-motion | `global.css` |
| `vendor` | **CSS сторонніх бібліотек** (Lenis, Swiper, віджети): слабший за наші компоненти | `global.css` або `@import '…' layer(vendor);` |
| `typography` | стилі тексту з Figma (`.title-h2`, `.body-md`) | `tokens/text.css` (генератор) |
| `components` | `.container` і стилі всіх компонентів | `fluid.css`, `<style is:global>` компонентів |
| `utilities` | утиліти (`flex-v`, `gap-*`, `w-col-*`, `text-default-secondary`, `desktop-hide`…) | `global.css`, `tokens/utilities.css`, `tokens/width.css` |

- **Стилі компонента — повністю всередині `@layer components`:**
  ```astro
  <style is:global>
    @layer components {
      .about { … }
      .about_title { … }
    }
  </style>
  ```
  CSS поза шаром сильніший за всі шари, зокрема за утиліти. Хук `post-edit` це перевіряє.
- **`!important` не використовуємо.** Усередині шарів він працює навпаки (сильніший нижній шар), тому лишилося тільки два винятки в `base`: `prefers-reduced-motion` і `:-webkit-autofill` (перебиваємо стилі самого браузера). Хук свариться на будь-який інший.
- Нову бібліотеку з власним CSS підключаємо в шар `vendor`, а не просто імпортом.
- `@font-face` (Fontsource) — поза шарами: їм нема з чим конфліктувати.

## Одиниці
| Що | Одиниця |
|---|---|
| Будь-які розміри (шрифти, відступи, радіуси, ширини) | токени → `var(--size-N)` → `calc(N / 16 * 1rem * var(--fluid-scale))` |
| Залежить від висоти екрана (секція на весь екран) | `svh` / `dvh`, **не `vh`**: на мобільних `vh` не враховує адресний рядок |
| Залежить від ширини екрана | `vw` |
| Залежить від розміру шрифту (letter-spacing) | `em` |
| line-height | без одиниць |
| Менше 4px (бордери, outline) | `px` |
| Медіазапити | `px`: 991 / 479 |

Голі `px` ≥ 4 заборонені (хук `post-edit` попереджає).

## Медіазапити
```css
/* tablet + mobile */  @media (max-width: 991px) {}
/* лише tablet */      @media (min-width: 480px) and (max-width: 991px) {}
/* mobile */           @media (max-width: 479px) {}
```
Desktop-first, як у Webflow. Інших брейкпоінтів без критичної потреби не додаємо.

## Базові стилі (перенесені з `_source/style.css`)
- Заголовки, `p`, `blockquote`, `label` успадковують шрифт і не мають відступів. Вигляд задає клас стилю тексту.
- `a` успадковує колір; посилання всередині тексту (`:is(h1…h6, p) a`) підкреслені.
- `svg { display: block; width: 100%; height: 100%; }`.
- `a, button, input { touch-action: manipulation; }`.
- `body`: згладжування шрифтів, `overscroll-behavior: none`, `font-family: var(--font-primary)`.
- Автозаповнення інпутів (`:-webkit-autofill`) — **у кольорах токенів** input, не хардкод.
- Скролбар — за дизайном, кольори з токенів.
- Rich text (`[data-rich-text]`): у першого елемента немає верхнього відступу, в останнього — нижнього.
- **Фокус:** не `*:focus { outline: none }`, а `:focus:not(:focus-visible) { outline: none; }` + видимий стиль для `:focus-visible`.
- Картинки не перетягуються: `img { -webkit-user-drag: none; user-select: none; }`, плюс `draggable="false"` у компоненті.
- Обгортка сторінки: `.wrapper { overflow: clip; }` (не `hidden`, щоб працював `position: sticky`).
- `button_text`: `text-box-trim: trim-both; text-box-edge: cap alphabetic; line-height: 1;`.

## Обовʼязкові стани
- Кнопки: hover + pressed (`:active`) + disabled + focus-visible.
- Посилання, клікабельні іконки, хрестики: hover.
- Картки та інші клікабельні блоки: hover-ефект.
- Інпути: focus, error, disabled, placeholder.
- Форми: success, error (`[data-form-fail]`), loading у кнопки.
- Списки з CMS: empty-стан.
- Стрілки слайдера: disabled на першому й останньому слайді.

## Анімації
- **Надаємо перевагу CSS.** JS / GSAP — лише якщо сценарій неможливо або незручно зробити на CSS (GSAP ставимо з npm).
- Токени в `global.css`, **одні на весь проєкт**:
  ```css
  --ease-out: cubic-bezier(0.22, 1, 0.36, 1);
  --ease-in-out: cubic-bezier(0.65, 0, 0.35, 1);
  --duration-fast: 0.2s;
  --duration-base: 0.4s;
  --duration-slow: 0.8s;
  ```
  Використовуємо нелінійні out-ізинги. Конкретні значення погоджуємо з дизайном.
- Hover — лише на пристроях із мишею, щоб не «залипав» після тапу:
  ```css
  @media (hover: hover) { .card:hover { … } }
  ```
- `will-change: transform` — лише в елементів, у яких справді анімується transform.
- На мобільному спрощуємо (без паралаксу).
- `@media (prefers-reduced-motion: reduce)` — вимикаємо важкі анімації.
