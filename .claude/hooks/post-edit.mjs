// PostToolUse (Write | Edit | MultiEdit): форматирует файл через Prettier
// и проверяет его на нарушения правил проекта. Замечания возвращаются Claude (exit 2).
import { existsSync, readFileSync } from 'node:fs';
import { execFileSync } from 'node:child_process';
import path from 'node:path';
import { readInput, projectRoot, relPath, fail } from './lib.mjs';

const input = readInput();
const root = projectRoot(input);
const rel = relPath(root, input.tool_input?.file_path);
if (!rel) process.exit(0);

const abs = path.join(root, rel);
const ext = path.extname(rel).toLowerCase();
const SKIP = /^(node_modules|dist|\.astro|\.netlify|\.cache|_source|\.claude|design|src\/styles\/tokens)\//;
if (SKIP.test(rel) || !existsSync(abs)) process.exit(0);

const issues = [];

// --- 1. Форматирование (если Prettier уже установлен в проекте) ---
const FORMAT_EXT = ['.astro', '.css', '.js', '.mjs', '.ts', '.tsx', '.json'];
const prettierBin = path.join(root, 'node_modules/prettier/bin/prettier.cjs');
if (FORMAT_EXT.includes(ext) && existsSync(prettierBin)) {
  try {
    execFileSync(process.execPath, [prettierBin, '--write', '--log-level', 'warn', abs], { cwd: root, stdio: 'pipe' });
  } catch (e) {
    // Синтаксическая ошибка — сообщаем, но проверки ниже всё равно выполняем.
    const msg = String(e.stderr || e.message).split('\n').slice(0, 8).join('\n');
    issues.push(`Prettier не смог отформатировать файл (вероятно, синтаксическая ошибка):\n${msg}`);
  }
}

// --- 2. Проверки ---
const CHECK_EXT = ['.astro', '.css', '.js', '.mjs', '.ts'];
// Скрипты сборки и утилиты (scripts/) — это Node, а не код сайта: проверяем только src/.
if (!CHECK_EXT.includes(ext) || !rel.startsWith('src/')) {
  if (issues.length) report(issues);
  process.exit(0);
}

const source = readFileSync(abs, 'utf8');

