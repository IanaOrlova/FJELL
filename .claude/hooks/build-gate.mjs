// Stop: перш ніж Claude закінчить хід, перевіряємо проєкт — astro check і збірку.
// Запускається, лише якщо з минулої успішної перевірки змінювалися вихідні файли.
// При помилці повертає її Claude (exit 2), і він має виправити її, а не завершувати.
import { existsSync, readdirSync, statSync, writeFileSync } from 'node:fs';
import { spawnSync } from 'node:child_process';
import path from 'node:path';
import { readInput, projectRoot, fail } from './lib.mjs';

const input = readInput();
// Захист від нескінченного циклу: якщо Claude вже продовжує роботу через цей хук — не блокуємо знову.
if (input.stop_hook_active) process.exit(0);

const root = projectRoot(input);
const astroBin = path.join(root, 'node_modules/astro/astro.js');
// Проєкт ще не створено (етап 1–3) — перевіряти нічого.
if (!existsSync(path.join(root, 'package.json')) || !existsSync(astroBin)) process.exit(0);

const stampFile = path.join(root, '.claude/.build-gate-stamp');
const lastOk = existsSync(stampFile) ? statSync(stampFile).mtimeMs : 0;

const WATCH = ['src', 'sanity', 'public', 'astro.config.mjs', 'astro.config.ts', 'sanity.config.ts', 'package.json', 'tsconfig.json'];
if (newestMtime(WATCH.map((p) => path.join(root, p))) <= lastOk) process.exit(0);

// 1. astro check (типи й шаблони) — якщо встановлено @astrojs/check
if (existsSync(path.join(root, 'node_modules/@astrojs/check'))) {
  run(['check'], 'astro check');
}
// 2. Збірка
run(['build'], 'astro build');

writeFileSync(stampFile, new Date().toISOString());
process.exit(0);

// ---------------------------------------------------------------------------

function run(args, label) {
  const res = spawnSync(process.execPath, [astroBin, ...args], {
    cwd: root,
    encoding: 'utf8',
    timeout: 8 * 60 * 1000,
    env: { ...process.env, FORCE_COLOR: '0', CI: '1' },
  });
  if (res.status === 0) return;
  const out = `${res.stdout || ''}\n${res.stderr || ''}`
    .split('\n')
    .filter((l) => l.trim())
    .slice(-60)
    .join('\n');
  const reason = res.error ? `\n(${res.error.message})` : '';
  fail(`build-gate: «${label}» завершилася з помилкою — виправ, перш ніж закінчувати:${reason}\n${out}`);
}

function newestMtime(paths) {
  let newest = 0;
  const walk = (p) => {
    if (!existsSync(p)) return;
    const st = statSync(p);
    if (st.isDirectory()) {
      const name = path.basename(p);
      if (name === 'node_modules' || name.startsWith('.')) return;
      for (const child of readdirSync(p)) walk(path.join(p, child));
    } else if (st.mtimeMs > newest) {
      newest = st.mtimeMs;
    }
  };
  paths.forEach(walk);
  return newest;
}
