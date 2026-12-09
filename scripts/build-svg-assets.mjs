// Assembles SVG assets from separate Figma vectors (design/assets) into whole files in src/assets/svg.
// Coordinates come from get_design_context (desktop layout px). Colors → currentColor so tokens control them.
// Run: node scripts/build-svg-assets.mjs
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';

const SRC = 'design/assets';
const OUT = 'src/assets/svg';
mkdirSync(OUT, { recursive: true });

const round = (n) => Math.round(n * 100) / 100;

/** SVG content without the root tag, colors → currentColor */
function inner(file) {
  const svg = readFileSync(`${SRC}/${file}`, 'utf8');
  return svg
    .replace(/^[\s\S]*?<svg[^>]*>/, '')
    .replace(/<\/svg>\s*$/, '')
    .replace(/ id="[^"]*"/g, '')
    .replace(/(fill|stroke)="(?!none)[^"]*"/g, '$1="currentColor"')
    .trim();
}

/** SVG size from the width/height attributes */
function size(file) {
  const svg = readFileSync(`${SRC}/${file}`, 'utf8');
  return {
    w: Number(svg.match(/width="([\d.]+)"/)[1]),
    h: Number(svg.match(/height="([\d.]+)"/)[1]),
  };
}

/** Combines pieces [file, x, y] into one svg with the origin at (ox, oy) */
function compose(pieces, ox, oy, w, h, extra = '') {
  const body = pieces
    .map(
      ([file, x, y, attrs = '']) =>
        `<g transform="translate(${round(x - ox)} ${round(y - oy)})"${attrs}>${inner(file)}</g>`,
    )
    .join('\n');
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" fill="none"${extra}>\n${body}\n</svg>\n`;
}

// ---------- "Knot" on the first screen (group 2132:233) ----------
const heroKnot = [
  ['hero/knot-1.svg', 741.92, 530],
  ['hero/knot-2.svg', 758.34, 589.51],
  ['hero/knot-3.svg', 737, 572.55],
  ['hero/knot-4.svg', 746.72, 580.86],
  ['hero/knot-5.svg', 754.94, 595.12],
  ['hero/knot-6.svg', 749.15, 637.62],
  ['hero/knot-7.svg', 739.43, 629.35],
  ['hero/knot-8.svg', 750.47, 562.22],
  ['hero/knot-9.svg', 740.77, 553.14],
];
writeFileSync(`${OUT}/knot.svg`, compose(heroKnot, 737, 530, 62.34, 160));

// ---------- "Knot" in the lead form (group 2158:228, two halves) ----------
writeFileSync(
  `${OUT}/knot-outline.svg`,
  compose(
    [
      ['cta/knot-left.svg', 348.52, 327.23],
      ['cta/knot-right.svg', 351.29, 352.86],
    ],
    348.52,
    327.23,
    70.92,
    177.53,
  ),
);

// ---------- Header logo ----------
writeFileSync(
  `${OUT}/logo.svg`,
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 142.313 32" fill="none">\n${inner('hero/logo.svg')}\n</svg>\n`,
);

// ---------- Map point icons (40×40) ----------
const icon = (file) =>
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 40 40" fill="none">\n${inner(file)}\n</svg>\n`;
writeFileSync(`${OUT}/icon-forest.svg`, icon('slavsko/icon-waterfall.svg')); // 78542 — fir tree (Skole Beskids)
writeFileSync(`${OUT}/icon-castle.svg`, icon('slavsko/icon-castle.svg'));
writeFileSync(`${OUT}/icon-waterfall.svg`, icon('slavsko/icon-tree.svg')); // e49d1 — waterfall (Shypit)
writeFileSync(`${OUT}/icon-mountain.svg`, icon('slavsko/icon-mountain.svg'));
// The train in Figma is a mask + mirrored rotation; take the graphic itself and flip it vertically
{
  const { w, h } = size('slavsko/icon-train.svg');
  // Inner block: inset 3.91% / 11.72% of 40×40, graphic offset by -1.36% / -1.63%
  const bw = 40 * (1 - 0.1172 * 2);
  const bh = 40 * (1 - 0.0391 * 2);
  const gx = 40 * 0.1172 - bw * 0.0163;
  const gy = 40 * 0.0391 - bh * 0.0136;
  const sx = (bw * 1.0326) / w;
  const sy = (bh * 1.0272) / h;
  writeFileSync(
    `${OUT}/icon-train.svg`,
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 40 40" fill="none">\n<g transform="translate(${round(gx)} ${round(gy + bh * 1.0272)}) scale(${round(sx * 1000) / 1000} ${-round(sy * 1000) / 1000})">${inner('slavsko/icon-train.svg')}</g>\n</svg>\n`,
  );
}

