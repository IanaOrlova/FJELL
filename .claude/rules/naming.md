# Методология классов

## Синтаксис
- Только **lowercase**, без пробелов.
- `-`: дефис между словами одной сущности (`mini-course`).
- `_`: разделитель блока и элемента (`mini-course_title`).
- `/`: разделитель значений для брейкпоинтов **desktop / tablet / mobile** (`col--4/2/1`).
- `--`: комбо-классы и уникальные миксы.

## Типы классов
| Тип | Шаблон | Примеры | Где стили |
|---|---|---|---|
| **Блок** | `block`, `word1-word2` | `about`, `card`, `mini-course` | `<style is:global>` компонента |
| **Элемент** | `block_element` | `about_head`, `card_media`, `mini-course_title` | `<style is:global>` компонента |
| **Модификатор** (комбо) | `name--value` | `type--big`, `rows--equal`, `gap--25/15`, `module--product-card` | рядом с базовым классом |
| **Уникальный микс** | `--name--value` | `--home--about`, `--section--about`, `--page--about`, `--is--last`, `--padding-btm--43/34` | только в одном месте |
| **Утилита** | `property-value` | `flex-v`, `text-align-center`, `mobile-hide` | `src/styles/global.css` |

- **Модификатор** существует только в контексте базового класса и сам по себе свойств не несёт.
- **Уникальный микс** — гарантия, что с этим базовым классом он больше нигде в проекте не встретится. `--` в начале подсказывает: «не переиспользовать».
  - `--page--about`: только для этой страницы;
  - `--section--about`: только для этой секции;
  - `--home--about`: секция about на главной;
  - `--module--product-card`: все продуктовые карточки;
  - `--is--last` / `--is--first`: позиция элемента.

## Значения по брейкпоинтам
- Три значения через `/` = **desktop / tablet / mobile**; одно значение = для всех.
  - `col--4/2/1`: колонок в гриде 4 / 2 / 1; `col--4`: везде 4.
  - `width--200/150/100`: ширина по брейкпоинтам; `width--50%`: везде.
  - `width--50%/auto/auto`: ограничение только на desktop.
  - `text-size-20/20/18`, `gap--25/15` (два значения = desktop+tablet / mobile).
- **Числа в именах — px из Figma.** В CSS всегда `calc(N / 16 * 1rem * var(--fluid-scale))` или `var(--size-N)`.

## Префиксы брейкпоинтов
| Префикс | Диапазон | Пример |
|---|---|---|
| `adapt-` | ≤ 991 (tablet + mobile) | `adapt-position--relative` |
| `tablet-` | 480–991 | `tablet-overflow--auto` |
| `mob-` | ≤ 479 | `mob-width--100%` |

```css
@media (max-width: 991px) { .adapt-position--relative { position: relative; } }
@media (min-width: 480px) and (max-width: 991px) { .tablet-overflow--auto { overflow: auto; } }
@media (max-width: 479px) { .mob-width--100\% { width: 100%; } }
```

## Колонки
- `col--4/2/1`: **количество колонок грида** (desktop / tablet / mobile).
- `w-col-N`, `tablet-w-col-N`, `mob-w-col-N`: **ширина элемента** в колонках сетки Figma (12 / 6 / 2), через `--column-size` и `--column-gap`.
- Grid или flex — **по макету**: не все макеты строго лежат на сетке.

## Утилиты (global.css)
- **Раскладка:** `flex-v`, `flex-h`, `flex-v/h/v`, `flex-h/v/h` (направление по брейкпоинтам), `flex--wrap`, `grid-2col`, `grid-3col`, `grid-4col`, `align-start/center/end/stretch`, `justify-start/center/end/space-between/space-around`.
- **Видимость:** `desktop-hide` (> 991), `tablet-hide` (480–991), `mobile-hide` (≤ 479), `desktop-only`, `mobile-only`, `display--none`, `sr-only`.
- **Текст:** `text-size-*`, `text-weight-light/regular/medium/semibold/bold/extra-bold/black`, `text-style-uppercase/lowercase`, `text-align-left/center/right`.
- **Цвет текста** (генерируется в `tokens/utilities.css`): класс = имя переменной Figma — `text-default-primary`, `text-default-secondary`, `text-always-white-a80`, `text-always-clay`…
- **Прочее:** `position--relative`, `overflow--hidden`, `width--100%`, `height--100%`, `margin-top--auto`, `scrollbar--hidden`.
- **Семантические** (генерируются из токенов): `gap-*`, `padding-*`, `border-radius-*`, `border-width-*`, `icon-*`.

### Переименование классов из Webflow (`_source/style.css`)
| Было | Стало |
|---|---|
| `position-relative`, `overflow-hidden` | `position--relative`, `overflow--hidden` |
| `width-100`, `height-100`, `width-full-desktop` | `width--100%`, `height--100%` |
| `width-full-mobile` | `mob-width--100%` |
| `margin-top-auto`, `display-none`, `wrap` | `margin-top--auto`, `display--none`, `flex--wrap` |
| `text-weight-300…900` | `text-weight-light…black` |
| `no-scrollbar` | `scrollbar--hidden` |
| `landscape-hide` | удалён (нет брейкпоинта landscape) |
| `header-scrolled` | состояние через `[data-scrolled]` |
| `[data-wf--span--variant="button-text"]` | стиль текста `button_text` |
| `wf-design-mode`, `site-scrollbar`, `.w-*` | удалены |

## Стили текста
Классы генерируются из Text Styles Figma (`src/styles/tokens/text.css`): `title-h1…title-h5`, `body-lg`, `body-md`, `body-md-caps`, `body-sm`, `body-sm-caps`, `body-sm-secondary`, `body-2-sm`, `link`, `button_text`, `placeholder`, `caption`. Каждый собирает шрифт, размер (семантический токен — сам меняется на мобильном), weight, line-height, letter-spacing и регистр.
Тег отвечает за SEO, класс — за внешний вид: `<Heading as="h2" variant="title-h1">`.

## CSS: экранирование
`/`, `%` и `--` в начале — допустимые имена в HTML, но в селекторе CSS `/` и `%` экранируются:
```css
.col--4\/2\/1 { … }
.width--50\% { … }
.--home--about { … }
```
Хук `post-edit` ругается на неэкранированные `/` и `%` в селекторах.

## Класс элемента — только когда нужен
- Класс `block_element` ставим, **только если у него есть свои стили** в компоненте. Пустых классов «на будущее» нет: тексту хватает стиля текста (`title-h5`), заголовку — `variant` у `<Heading>`.
- **Цвет текста:** базовый цвет задаём на секции (`.about { color: var(--text-default-primary) }`). Элемент, цвет которого отличается от остального текста секции, получает отдельный класс цвета, а не `color` в своих стилях: `<p class="title-h5 text-default-secondary">`.
- Состояния цвета (hover ссылок, иконки) остаются в стилях компонента.

## Ограничения
- **Не больше 3 классов на элементе.** Если нужно больше — уникальный класс.
- CSS задаём на самом высоком возможном уровне (`font-family` на `body`, а не на каждом заголовке).
- Стили, нужные только одной странице, — в этой странице, не в общих компонентах.
