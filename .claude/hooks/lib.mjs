// Общие помощники для хуков Claude Code.
import { readFileSync } from 'node:fs';
import path from 'node:path';

/** Читает JSON, который Claude Code передаёт хуку через stdin. */
export function readInput() {
  try {
    const raw = readFileSync(0, 'utf8').replace(/^﻿/, ''); // BOM от PowerShell
    return raw.trim() ? JSON.parse(raw) : {};
  } catch {
    return {};
  }
}

/** Корень проекта. */
export function projectRoot(input = {}) {
  return path.resolve(process.env.CLAUDE_PROJECT_DIR || input.cwd || process.cwd());
}

/** Путь относительно корня проекта, с прямыми слешами. null — если файл вне проекта. */
export function relPath(root, filePath) {
  if (!filePath) return null;
  const abs = path.resolve(root, filePath);
  const rel = path.relative(root, abs);
  if (rel.startsWith('..') || path.isAbsolute(rel)) return null;
  return rel.split(path.sep).join('/');
}

/** Весь новый текст, который инструмент собирается записать (Write / Edit / MultiEdit). */
export function incomingText(toolInput = {}) {
  const parts = [];
  if (typeof toolInput.content === 'string') parts.push(toolInput.content);
  if (typeof toolInput.new_string === 'string') parts.push(toolInput.new_string);
  if (Array.isArray(toolInput.edits)) {
    for (const e of toolInput.edits) if (typeof e?.new_string === 'string') parts.push(e.new_string);
  }
  return parts.join('\n');
}

/** Завершить хук с сообщением для Claude (exit 2 = блок / обратная связь). */
export function fail(message) {
  process.stderr.write(message.endsWith('\n') ? message : message + '\n');
  process.exit(2);
}
