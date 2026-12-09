---
name: figma-tokens
description: Згенерувати або оновити CSS-токени (src/styles/tokens/) зі змінних Figma. Використовувати на старті проєкту й коли дизайнер змінив змінні (кольори, розміри, шрифти, відступи).
---

# Змінні Figma → `src/styles/tokens/`

Файли токенів **вручну не правимо**: хук `protect-files` забороняє прямий запис. Їх генерує скрипт `scripts/build-tokens.mjs` із JSON-знімка змінних.

## Кроки
1. **Отримати змінні.**
   - **Основний шлях (перевірений):** Figma MCP `use_figma` з **read-only** скриптом у **файлі дизайнера** (де змінні локальні, а не з бібліотеки): `figma.variables.getLocalVariableCollectionsAsync()` + `getLocalVariablesAsync()` → усі колекції з усіма режимами, аліаси → імена; окремим викликом `getLocalTextStylesAsync()` і `getLocalEffectStylesAsync()`. Перед викликом — завантажити skill `figma-use` (ресурс `skill://figma/figma-use/SKILL.md`). У копіях файлу змінних немає (вони підтягнуті з бібліотеки) — читати з оригіналу.
   - `get_variable_defs` **не підходить** для генерації: віддає лише базовий режим і лише змінні одного фрейму.
   - Запасний шлях: користувач експортує змінні плагіном у JSON і кладе файл у `design/`.
   - Ліміт MCP на безкоштовному плані — 20 запитів на місяць: 2 запити на весь експорт.
2. **Зберегти знімок** у `design/figma-variables.json` (колекції → режими → змінні, з посиланнями-аліасами між ними). Цей файл можна писати.
3. **Згенерувати CSS:** `node scripts/build-tokens.mjs` → `src/styles/tokens/`:
   - `primitives.css`, `size.css`, `frame.css`, `semantic.css`, `theme.css`, `text.css`, `width.css`, `utilities.css`, `index.css`.
   - Режими: Desktop → `:root`; Tablet → `@media (max-width: 991px)`; Mobile → `@media (max-width: 479px)`; **Landscape ігноруємо**; Theme light / dark → `[data-theme="…"]`.
   - Аліаси → `var(--…)`; числа → `calc(N / 16 * 1rem * var(--fluid-scale))`.
   - Імена: lowercase, `/` і пробіли → `-`.
   - Службові класи семантики (`gap-md`, `border-radius-sm`, `padding-lg`, `icon-md`…) і кольори тексту (`text-default-secondary`…) → `utilities.css`.
   - Бордери → `max(1px, …)`.
   - **CSS-шари** генератор ставить сам: змінні → `@layer tokens`, `text.css` → `@layer typography`, `width.css` і `utilities.css` → `@layer utilities`, без `!important` (`rules/css.md` → «Шари»).
4. **Звіт користувачу:**
   - скільки токенів за колекціями;
   - що змінилося відносно минулої версії (`git diff --stat src/styles/tokens`);
   - **підозріле**: порушений порядок шкал (наприклад, `icon tiny` більший за `xs`), дублі, порожні значення, імена, які не лягають у CSS.
5. **Чекати затвердження.** На старті проєкту верстка починається лише після нього.

## Якщо `scripts/build-tokens.mjs` ще немає
Створити його (Node, без залежностей) за правилами вище й `rules/tokens.md`, спершу подивившись реальний формат знімка. Скрипт має бути ідемпотентним: той самий вхід → той самий вихід.
