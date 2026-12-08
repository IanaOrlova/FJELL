---
name: figma-tokens
description: Сгенерировать или обновить CSS-токены (src/styles/tokens/) из переменных Figma. Использовать на старте проекта и когда дизайнер поменял переменные (цвета, размеры, шрифты, отступы).
---

# Переменные Figma → `src/styles/tokens/`

Файлы токенов **руками не правим**: хук `protect-files` запрещает прямую запись. Они генерируются скриптом `scripts/build-tokens.mjs` из JSON-снимка переменных.

## Шаги
1. **Получить переменные.**
   - **Основной путь (проверен):** Figma MCP `use_figma` с **read-only** скриптом в **файле дизайнера** (где переменные локальные, а не из библиотеки): `figma.variables.getLocalVariableCollectionsAsync()` + `getLocalVariablesAsync()` → все коллекции со всеми режимами, алиасы → имена; отдельным вызовом `getLocalTextStylesAsync()` и `getLocalEffectStylesAsync()`. Перед вызовом — загрузить skill `figma-use` (ресурс `skill://figma/figma-use/SKILL.md`). В копиях файла переменных нет (они подтянуты из библиотеки) — читать из оригинала.
   - `get_variable_defs` **не подходит** для генерации: отдаёт только базовый режим и только переменные одного фрейма.
   - Запасной путь: пользователь экспортирует переменные плагином в JSON и кладёт файл в `design/`.
   - Лимит MCP на бесплатном плане — 20 запросов в месяц: 2 запроса на весь экспорт.
2. **Сохранить снимок** в `design/figma-variables.json` (коллекции → режимы → переменные, со ссылками-алиасами между ними). Этот файл можно писать.
3. **Сгенерировать CSS:** `node scripts/build-tokens.mjs` → `src/styles/tokens/`:
   - `frame.css`, `basic.css`, `size.css`, `semantic.css`, `theme.css`, `width.css`, `utilities.css`.
   - Режимы: Base → `:root`; Tablet → `@media (max-width: 991px)`; Mobile → `@media (max-width: 479px)`; **Landscape игнорируем**; Theme light / dark → `[data-theme="…"]`.
   - Алиасы → `var(--…)`; формулы Figma (`calc(1.5rem * fluid-scale)`) → `calc(1.5rem * var(--fluid-scale))`.
   - Имена: lowercase, `/` и пробелы → `-`.
   - Служебные классы семантики (`gap-md`, `border-radius-sm`, `padding-lg`, `icon-md`…) → `utilities.css`.
   - Бордеры → `max(1px, …)`.
4. **Отчёт пользователю:**
   - сколько токенов по коллекциям;
   - что изменилось относительно прошлой версии (`git diff --stat src/styles/tokens`);
   - **подозрительное**: нарушенный порядок шкал (например, `icon tiny` больше `xs`), дубли, пустые значения, имена, которые не ложатся в CSS.
5. **Ждать утверждения.** На старте проекта вёрстка начинается только после него.

## Если `scripts/build-tokens.mjs` ещё нет
Создать его (Node, без зависимостей) по правилам выше и `rules/tokens.md`, сначала посмотрев реальный формат ответа `get_variable_defs` / JSON плагина. Скрипт должен быть идемпотентным: тот же вход → тот же выход.
