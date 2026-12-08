// Скриншоти для самоперевірки: 1536 / 768 / 390, уся сторінка.
// Запуск: npm run build && npx astro preview (в іншому терміналі), потім
//         node scripts/screenshots.mjs [url] [--motion]
// Без --motion анімації вимкнені (prefers-reduced-motion), щоб карта була в кінцевому стані.
import { mkdirSync } from 'node:fs';
import { chromium } from '@playwright/test';

const url = process.argv.find((arg) => arg.startsWith('http')) ?? 'http://localhost:4321/';
const motion = process.argv.includes('--motion');
const out = '.cache/screenshots';
mkdirSync(out, { recursive: true });

const widths = { desktop: 1536, tablet: 768, mobile: 390 };
const browser = await chromium.launch();

for (const [name, width] of Object.entries(widths)) {
  const context = await browser.newContext({
    viewport: { width, height: 900 },
    deviceScaleFactor: 1,
    reducedMotion: motion ? 'no-preference' : 'reduce',
  });
  const page = await context.newPage();
  await page.goto(url, { waitUntil: 'networkidle' });
  // Прокручуємо сторінку, щоб підвантажились lazy-картинки
  await page.evaluate(async () => {
    for (let y = 0; y < document.body.scrollHeight; y += 600) {
      window.scrollTo(0, y);
      await new Promise((resolve) => setTimeout(resolve, 120));
    }
    window.scrollTo(0, 0);
  });
  await page.waitForLoadState('networkidle');
  await page.screenshot({ path: `${out}/${name}.png`, fullPage: true });
  console.log(`${name}: ${out}/${name}.png`);
  await context.close();
}

await browser.close();
