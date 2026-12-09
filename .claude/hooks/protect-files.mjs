// PreToolUse (Write | Edit | MultiEdit): захищає файли, які не можна правити вручну,
// і не дає записати секрети (токени, ключі) в код.
import { existsSync, readFileSync } from 'node:fs';
import path from 'node:path';
import { readInput, projectRoot, relPath, incomingText, fail } from './lib.mjs';

const input = readInput();
const root = projectRoot(input);
const toolInput = input.tool_input || {};
const rel = relPath(root, toolInput.file_path);
const text = incomingText(toolInput);

// --- 1. Секрети у вмісті (перевіряємо для будь-якого файлу) ---
const SECRET_PATTERNS = [
  [/figd_[A-Za-z0-9_-]{20,}/, 'токен Figma (figd_…)'],
  [/\bsk[A-Za-z0-9]{60,}\b/, 'токен Sanity (sk…)'],
  [/-----BEGIN [A-Z ]*PRIVATE KEY-----/, 'приватний ключ'],
  [/\bghp_[A-Za-z0-9]{30,}\b|\bgithub_pat_[A-Za-z0-9_]{30,}/, 'токен GitHub'],
  [/\bnfp_[A-Za-z0-9]{30,}\b/, 'токен Netlify'],
  [/\bAKIA[0-9A-Z]{16}\b/, 'ключ AWS'],
];
for (const [re, label] of SECRET_PATTERNS) {
  if (re.test(text)) {
    fail(
      `protect-files: у тексті, що записується, схоже, є ${label}. ` +
        'Секрети зберігаємо лише в .env (його править користувач), у коді читаємо через import.meta.env / process.env.',
    );
  }
}

if (!rel) process.exit(0);

// --- 2. .env — лише користувач ---
const base = path.posix.basename(rel);
if (/^\.env(\..+)?$/.test(base) && base !== '.env.example') {
  fail(`protect-files: ${rel} містить секрети — його заповнює користувач. Додай приклад змінної в .env.example і попроси користувача.`);
}

// --- 3. Оригінали з Webflow ---
if (rel.startsWith('_source/')) {
  fail(`protect-files: ${rel} — еталонний оригінал із Webflow, його не змінюємо.`);
}

// --- 4. Токени генерує скрипт ---
if (rel.startsWith('src/styles/tokens/')) {
  fail(
    `protect-files: ${rel} генерується навичкою figma-tokens (node scripts/build-tokens.mjs з design/figma-variables.json). ` +
      'Вручну не правимо: онови змінні у Figma / знімок JSON і перегенеруй.',
  );
}

// --- 5. fluid.js: створити можна лише точною копією оригіналу, змінювати не можна ---
if (rel === 'src/scripts/fluid.js') {
  const target = path.join(root, rel);
  if (existsSync(target)) {
    fail('protect-files: src/scripts/fluid.js (скрипт --viewport-width) змінювати не можна — це рішення користувача.');
  }
  const original = readOriginalFluid(root);
  const squash = (s) => s.replace(/\s+/g, '');
  if (!original || !squash(text).includes(squash(original))) {
    fail(
      'protect-files: src/scripts/fluid.js можна створити лише як точну копію скрипта з _source/base.js (рядки 2–36), без змін коду. Коментар зверху додати можна.',
    );
  }
}

process.exit(0);

/** Оригінальний fluid-скрипт: перше IIFE у _source/base.js. */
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