// ---------- Map (group 2218:1074): origin at (1110, 126), 368×1069 ----------
const OX = 1110;
const OY = 126;
// Routes: position = layer left/top minus the wrapper's negative inset
const routes = [
  ['slavsko/route-1.svg', 1126.25 - 0.0087 * 57.25, 195 - 0.001 * 433.5],
  ['slavsko/route-2.svg', 1147.05 - 0.0149 * 33.453, 698 - 0.0023 * 200.5],
  ['slavsko/route-3.svg', 1168.4 - 0.0044 * 111.985, 741],
  ['slavsko/route-4.svg', 1324.12 - 0.035 * 12.876, 524 - 0.0041 * 101.5],
  ['slavsko/route-5.svg', 1238.12 - 0.006 * 82.885, 335.5 - 0.0017 * 291],
  ['slavsko/route-6.svg', 1315.58 - 0.0112 * 37.144, 737 - 0.0017 * 142],
];
const knotFaded = [
  ['slavsko/knot-1.svg', 1259.59, 609],
  ['slavsko/knot-2.svg', 1274.95, 664.63],
  ['slavsko/knot-3.svg', 1255, 648.77],
  ['slavsko/knot-4.svg', 1264.08, 656.54],
  ['slavsko/knot-5.svg', 1271.77, 669.87],
  ['slavsko/knot-6.svg', 1266.35, 709.59],
  ['slavsko/knot-7.svg', 1257.27, 701.86],
  ['slavsko/knot-8.svg', 1267.59, 639.12],
  ['slavsko/knot-9.svg', 1258.52, 630.63],
];
// FJELL logo, transcription and MOUNTAIN VILLAGE: logo-N = Vector (N + 14) from the design context
const v = (n) => `slavsko/logo-${n - 14}.svg`;
const logo = [
  [v(15), 1202, 649],
  [v(16), 1262.32, 649],
  [v(17), 1303.25, 649],
  [v(18), 1339.91, 649],
  [v(19), 1231.48, 649],
  [v(20), 1230.94, 714.56],
  [v(21), 1240.2, 714.37],
  [v(22), 1248.85, 714.55],
  [v(23), 1256.89, 714.56],
  [v(24), 1263.95, 714.55],
  [v(25), 1269.32, 714.56],
  [v(26), 1277.47, 714.56],
  [v(23), 1280.38, 714.56],
  [v(27), 1290.62, 714.56],
  [v(26), 1298.74, 714.56],
  [v(28), 1301.85, 714.56],
  [v(28), 1308.02, 714.56],
  [v(29), 1313.54, 714.56],
  [v(30), 1321.08, 714.38],
  [v(31), 1329.48, 714.56],
  [v(32), 1261.2, 694.6],
  [v(33), 1266.09, 695.46],
  [v(34), 1275.15, 695.34],
  [v(35), 1279.96, 697.85],
  [v(36), 1286.35, 697.97],
  [v(37), 1293.15, 697.97],
  [v(38), 1301.97, 694.6],
];
// Points (15×15) — in the order they appear during the animation
const dots = [
  [1146, 188],
  [1314, 328],
  [1329, 516],
  [1161, 890],
  [1314, 873],
  [1162, 1072],
];