/** Блоки нужного типа с номером строки их начала. */
const blocks = { css: [], js: [] };
if (ext === '.css') blocks.css.push({ text: source, line: 1 });
if (['.js', '.mjs', '.ts'].includes(ext)) {
  if (rel !== 'src/scripts/fluid.js') blocks.js.push({ text: source, line: 1 });
}
if (ext === '.astro') {
  for (const m of source.matchAll(/<style\b[^>]*>([\s\S]*?)<\/style>/g)) {
    blocks.css.push({ text: m[1], line: lineAt(source, m.index + m[0].indexOf('>') + 1) });
  }
  for (const m of source.matchAll(/<script\b([^>]*)>([\s\S]*?)<\/script>/g)) {
    if (/type=["']application\/ld\+json/.test(m[1])) continue;
    blocks.js.push({ text: m[2], line: lineAt(source, m.index + m[0].indexOf('>') + 1) });
  }
  // inline style="" тоже проверяем на px / vh
  for (const m of source.matchAll(/\sstyle=(["'])([^"']*)\1/g)) {
    blocks.css.push({ text: m[2], line: lineAt(source, m.index), inline: true });
  }
  checkTemplate(source);
}

for (const b of blocks.css) checkCss(b);
for (const b of blocks.js) checkJs(b);

if (issues.length) report(issues);
process.exit(0);

// ---------------------------------------------------------------------------

function checkCss({ text, line, inline }) {
  const clean = stripCssComments(text);
  const lines = clean.split('\n');
  lines.forEach((l, i) => {
    const ln = line + i;
    if (/@media|@container/.test(l)) return; // брейкпоинты в px — можно
    for (const m of l.matchAll(/(?<![\w.#-])(\d*\.?\d+)px\b/g)) {
      if (parseFloat(m[1]) >= 4) {
        issues.push(`${rel}:${ln} — ${m[0]}: px только для размеров < 4px. Токен / var(--size-N) / calc(N / 16 * 1rem * var(--fluid-scale)) (rules/tokens.md)`);
      }
    }
    for (const m of l.matchAll(/(?<![\w.-])(\d*\.?\d+)vh\b/g)) {
      issues.push(`${rel}:${ln} — ${m[0]}: вместо vh используй svh / dvh (rules/css.md)`);
    }
  });
  if (inline) return;
  // Селекторы: неэкранированные / и % в именах классов
  for (const m of clean.matchAll(/([^{}]+)\{/g)) {
    const selector = m[1].trim();
    if (!selector || selector.startsWith('@')) continue;
    for (const c of selector.matchAll(/\.((?:\\.|[\w-])+)/g)) {
      const next = selector[c.index + c[0].length];
      if (next === '/' || next === '%') {
        issues.push(
          `${rel}:${line + lineAt(clean, m.index + m[1].search(/\S/)) - 1} — селектор «${selector.slice(0, 60)}»: экранируй ${next} в имени класса (\\${next}), см. rules/naming.md`,
        );
        break;
      }
    }
  }
}

function checkJs({ text, line }) {
  const lines = text.split('\n');
  lines.forEach((l, i) => {
    const ln = line + i;
    if (/^\s*\/\//.test(l)) return;
    for (const m of l.matchAll(/\b(querySelector(?:All)?|closest|matches)\(\s*(['"`])([^'"`]*)\2/g)) {
      if (/(^|[\s>+~,(])\.[a-zA-Z_-]/.test(m[3])) {
        issues.push(`${rel}:${ln} — ${m[1]}('${m[3]}'): элементы ищем по id или data-*, не по классам (rules/scripts.md)`);
      }
    }
    if (/getElementsByClassName\s*\(/.test(l)) {
      issues.push(`${rel}:${ln} — getElementsByClassName: ищем по id или data-*, не по классам (rules/scripts.md)`);
    }
    if (/\bconsole\.log\s*\(/.test(l)) {
      issues.push(`${rel}:${ln} — console.log: в продакшене консоль чистая (rules/scripts.md)`);
    }
  });
}

function checkTemplate(src) {
  // Убираем frontmatter, style и script, чтобы проверять только разметку.
  let markup = src.replace(/^---[\s\S]*?\n---/, (s) => s.replace(/[^\n]/g, ' '));
  markup = markup.replace(/<(style|script)\b[\s\S]*?<\/\1>/g, (s) => s.replace(/[^\n]/g, ' '));

  // Считаем только обычные (бандлящиеся) скрипты: is:inline (fluid.js, год в футере) и JSON-LD — отдельная категория.
  const scripts = (src.match(/<script\b(?![^>]*(application\/ld\+json|is:inline))/g) || []).length;
  if (scripts > 1) issues.push(`${rel} — ${scripts} тега <script>: в файле компонента не больше одного (rules/scripts.md)`);

  const SVG_TAGS = new Set(['svg', 'path', 'g', 'circle', 'rect', 'line', 'polyline', 'polygon', 'ellipse', 'use', 'defs', 'symbol', 'stop', 'lineargradient', 'radialgradient', 'clippath', 'mask', 'pattern', 'filter', 'text', 'tspan', 'title', 'desc', 'marker', 'image', 'foreignobject']);
  const ALLOWED_HYPHEN = /^(data-|aria-|accept-charset$|http-equiv$)/;

  for (const m of markup.matchAll(/<([a-z][a-z0-9]*)\b((?:[^>{]|\{[^}]*\})*)>/g)) {
    const [whole, tag, attrs] = m;
    const ln = lineAt(markup, m.index);
    const t = tag.toLowerCase();

    if (t === 'img' && !/\salt(=|\s|\/?>|$)/.test(attrs) && !/\{\s*\.\.\./.test(attrs)) {
      issues.push(`${rel}:${ln} — <img> без alt (rules/seo.md)`);
    }

    const cls = attrs.match(/\sclass=(["'])([^"'{}]*)\1/);
    if (cls) {
      const count = cls[2].trim().split(/\s+/).filter(Boolean).length;
      if (count > 3) issues.push(`${rel}:${ln} — ${count} классов на <${t}>: не больше 3, иначе уникальный класс (rules/naming.md)`);
    }

    if (SVG_TAGS.has(t) || t.startsWith('fe')) continue;
    // Значения атрибутов и выражения {…} не проверяем — только имена атрибутов.
    const plainAttrs = attrs.replace(/\{[^}]*\}/g, '""').replace(/(["'])[^"']*\1/g, '""');
    for (const a of plainAttrs.matchAll(/\s([a-zA-Z_][\w.:-]*)(?==|\s|\/?$)/g)) {
      const name = a[1];
      if (!name.includes('-') || name.includes(':')) continue;
      if (!ALLOWED_HYPHEN.test(name)) {
        issues.push(`${rel}:${ln} — атрибут «${name}» на <${t}>: кастомные атрибуты начинаются с data- (rules/scripts.md)`);
      }
    }
    void whole;
  }
}

function stripCssComments(css) {
  return css.replace(/\/\*[\s\S]*?\*\//g, (s) => s.replace(/[^\n]/g, ' '));
}

function lineAt(text, index) {
  return text.slice(0, index).split('\n').length;
}

function report(list) {
  const uniq = [...new Set(list)];
  const shown = uniq.slice(0, 30);
  const more = uniq.length > shown.length ? `\n…и ещё ${uniq.length - shown.length}` : '';
  fail(`post-edit: замечания по правилам проекта — исправь:\n- ${shown.join('\n- ')}${more}`);
}
