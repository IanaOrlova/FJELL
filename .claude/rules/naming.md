# Методологія класів

## Синтаксис
- Лише **lowercase**, без пробілів.
- `-`: дефіс між словами однієї сутності (`mini-course`).
- `_`: роздільник блоку й елемента (`mini-course_title`).
- `/`: роздільник значень для брейкпоінтів **desktop / tablet / mobile** (`col--4/2/1`).
- `--`: комбо-класи й унікальні мікси.

## Типи класів
| Тип | Шаблон | Приклади | Де стилі |
|---|---|---|---|
| **Блок** | `block`, `word1-word2` | `about`, `card`, `mini-course` | `@layer components` у `<style is:global>` компонента |
| **Елемент** | `block_element` | `about_head`, `card_media`, `mini-course_title` | `@layer components` у `<style is:global>` компонента |
| **Модифікатор** (комбо) | `name--value` | `type--big`, `rows--equal`, `gap--25/15`, `module--product-card` | поруч із базовим класом |
| **Унікальний мікс** | `--name--value` | `--home--about`, `--section--about`, `--page--about`, `--is--last`, `--padding-btm--43/34` | лише в одному місці |
| **Утиліта** | `property-value` | `flex-v`, `text-align-center`, `mobile-hide` | `@layer utilities` у `src/styles/global.css` (без `!important`) |

- **Модифікатор** існує лише в контексті базового класу й сам по собі властивостей не несе.
- **Унікальний мікс** — гарантія, що з цим базовим класом він більше ніде в проєкті не трапиться. `--` на початку підказує: «не перевикористовувати».
  - `--page--about`: лише для цієї сторінки;
  - `--section--about`: лише для цієї секції;
  - `--home--about`: секція about на головній;
  - `--module--product-card`: усі продуктові картки;
  - `--is--last` / `--is--first`: позиція елемента.

## Значення по брейкпоінтах
- Три значення через `/` = **desktop / tablet / mobile**; одне значення = для всіх.
  - `col--4/2/1`: колонок у гриді 4 / 2 / 1; `col--4`: усюди 4.
  - `width--200/150/100`: ширина по брейкпоінтах; `width--50%`: усюди.
  - `width--50%/auto/auto`: обмеження лише на desktop.
  - `text-size-20/20/18`, `gap--25/15` (два значення = desktop+tablet / mobile).
- **Числа в іменах — px із Figma.** У CSS завжди `calc(N / 16 * 1rem * var(--fluid-scale))` або `var(--size-N)`.

## Префікси брейкпоінтів
| Префікс | Діапазон | Приклад |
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
- `col--4/2/1`: **кількість колонок гриду** (desktop / tablet / mobile).
- `w-col-N`, `tablet-w-col-N`, `mob-w-col-N`: **ширина елемента** в колонках сітки Figma (12 / 6 / 2), через `--column-size` і `--column-gap`.
- Grid чи flex — **за макетом**: не всі макети строго лежать на сітці.

## Утиліти (global.css)
- **Розкладка:** `flex-v`, `flex-h`, `flex-v/h/v`, `flex-h/v/h` (напрямок по брейкпоінтах), `flex--wrap`, `grid-2col`, `grid-3col`, `grid-4col`, `align-start/center/end/stretch`, `justify-start/center/end/space-between/space-around`.
- **Видимість:** `desktop-hide` (> 991), `tablet-hide` (480–991), `mobile-hide` (≤ 479), `desktop-only`, `mobile-only`, `display--none`, `sr-only`.
- **Текст:** `text-size-*`, `text-weight-light/regular/medium/semibold/bold/extra-bold/black`, `text-style-uppercase/lowercase`, `text-align-left/center/right`.
- **Колір тексту** (генерується в `tokens/utilities.css`): клас = імʼя змінної Figma — `text-default-primary`, `text-default-secondary`, `text-always-white-a80`, `text-always-clay`…
- **Інше:** `position--relative`, `overflow--hidden`, `width--100%`, `height--100%`, `margin-top--auto`, `scrollbar--hidden`.
- **Семантичні** (генеруються з токенів): `gap-*`, `padding-*`, `border-radius-*`, `border-width-*`, `icon-*`.

### Перейменування класів із Webflow (`_source/style.css`)
| Було | Стало |
|---|---|
| `position-relative`, `overflow-hidden` | `position--relative`, `overflow--hidden` |
| `width-100`, `height-100`, `width-full-desktop` | `width--100%`, `height--100%` |
| `width-full-mobile` | `mob-width--100%` |
| `margin-top-auto`, `display-none`, `wrap` | `margin-top--auto`, `display--none`, `flex--wrap` |
| `text-weight-300…900` | `text-weight-light…black` |
| `no-scrollbar` | `scrollbar--hidden` |
| `landscape-hide` | видалено (немає брейкпоінта landscape) |
| `header-scrolled` | стан через `[data-scrolled]` |
| `[data-wf--span--variant="button-text"]` | стиль тексту `button_text` |
| `wf-design-mode`, `site-scrollbar`, `.w-*` | видалено |

## Стилі тексту
Класи генеруються з Text Styles Figma (`src/styles/tokens/text.css`): `title-h1…title-h5`, `body-lg`, `body-md`, `body-md-caps`, `body-sm`, `body-sm-caps`, `body-sm-secondary`, `body-2-sm`, `link`, `button_text`, `placeholder`, `caption`. Кожен збирає шрифт, розмір (семантичний токен — сам змінюється на мобільному), weight, line-height, letter-spacing і регістр.
Тег відповідає за SEO, клас — за зовнішній вигляд: `<h2 class="title-h1">`.

## CSS: екранування
`/`, `%` і `--` на початку — допустимі імена в HTML, але в селекторі CSS `/` і `%` екрануються:
```css
.col--4\/2\/1 { … }
.width--50\% { … }
.--home--about { … }
```
Хук `post-edit` свариться на неекрановані `/` і `%` у селекторах.

## Клас елемента — лише коли потрібен
- Клас `block_element` ставимо, **лише якщо в нього є власні стилі** в компоненті. Порожніх класів «на майбутнє» немає: тексту вистачає стилю тексту (`title-h5`), заголовку — класу стилю (`<h2 class="title-h3">`).
- **Колір тексту:** базовий колір задаємо на секції (`.about { color: var(--text-default-primary) }`). Елемент, колір якого відрізняється від решти тексту секції, отримує окремий клас кольору, а не `color` у своїх стилях: `<p class="title-h5 text-default-secondary">`.
- Стани кольору (hover посилань, іконки) лишаються в стилях компонента.

## Обмеження
- **Не більше 3 класів на елементі.** Якщо потрібно більше — унікальний клас.
- CSS задаємо на найвищому можливому рівні (`font-family` на `body`, а не на кожному заголовку).
- Стилі, потрібні лише одній сторінці, — у цій сторінці, не в спільних компонентах.