const g = (pieces, attrs) =>
  `<g${attrs}>\n${pieces
    .map(([file, x, y]) => `<g transform="translate(${round(x - OX)} ${round(y - OY)})">${inner(file)}</g>`)
    .join('\n')}\n</g>`;

// Each route in Figma is one path whose subpaths are the dashes (absolute M/C only), not in route order.
// We split it into one <path> per dash and order the dashes along the route, starting from the end
// nearest to the FJELL logo, so the animation can reveal them one by one (--d = dash index in its route).
const LOGO_CENTER = [1284 - OX, 685 - OY];
const dist = (a, b) => Math.hypot(a[0] - b[0], a[1] - b[1]);

function routeDashes(file, x, y) {
  const d = inner(file).match(/ d="([^"]+)"/)[1];
  const dashes = d.split(/(?=M)/).map((sub) => {
    const nums = sub.match(/-?\d*\.?\d+(?:e-?\d+)?/g).map(Number);
    // Ends in map coordinates: the M point and the last point of the subpath
    const a = [nums[0] + x - OX, nums[1] + y - OY];
    const b = [nums[nums.length - 2] + x - OX, nums[nums.length - 1] + y - OY];
    return { sub: sub.trim(), ends: [a, b] };
  });
  // Chain: start at the dash end closest to the logo, then always take the nearest unused dash
  const ordered = [];
  const left = [...dashes];
  let cursor = LOGO_CENTER;
  while (left.length) {
    let best = 0;
    let bestDist = Infinity;
    left.forEach((dash, i) => {
      const near = Math.min(...dash.ends.map((end) => dist(end, cursor)));
      if (near < bestDist) [best, bestDist] = [i, near];
    });
    const [dash] = left.splice(best, 1);
    // Continue from the far end of the dash just taken
    const [a, b] = dash.ends;
    cursor = dist(a, cursor) < dist(b, cursor) ? b : a;
    ordered.push(dash.sub);
  }
  // cursor is now the far end of the route: the point it leads to
  return { dashes: ordered, end: cursor };
}

// Routes play one after another, in the order of the points (dots): a route is drawn, its point appears,
// then the next route starts. Each route gets --i (its place = index of its point) and --n0 (dashes drawn
// before it); slavsko-map-timing.json gives Slavsko.astro the dash count at which each point appears.
const dotCenters = dots.map(([x, y]) => [x - OX + 7.5, y - OY + 7.5]);
const routeData = routes
  .map(([file, x, y]) => {
    const { dashes, end } = routeDashes(file, x, y);
    const point = dotCenters.reduce((best, c, i) => (dist(c, end) < dist(dotCenters[best], end) ? i : best), 0);
    return { x, y, dashes, point };
  })
  .sort((a, b) => a.point - b.point);
if (new Set(routeData.map((r) => r.point)).size !== routeData.length) throw new Error('Two routes lead to one point');

let drawn = 0;
const timing = [];
const routeMarkup = routeData
  .map(({ x, y, dashes, point }) => {
    const paths = dashes.map((sub, d) => `<path data-map-dash="" style="--d:${d}" d="${sub}"/>`).join('');
    const markup = `<g data-map-route="" style="--i:${point};--n0:${drawn}" transform="translate(${round(x - OX)} ${round(y - OY)})" stroke="currentColor" stroke-linejoin="round">${paths}</g>`;
    drawn += dashes.length;
    timing[point] = drawn;
    return markup;
  })
  .join('\n');
writeFileSync(`${OUT}/slavsko-map-timing.json`, JSON.stringify(timing) + '\n');

const map = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 368 1069" fill="none">
<g data-map-logo="">
${g(knotFaded, ' opacity="0.2"')}
${g(logo, '')}
</g>
<g data-map-routes="">
${routeMarkup}
</g>
</svg>
`;
writeFileSync(`${OUT}/slavsko-map.svg`, map);

console.log('SVG assembled in', OUT, '— map points:', JSON.stringify(dots.map(([x, y]) => [x - OX, y - OY])));
