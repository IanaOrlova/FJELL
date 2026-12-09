// Генератор CSS-токенів зі знімка змінних Figma.
// Вхід:  design/figma-variables.json (навичка figma-tokens)
// Вихід: src/styles/tokens/*.css — руками не редагуються (захищено хуком protect-files).
// Запуск: node scripts/build-tokens.mjs
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const src = JSON.parse(readFileSync(path.join(root, 'design/figma-variables.json'), 'utf8'));
const outDir = path.join(root, 'src/styles/tokens');
mkdirSync(outDir, { recursive: true });

const warnings = [];
const HEADER = (title) =>
  `/* ${title}\n   ЗГЕНЕРОВАНО з design/figma-variables.json (node scripts/build-tokens.mjs). Не редагувати вручну. */\n\n`;

const BP = { tablet: '@media (max-width: 991px)', mobile: '@media (max-width: 479px)' };

// --- Імена -----------------------------------------------------------------
/** Імʼя Figma → імʼя CSS: lowercase, «(псевдонім)» прибираємо, «/» і пробіли → «-». */
const cssName = (s) =>
  s
    .toLowerCase()
    .replace(/\s*\([^)]*\)/g, '')
    .trim()
    .replace(/[/\s]+/g, '-')
    .replace(/[^a-z0-9-]/g, '');

const fluid = (px) => `calc(${+px.toFixed(3)} / 16 * 1rem * var(--fluid-scale))`;
const col = (name) => src.collections.find((c) => c.name === name);
const used = new Map(); // контроль дублікатів імен
const declare = (name, origin) => {
  if (used.has(name) && used.get(name) !== origin)
    warnings.push(`Дублікат імені --${name}: «${used.get(name)}» і «${origin}»`);
  used.set(name, origin);
  return `--${name}`;
};

/** Значення змінної → CSS. alias → var(--…); числа → fluid; кольори → як є. */
function valueToCss(v, { border = false } = {}) {
  if (v && typeof v === 'object' && v.alias) {
    const [collection, ...rest] = v.alias.split('/');
    const name = cssName(rest.join('/'));
    const ref = `var(--${name})`;
    if (!['Sizes', 'Primitives'].includes(collection))
      warnings.push(`Неочікуваний аліас на колекцію ${collection}: ${v.alias}`);
    return border ? `max(1px, ${ref})` : ref;
  }
  if (typeof v === 'number') return border ? `max(1px, ${fluid(v)})` : fluid(v);
  return String(v);
}

/** Блоки :root / tablet / mobile для колекції з режимами Desktop/Tablet/Mobile. */
function adaptive(collection, mapName, opts = () => ({})) {
  const [d, t, m] = [0, 1, 2];
  const rows = collection.vars.map(([name, , values]) => ({ name, css: mapName(name), values, o: opts(name) }));
  const line = (r, i) => `  ${declare(r.css, collection.name + '/' + r.name)}: ${valueToCss(r.values[i], r.o)};`;
  const same = (a, b) => JSON.stringify(a) === JSON.stringify(b);
  let out = `:root {\n${rows.map((r) => line(r, d)).join('\n')}\n}\n`;
  const tab = rows.filter((r) => !same(r.values[t], r.values[d]));
  if (tab.length) out += `\n${BP.tablet} {\n  :root {\n${tab.map((r) => '  ' + line(r, t)).join('\n')}\n  }\n}\n`;
  const mob = rows.filter((r) => !same(r.values[m], r.values[t]));
  if (mob.length) out += `\n${BP.mobile} {\n  :root {\n${mob.map((r) => '  ' + line(r, m)).join('\n')}\n  }\n}\n`;
  return out;
}

const files = {};

// --- 1. Primitives: кольори, шрифти, ефекти ---------------------------------
{
  const prim = col('Primitives');
  const colors = prim.vars.map(([n, , [v]]) => `  ${declare(cssName(n), 'Primitives/' + n)}: ${v};`);
  const fonts = col('font').vars.map(([n, , [v]]) => {
    const name = n === 'font' ? 'font-primary' : 'font-' + cssName(n);
    const fallback = /mono/i.test(v) ? 'ui-monospace, monospace' : 'system-ui, sans-serif';
    return `  ${declare(name, 'font/' + n)}: '${v}', ${fallback};`;
  });
  const effects = (src.effects || []).map((e) => {
    if (e.type !== 'DROP_SHADOW') warnings.push(`Ефект ${e.name}: тип ${e.type} не підтримано`);
    const px = (n) => (n === 0 ? '0' : fluid(n));
    return `  ${declare(cssName(e.name), 'effect/' + e.name)}: ${px(e.x)} ${px(e.y)} ${px(e.radius)} ${px(e.spread)} ${e.color};`;
  });
  files['primitives.css'] =
    HEADER('Primitives: базові кольори (у верстці напряму не використовуємо — лише через theme.css), шрифти, ефекти') +
    `:root {\n  /* Кольори */\n${colors.join('\n')}\n\n  /* Шрифти */\n${fonts.join('\n')}\n\n  /* Ефекти */\n${effects.join('\n')}\n}\n`;
}

