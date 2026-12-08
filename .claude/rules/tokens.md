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
1. **frame.css:** значения коллекции Frame, которые задаёт дизайнер: `--left-right` (паддинг контейнера), `--column-gap`, `--column-size`.
2. **basic.css:** max-width контейнера, swatch (базовые цвета), базовая типографика: `--font-primary` (Geist), `--font-secondary` (Roboto Mono), weight, line-height, letter-spacing.
3. **size.css:** примитивы `--size-N: calc(N / 16 * 1rem * var(--fluid-scale))`, например `--size-24: calc(1.5rem * var(--fluid-scale))`.
4. **semantic.css:** роли, переопределяются в медиазапросах tablet и mobile: font (`--body-sm/md/lg`, `--h1…h5`, `--link`, `--button`, `--caption`, `--placeholder`), spacing (`tiny…4xl`), icon-height, border-radius, border-width, section-padding.
5. **theme.css:** цвета (`bg`, `stroke`, `text`, `icon`, `button`, `input`) с режимами через `[data-theme="light"]` / `[data-theme="dark"]` на секции; без атрибута — `default`.
6. **width.css:** ширины по колонкам: `w-col-1…12`, `tablet-w-col-1…6`, `mob-w-col-1/2` (12 / 6 / 2 колонки).
7. **utilities.css:** служебный класс на каждый семантический токен по шаблону `свойство-размер`: `gap-tiny…3xl`, `padding-sm/md/lg` (section padding), `border-radius-xs…xl`, `border-width-sm…lg`, `icon-xs…xl`.

**Component-токены** (`--card-padding`, `--hero-gap`) объявляются в scoped-стилях компонента и ссылаются на семантику: `--card-padding: var(--spacing-lg);`.

## Как выбрать значение при вёрстке
1. Элемент в Figma привязан к семантической переменной (MCP это показывает) → `var(--spacing-lg)`, `var(--left-right)`.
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
