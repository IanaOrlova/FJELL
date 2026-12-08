// PreToolUse (Write | Edit | MultiEdit): защищает файлы, которые нельзя править руками,
// и не даёт записать секреты (токены, ключи) в код.
import { existsSync, readFileSync } from 'node:fs';
import path from 'node:path';
import { readInput, projectRoot, relPath, incomingText, fail } from './lib.mjs';

const input = readInput();
const root = projectRoot(input);
const toolInput = input.tool_input || {};
const rel = relPath(root, toolInput.file_path);
const text = incomingText(toolInput);

// --- 1. Секреты в содержимом (проверяем для любого файла) ---
const SECRET_PATTERNS = [
  [/figd_[A-Za-z0-9_-]{20,}/, 'токен Figma (figd_…)'],
  [/\bsk[A-Za-z0-9]{60,}\b/, 'токен Sanity (sk…)'],
  [/-----BEGIN [A-Z ]*PRIVATE KEY-----/, 'приватный ключ'],
  [/\bghp_[A-Za-z0-9]{30,}\b|\bgithub_pat_[A-Za-z0-9_]{30,}/, 'токен GitHub'],
  [/\bnfp_[A-Za-z0-9]{30,}\b/, 'токен Netlify'],
  [/\bAKIA[0-9A-Z]{16}\b/, 'ключ AWS'],
];
for (const [re, label] of SECRET_PATTERNS) {
  if (re.test(text)) {
    fail(
      `protect-files: в записываемом тексте похоже есть ${label}. ` +
        'Секреты храним только в .env (его правит пользователь), в коде читаем через import.meta.env / process.env.',
    );
  }
}

if (!rel) process.exit(0);

// --- 2. .env — только пользователь ---
const base = path.posix.basename(rel);
if (/^\.env(\..+)?$/.test(base) && base !== '.env.example') {
  fail(`protect-files: ${rel} содержит секреты — его заполняет пользователь. Добавь пример переменной в .env.example и попроси пользователя.`);
}

// --- 3. Оригиналы из Webflow ---
if (rel.startsWith('_source/')) {
  fail(`protect-files: ${rel} — эталонный оригинал из Webflow, его не меняем.`);
}

// --- 4. Токены генерируются скриптом ---
if (rel.startsWith('src/styles/tokens/')) {
  fail(
    `protect-files: ${rel} генерируется навыком figma-tokens (node scripts/build-tokens.mjs из design/figma-variables.json). ` +
      'Руками не правим: обнови переменные в Figma / снимок JSON и перегенерируй.',
  );
}

// --- 5. fluid.js: создать можно только точной копией оригинала, менять нельзя ---
if (rel === 'src/scripts/fluid.js') {
  const target = path.join(root, rel);
  if (existsSync(target)) {
    fail('protect-files: src/scripts/fluid.js (скрипт --viewport-width) менять нельзя — это решение пользователя.');
  }
  const original = readOriginalFluid(root);
  const squash = (s) => s.replace(/\s+/g, '');
  if (!original || !squash(text).includes(squash(original))) {
    fail(
      'protect-files: src/scripts/fluid.js можно создать только как точную копию скрипта из _source/base.js (строки 2–36), без изменений кода. Комментарий сверху добавить можно.',
    );
  }
}

process.exit(0);

/** Оригинальный fluid-скрипт: первое IIFE в _source/base.js. */
function readOriginalFluid(rootDir) {
  try {
    const src = readFileSync(path.join(rootDir, '_source/base.js'), 'utf8');
    const start = src.indexOf('(function () {');
    const end = src.indexOf('})();', start);
    return start >= 0 && end > start ? src.slice(start, end + 5) : null;
  } catch {
    return null;
  }
}
