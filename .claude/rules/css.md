# CSS: единицы, стили, анимации

## Структура стилей
- `src/styles/tokens/*.css`: токены (генерируются, руками не правим).
- `src/styles/global.css`: сброс, базовые стили, утилиты. Подключается один раз в базовом лейауте.
- Блоки и элементы — в `<style is:global>` компонента. Стили одной страницы — в этой странице.
- **Стили только через класс, как в Webflow:** без scoped-стилей Astro, чтобы в HTML не было служебных `astro-xxxx` / `data-astro-cid-*`, а в CSS — хвостов к селекторам. Изоляцию даёт методология: каждый селектор начинается с класса своего блока (`.hero_…`), селекторов по тегам без класса нет. `:global()` не нужен.
- `!important` только у утилит, чтобы они перебивали стили блоков (как в Webflow).

## Единицы
| Что | Единица |
|---|---|
| Любые размеры (шрифты, отступы, радиусы, ширины) | токены → `var(--size-N)` → `calc(N / 16 * 1rem * var(--fluid-scale))` |
| Зависит от высоты экрана (секция на весь экран) | `svh` / `dvh`, **не `vh`**: на мобильных `vh` не учитывает адресную строку |
| Зависит от ширины экрана | `vw` |
| Зависит от размера шрифта (letter-spacing) | `em` |
| line-height | без единиц |
| Меньше 4px (бордеры, outline) | `px` |
| Медиазапросы | `px`: 991 / 479 |

Голые `px` ≥ 4 запрещены (хук `post-edit` предупреждает).

## Медиазапросы
```css
/* tablet + mobile */  @media (max-width: 991px) {}
/* только tablet */    @media (min-width: 480px) and (max-width: 991px) {}
/* mobile */           @media (max-width: 479px) {}
```
Desktop-first, как в Webflow. Других брейкпоинтов без критичной необходимости не добавляем.

## Базовые стили (переносятся из `_source/style.css`)
- Заголовки, `p`, `blockquote`, `label` наследуют шрифт и не имеют отступов. Вид задаётся классом стиля текста.
- `a` наследует цвет; ссылки внутри текста (`:is(h1…h6, p) a`) подчёркнуты.
- `svg { display: block; width: 100%; height: 100%; }`.
- `a, button, input { touch-action: manipulation; }`.
- `body`: сглаживание шрифтов, `overscroll-behavior: none`, `font-family: var(--font-primary)`.
- Автозаполнение инпутов (`:-webkit-autofill`) — **в цветах токенов** input, не хардкод.
- Скроллбар — по дизайну, цвета из токенов.
- Rich text (`[data-rich-text]`): у первого элемента нет верхнего отступа, у последнего — нижнего.
- **Фокус:** не `*:focus { outline: none }`, а `:focus:not(:focus-visible) { outline: none; }` + видимый стиль для `:focus-visible`.
- Картинки не перетаскиваются: `img { -webkit-user-drag: none; user-select: none; }`, плюс `draggable="false"` в компоненте.
- Обёртка страницы: `.wrapper { overflow: clip; }` (не `hidden`, чтобы работал `position: sticky`).
- `button_text`: `text-box-trim: trim-both; text-box-edge: cap alphabetic; line-height: 1;`.

## Обязательные состояния
- Кнопки: hover + pressed (`:active`) + disabled + focus-visible.
- Ссылки, кликабельные иконки, крестики: hover.
- Карточки и другие кликабельные блоки: hover-эффект.
- Инпуты: focus, error, disabled, placeholder.
- Формы: success, error (`[data-form-fail]`), loading у кнопки.
- Списки из CMS: empty-состояние.
- Стрелки слайдера: disabled на первом и последнем слайде.

## Анимации
- **Предпочитаем CSS.** JS / GSAP — только если сценарий невозможно или неудобно сделать на CSS (GSAP ставим из npm).
- Токены в `global.css`, **одни на весь проект**:
  ```css
  --ease-out: cubic-bezier(0.22, 1, 0.36, 1);
  --ease-in-out: cubic-bezier(0.65, 0, 0.35, 1);
  --duration-fast: 0.2s;
  --duration-base: 0.4s;
  --duration-slow: 0.8s;
  ```
  Используем нелинейные out-изинги. Конкретные значения согласуем с дизайном.
- Hover — только на устройствах с мышью, чтобы не «залипал» после тапа:
  ```css
  @media (hover: hover) { .card:hover { … } }
  ```
- `will-change: transform` — только у элементов, у которых реально анимируется transform.
- На мобильном упрощаем (без параллакса).
- `@media (prefers-reduced-motion: reduce)` — отключаем тяжёлые анимации.
