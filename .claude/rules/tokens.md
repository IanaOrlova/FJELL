# Дизайн-токены и fluid-система

Источник истины — **переменные Figma**. Имена CSS-переменных повторяют имена из Figma: `/` и пробелы превращаются в `-`, всё в lowercase (`text/default/primary` → `--text-default-primary`, `body sm` → `--body-sm`).
**Если нужного токена нет или имя не совпадает, не придумываем своё:** останавливаемся и сообщаем пользователю, а он решает с дизайнером.

## Fluid-система
Весь макет масштабируется пропорционально ширине экрана.

| Переменная | Значение |
|---|---|
| `--reference` | ширина артборда Figma: **1536** (desktop) / **768** (tablet) / **390** (mobile) |
| `--max` | 1536: шире этого макет не растёт, контейнер центрируется |
| `--min` | 320: уже этого макет не уменьшается |
| `--viewport-width` | ставит `src/scripts/fluid.js`: ширина окна **без скроллбара**, не больше `--max` (без единиц, в px) |
| `--fluid-scale` | `calc(max(var(--viewport-width), var(--min)) / var(--reference))` |

- `fluid.js` подключается в `<head>` базового лейаута через `<script is:inline>`, чтобы масштаб был до первой отрисовки. **Код скрипта не меняем.**
- Fallback без JS: `--viewport-width` по умолчанию считается от `100vw`.
- Брейкпоинты меняют только `--reference` и семантические токены:
  ```css
  @media (max-width: 991px) { :root { --reference: 768; } }
  @media (max-width: 479px) { :root { --reference: 390; } }
  ```
- Режим **Landscape** из Figma не используем: его значения совпадают с Tablet.

**Ядро fluid-системы** — `src/styles/fluid.css` (пишется руками, меняется редко): `--reference` по брейкпоинтам, `--max`, `--min`, формула `--fluid-scale` (с fallback без JS), `.container`. Подключается через `global.css`.

## Слои токенов (`src/styles/tokens/`, генерирует навык `figma-tokens`, руками не правим)
Источник — снимок `design/figma-variables.json` (коллекции Figma). Генератор — `node scripts/build-tokens.mjs`. Подключение — `tokens/index.css` из `global.css`.

| Файл | Коллекция Figma | Примеры |
|---|---|---|
| `primitives.css` | Primitives, font, эффекты | `--natural-900`, `--brand-500`, `--font-primary` (Geist), `--font-secondary` (Roboto Mono), `--img-shadow` |
| `size.css` | Sizes | `--size-24: calc(24 / 16 * 1rem * var(--fluid-scale))`, `--size-full` |
| `frame.css` | Figma adaptive | `--container-width-1col…12col` (по режимам) |
| `semantic.css` | Semantic (Desktop / Tablet / Mobile) | `--gap-tiny…4xl`, `--container-padding-left-right`, `--section-padding-sm/md/lg`, `--border-radius-xs…full`, `--border-width-*`, `--stroke-width-*`, `--font-h1…h5`, `--font-body-lg/md/sm`, `--font-link/button/placeholder/caption`, `--icon-height-tiny/sm/md/lg` |
| `theme.css` | Color (default / light / dark) | `--bg-section`, `--text-default-primary`, `--button-primary-bg-hover`, `--input-border-error`… Тема секции — `data-theme="light"` / `"dark"` |
| `text.css` | Text Styles `desktop/*` | `.title-h1…h5`, `.body-lg`, `.body-md`, `.body-md-caps`, `.body-sm`, `.body-sm-caps`, `.body-sm-secondary`, `.body-2-sm`, `.link`, `.button_text`, `.placeholder`, `.caption` |
| `width.css` | Figma adaptive | `.w-col-1…12`, `.tablet-w-col-1…6`, `.mob-w-col-1…4` |
| `utilities.css` | Semantic | `.gap-*`, `.padding-sm/md/lg` (вертикальные отступы секции), `.border-radius-*`, `.border-width-*`, `.icon-tiny/sm/md/lg` |

Правила имён: lowercase, `/` и пробелы → `-`, псевдоним в скобках отбрасывается (`natural/300 (grey L2)` → `--natural-300`). Исключение: `font/font` → `--font-primary`.
Text Styles `mobile/*` в Figma — неиспользуемый остаток шаблона (Plus Jakarta Sans): мобильные размеры шрифтов приходят из режима Mobile в `Semantic/font/*`.

**Component-токены** (`--card-padding`, `--hero-gap`) объявляются в стилях компонента (`<style is:global>`, на корневом классе блока) и ссылаются на семантику: `--card-padding: var(--gap-lg);`.

## Как выбрать значение при вёрстке
1. Элемент в Figma привязан к семантической переменной (MCP это показывает) → `var(--gap-lg)`, `var(--container-padding-left-right)`.
2. Просто число из Figma (24) → `var(--size-24)`.
3. Числа нет в шкале (37) → `calc(37 / 16 * 1rem * var(--fluid-scale))`. Новый примитив ради одного места не создаём.
4. Цвета — **только семантические** (`--text-default-primary`), примитивы (`--natural-900`) в вёрстке напрямую не используем.

## Какой тип токена создавать (если пользователь согласовал новый)
- **Primitive:** значение без системной роли, просто число; используется локально.
- **Semantic:** выражает роль в системе, повторяется в разных местах, удобно менять централизованно.
- **Component:** правило конкретного компонента, которое должно меняться отдельно от системы.

## Ограничения
- Бордеры: `max(1px, var(--border-width-sm))`, чтобы тонкие линии не пропадали при уменьшении.
- Размеры текста строго по токенам Figma, без минимумов.
- Старт проекта: генерация токенов → **утверждение пользователем** → только после этого вёрстка.
