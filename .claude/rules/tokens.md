# Дизайн-токени та fluid-система

Джерело істини — **змінні Figma**. Імена CSS-змінних повторюють імена з Figma: `/` і пробіли перетворюються на `-`, усе в lowercase (`text/default/primary` → `--text-default-primary`, `body sm` → `--body-sm`).
**Якщо потрібного токена немає або імʼя не збігається, не вигадуємо своє:** зупиняємося й повідомляємо користувача, а він вирішує з дизайнером.

## Fluid-система
Увесь макет масштабується пропорційно до ширини екрана.

| Змінна | Значення |
|---|---|
| `--reference` | ширина артборда Figma: **1536** (desktop) / **768** (tablet) / **390** (mobile) |
| `--max` | 1536: ширше за це макет не росте, контейнер центрується |
| `--min` | 320: вужче за це макет не зменшується |
| `--viewport-width` | ставить `src/scripts/fluid.js`: ширина вікна **без скролбару**, не більше `--max` (без одиниць, у px) |
| `--fluid-scale` | `calc(max(var(--viewport-width), var(--min)) / var(--reference))` |

- `fluid.js` підключається в `<head>` базового лейаута через `<script is:inline>`, щоб масштаб був до першого рендеру. **Код скрипта не змінюємо.**
- Fallback без JS: `--viewport-width` за замовчуванням рахується від `100vw`.
- Брейкпоінти змінюють лише `--reference` і семантичні токени:
  ```css
  @media (max-width: 991px) { :root { --reference: 768; } }
  @media (max-width: 479px) { :root { --reference: 390; } }
  ```
- Режим **Landscape** із Figma не використовуємо: його значення збігаються з Tablet.

**Ядро fluid-системи** — `src/styles/fluid.css` (пишеться вручну, змінюється рідко): `--reference` по брейкпоінтах, `--max`, `--min`, формула `--fluid-scale` (з fallback без JS) у шарі `tokens`, `.container` у шарі `components`. Підключається через `global.css`.

## Файли токенів (`src/styles/tokens/`, генерує навичка `figma-tokens`, вручну не правимо)
Джерело — знімок `design/figma-variables.json` (колекції Figma). Генератор — `node scripts/build-tokens.mjs`. Підключення — `tokens/index.css` з `global.css`. Генератор сам кладе кожен файл у свій CSS-шар (`rules/css.md` → «Шари»).

| Файл | Колекція Figma | Шар | Приклади |
|---|---|---|---|
| `primitives.css` | Primitives, font, ефекти | `tokens` | `--natural-900`, `--brand-500`, `--font-primary` (Geist), `--font-secondary` (Roboto Mono), `--img-shadow` |
| `size.css` | Sizes | `tokens` | `--size-24: calc(24 / 16 * 1rem * var(--fluid-scale))`, `--size-full` |
| `frame.css` | Figma adaptive | `tokens` | `--container-width-1col…12col` (по режимах) |
| `semantic.css` | Semantic (Desktop / Tablet / Mobile) | `tokens` | `--gap-tiny…4xl`, `--container-padding-left-right`, `--section-padding-sm/md/lg`, `--border-radius-xs…full`, `--border-width-*`, `--stroke-width-*`, `--font-h1…h5`, `--font-body-lg/md/sm`, `--font-link/button/placeholder/caption`, `--icon-height-tiny/sm/md/lg` |
| `theme.css` | Color (default / light / dark) | `tokens` | `--bg-section`, `--text-default-primary`, `--button-primary-bg-hover`, `--input-border-error`… Тема секції — `data-theme="light"` / `"dark"` |
| `text.css` | Text Styles `desktop/*` | `typography` | `.title-h1…h5`, `.body-lg`, `.body-md`, `.body-md-caps`, `.body-sm`, `.body-sm-caps`, `.body-sm-secondary`, `.body-2-sm`, `.link`, `.button_text`, `.placeholder`, `.caption` |
| `width.css` | Figma adaptive | `utilities` | `.w-col-1…12`, `.tablet-w-col-1…6`, `.mob-w-col-1…4` |
| `utilities.css` | Semantic, Color | `utilities` | `.gap-*`, `.padding-sm/md/lg` (вертикальні відступи секції), `.border-radius-*`, `.border-width-*`, `.icon-tiny/sm/md/lg`, кольори тексту `.text-default-primary…` |

Правила імен: lowercase, `/` і пробіли → `-`, псевдонім у дужках відкидається (`natural/300 (grey L2)` → `--natural-300`). Виняток: `font/font` → `--font-primary`.
Text Styles `mobile/*` у Figma — невикористаний залишок шаблону (Plus Jakarta Sans): мобільні розміри шрифтів приходять із режиму Mobile в `Semantic/font/*`.

**Component-токени** (`--card-padding`, `--hero-gap`) оголошуються в стилях компонента (`@layer components` у `<style is:global>`, на кореневому класі блоку) й посилаються на семантику: `--card-padding: var(--gap-lg);`.

## Як вибрати значення під час верстки
1. Елемент у Figma привʼязаний до семантичної змінної (MCP це показує) → `var(--gap-lg)`, `var(--container-padding-left-right)`.
2. Просто число з Figma (24) → `var(--size-24)`.
3. Числа немає в шкалі (37) → `calc(37 / 16 * 1rem * var(--fluid-scale))`. Новий примітив заради одного місця не створюємо.
4. Кольори — **лише семантичні** (`--text-default-primary`), примітиви (`--natural-900`) у верстці напряму не використовуємо.

## Який тип токена створювати (якщо користувач погодив новий)
- **Primitive:** значення без системної ролі, просто число; використовується локально.
- **Semantic:** виражає роль у системі, повторюється в різних місцях, зручно змінювати централізовано.
- **Component:** правило конкретного компонента, яке має змінюватися окремо від системи.

## Обмеження
- Бордери: `max(1px, var(--border-width-sm))`, щоб тонкі лінії не зникали при зменшенні.
- Розміри тексту строго за токенами Figma, без мінімумів.
- Старт проєкту: генерація токенів → **затвердження користувачем** → лише після цього верстка.