// --- 2. Sizes: примітиви розмірів -------------------------------------------
{
  const sizes = col('Sizes').vars.map(([n, , [v]]) => `  ${declare(cssName(n), 'Sizes/' + n)}: ${fluid(v)};`);
  files['size.css'] =
    HEADER('Sizes: примітиви розмірів, px з Figma → rem × fluid-scale') + `:root {\n${sizes.join('\n')}\n}\n`;
}

// --- 3. Figma adaptive (Frame): ширини контейнера по колонках ---------------
{
  const c = col('Figma adaptive');
  const ref = c.vars.find(([n]) => n === 'section size/Width');
  if (ref && JSON.stringify(ref[2]) !== JSON.stringify([1536, 768, 390])) {
    warnings.push(
      `section size/Width = ${ref[2].join('/')}, а в src/styles/fluid.css --reference 1536/768/390 — онови fluid.css`,
    );
  }
  const widths = { ...c, vars: c.vars.filter(([n]) => n.startsWith('container width/')) };
  files['frame.css'] =
    HEADER(
      'Figma adaptive: ширини контейнера по колонках (12 / 6 / 2). --reference, --max, --min — у src/styles/fluid.css',
    ) + adaptive(widths, cssName);
}

// --- 4. Semantic: ролі з режимами Desktop / Tablet / Mobile -----------------
{
  const c = col('Semantic');
  files['semantic.css'] =
    HEADER('Semantic: відступи, радіуси, бордери, розміри шрифтів та іконок (змінюються по брейкпоінтах)') +
    adaptive(c, cssName, (n) => ({ border: /^(border|stroke) width\//.test(n) }));
}

// --- 5. Color: теми default / light / dark ----------------------------------
{
  const c = col('Color');
  const block = (i) =>
    c.vars.map(([n, , vals]) => `  ${declare(cssName(n), 'Color/' + n)}: ${valueToCss(vals[i])};`).join('\n');
  let css = HEADER(
    'Color (theme): семантичні кольори. Тема секції — атрибут data-theme="light" | "dark"; без атрибута — default',
  );
  css += `:root,\n[data-theme='default'] {\n${block(0)}\n}\n`;
  c.modes.slice(1).forEach((mode, k) => {
    css += `\n[data-theme='${cssName(mode)}'] {\n${block(k + 1)}\n}\n`;
  });
  files['theme.css'] = css;
}

// --- 6. Стилі тексту ---------------------------------------------------------
{
  const WEIGHT = {
    thin: 100,
    extralight: 200,
    light: 300,
    regular: 400,
    medium: 500,
    semibold: 600,
    bold: 700,
    extrabold: 800,
    black: 900,
  };
  const CLASS = (name) => {
    const base = cssName(name.replace(/^desktop\//, ''));
    if (/^h[1-6]$/.test(base)) return 'title-' + base;
    if (base === 'button') return 'button_text';
    return base;
  };
  const rules = (src.textStyles || []).map((s) => {
    const fam = s.bound?.fontFamily === 'font/secondary' ? 'var(--font-secondary)' : 'var(--font-primary)';
    const sizeVar = s.bound?.fontSize
      ? `var(--${cssName(s.bound.fontSize.replace(/^Semantic\//, ''))})`
      : fluid(s.size);
    if (!s.bound?.fontSize) warnings.push(`Стиль ${s.name}: розмір не привʼязаний до змінної`);
    const w = WEIGHT[s.style.toLowerCase().replace(/[\s-]/g, '')];
    if (!w) warnings.push(`Стиль ${s.name}: невідоме накреслення «${s.style}»`);
    const decl = [
      `font-family: ${fam};`,
      `font-size: ${sizeVar};`,
      `font-weight: ${w ?? 400};`,
      `line-height: ${+(s.lineHeight / 100).toFixed(3)};`,
      `letter-spacing: ${s.letterSpacing ? +(s.letterSpacing / 100).toFixed(3) + 'em' : 'normal'};`,
    ];
    if (s.textCase === 'UPPER') decl.push('text-transform: uppercase;');
    const cls = CLASS(s.name);
    if (cls === 'button_text') {
      // Текст кнопки: обрізаємо вертикальні відступи шрифту, щоб текст був рівно по центру
      decl.push('text-box-trim: trim-both;', 'text-box-edge: cap alphabetic;');
    }
    return `/* Figma: ${s.name} */\n.${cls} {\n${decl.map((d) => '  ' + d).join('\n')}\n}`;
  });
  files['text.css'] =
    HEADER('Стилі тексту (Text Styles з Figma). Тег — для SEO, клас — для вигляду') + rules.join('\n\n') + '\n';
}

// --- 7. Ширини по колонках ---------------------------------------------------
{
  const n = (k) => `var(--container-width-${k}col)`;
  const range = (a, b) => Array.from({ length: b - a + 1 }, (_, i) => a + i);
  let css = HEADER(
    'Ширина елемента в колонках сітки Figma: w-col-N (усюди), tablet-w-col-N (480–991), mob-w-col-N (≤479)',
  );
  css +=
    range(1, 12)
      .map((k) => `.w-col-${k} {\n  width: ${n(k)};\n}`)
      .join('\n') + '\n';
  css += `\n@media (min-width: 480px) and (max-width: 991px) {\n${range(1, 6)
    .map((k) => `  .tablet-w-col-${k} {\n    width: ${n(k)};\n  }`)
    .join('\n')}\n}\n`;
  css += `\n${BP.mobile} {\n${range(1, 4)
    .map((k) => `  .mob-w-col-${k} {\n    width: ${n(k)};\n  }`)
    .join('\n')}\n}\n`;
  files['width.css'] = css;
}

// --- 8. Службові класи семантичних токенів ---------------------------------
{
  const sem = col('Semantic').vars.map(([n]) => n);
  const pick = (prefix) => sem.filter((n) => n.startsWith(prefix)).map((n) => [n.slice(prefix.length), cssName(n)]);
  const group = (title, prefix, cls, props) =>
    `/* ${title} */\n` +
    pick(prefix)
      .map(([k, v]) => `.${cls}-${cssName(k)} {\n${props.map((p) => `  ${p}: var(--${v});`).join('\n')}\n}`)
      .join('\n');
  files['utilities.css'] =
    HEADER('Службові класи семантичних токенів: властивість-розмір') +
    [
      group('Відступ між елементами', 'gap/', 'gap', ['gap']),
      group('Вертикальні відступи секції', 'section padding/', 'padding', ['padding-block']),
      group('Радіуси', 'border radius/', 'border-radius', ['border-radius']),
      group('Товщина бордера', 'border width/', 'border-width', ['border-width']),
      group('Розмір іконки', 'icon height/', 'icon', ['width', 'height']),
      // Колір тексту: клас = імʼя змінної Figma (text/default/secondary → .text-default-secondary).
      // Базовий колір секції задаємо на секції, а цим класом — лише елемент, що відрізняється.
      '/* Колір тексту */\n' +
        col('Color')
          .vars.map(([n]) => cssName(n))
          .filter((v) => v.startsWith('text-'))
          .map((v) => `.${v} {\n  color: var(--${v});\n}`)
          .join('\n'),
    ].join('\n\n') +
    '\n';
}

// --- index.css ---------------------------------------------------------------
const order = [
  'primitives.css',
  'size.css',
  'frame.css',
  'semantic.css',
  'theme.css',
  'text.css',
  'width.css',
  'utilities.css',
];
files['index.css'] =
  HEADER('Усі токени — підключається з src/styles/global.css') +
  order.map((f) => `@import './${f}';`).join('\n') +
  '\n';

// --- Каскадні шари (порядок оголошено в src/styles/global.css) ---------------
// Змінні — tokens, стилі тексту — typography, службові класи — utilities.
// Шар utilities вищий за components, тому утиліти перебивають стилі блоків без !important.
const LAYER = {
  'primitives.css': 'tokens',
  'size.css': 'tokens',
  'frame.css': 'tokens',
  'semantic.css': 'tokens',
  'theme.css': 'tokens',
  'text.css': 'typography',
  'width.css': 'utilities',
  'utilities.css': 'utilities',
};
const inLayer = (layer, css) => {
  const end = css.indexOf('*/\n\n') + 4; // після HEADER
  const body = css
    .slice(end)
    .trimEnd()
    .split('\n')
    .map((l) => (l ? '  ' + l : l))
    .join('\n');
  return `${css.slice(0, end)}@layer ${layer} {\n${body}\n}\n`;
};

for (const [name, css] of Object.entries(files))
  writeFileSync(path.join(outDir, name), LAYER[name] ? inLayer(LAYER[name], css) : css);

// --- Звіт ---------------------------------------------------------------------
const count = (name) => col(name)?.vars.length ?? 0;
console.log('Токени згенеровано → src/styles/tokens/');
for (const c of src.collections)
  console.log(`  ${c.name.padEnd(22)} ${String(c.vars.length).padStart(3)} змінних, режими: ${c.modes.join(' / ')}`);
console.log(`  Стилі тексту           ${String(src.textStyles?.length ?? 0).padStart(3)}`);
console.log(`  Ефекти                 ${String(src.effects?.length ?? 0).padStart(3)}`);
void count;
if (warnings.length) {
  console.log('\nПопередження:');
  for (const w of warnings) console.log('  - ' + w);
}
