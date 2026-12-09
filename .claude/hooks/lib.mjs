// Спільні помічники для хуків Claude Code.
import { readFileSync } from 'node:fs';
import path from 'node:path';

/** Читає JSON, який Claude Code передає хуку через stdin. */
export function readInput() {
  try {
    const raw = readFileSync(0, 'utf8').replace(/^﻿/, ''); // BOM від PowerShell
    return raw.trim() ? JSON.parse(raw) : {};
  } catch {
    return {};
  }
}

/** Корінь проєкту. */
export function projectRoot(input = {}) {
  return path.resolve(process.env.CLAUDE_PROJECT_DIR || input.cwd || process.cwd());
}

/** Шлях відносно кореня проєкту, з прямими слешами. null — якщо файл поза проєктом. */
export function relPath(root, filePath) {
  if (!filePath) return null;
  const abs = path.resolve(root, filePath);
  const rel = path.relative(root, abs);
  if (rel.startsWith('..') || path.isAbsolute(rel)) return null;
  return rel.split(path.sep).join('/');
}

/** Увесь новий текст, який інструмент збирається записати (Write / Edit / MultiEdit). */
export function incomingText(toolInput = {}) {
  const parts = [];
  if (typeof toolInput.content === 'string') parts.push(toolInput.content);
  if (typeof toolInput.new_string === 'string') parts.push(toolInput.new_string);
  if (Array.isArray(toolInput.edits)) {
    for (const e of toolInput.edits) if (typeof e?.new_string === 'string') parts.push(e.new_string);
  }
  return parts.join('\n');
}

/** Завершити хук із повідомленням для Claude (exit 2 = блок / зворотний звʼязок). */
export function fail(message) {
  process.stderr.write(message.endsWith('\n') ? message : message + '\n');
  process.exit(2);
}
