// Checks that the hero headline sits above the ridge of the foreground photo layer over a grid of viewports.
// The ridge is read from the land layer's alpha channel and mapped with the same object-fit: cover geometry as the page.
// Clearance is measured per headline line: l = ridge minus baseline, d = ridge minus the lowest descender.
// A viewport fails when a headline line's baseline is within 4px of the ridge, when the subline's descenders touch it,
// or when the subline comes within 8px of the buttons. Reduced motion, so the hero is at rest. One browser launch.
//
// Usage: node tools/qa/hero-ridge.mjs --url http://127.0.0.1:4317/ [--out studio/evidence/cycle-N/hero-ridge.json]
import { createRequire } from 'node:module';
import { writeFile } from 'node:fs/promises';
import { resolve } from 'node:path';
const require = createRequire(resolve('tooling/visual-qa/package.json'));
const { chromium } = require('playwright');

const args = Object.fromEntries(process.argv.slice(2).reduce((a, v, i, all) => {
  if (v.startsWith('--')) a.push([v.slice(2), all[i + 1] && !all[i + 1].startsWith('--') ? all[i + 1] : true]);
  return a;
}, []));
const url = args.url || 'http://127.0.0.1:4317/';
const W = [320, 375, 390, 412, 568, 600, 667, 700, 720, 768, 820, 844, 900, 915, 1024, 1180, 1280, 1366, 1440, 1536, 1680, 1920];
const H = [320, 375, 390, 412, 450, 480, 540, 568, 600, 640, 667, 700, 720, 768, 800, 844, 900, 915, 1024, 1080, 1200];

const browser = await chromium.launch();
const rows = [];
try {
  const page = await (await browser.newContext({ viewport: { width: 1440, height: 900 }, reducedMotion: 'reduce' })).newPage();
  await page.goto(url, { waitUntil: 'load' });
  await page.evaluate(async () => {
    const im = new Image(); im.src = 'assets/img/hero-land-1200.webp'; await im.decode();
    const cv = document.createElement('canvas'); cv.width = im.naturalWidth; cv.height = im.naturalHeight;
    const g = cv.getContext('2d'); g.drawImage(im, 0, 0);
    const d = g.getImageData(0, 0, cv.width, cv.height).data, ridge = new Float32Array(cv.width);
    for (let x = 0; x < cv.width; x++) { let y = 0; while (y < cv.height && d[(y * cv.width + x) * 4 + 3] < 128) y++; ridge[x] = y / cv.height; }
    window.__ridge = ridge;
  });
  for (const w of W) for (const h of H) {
    await page.setViewportSize({ width: w, height: h });
    await page.waitForTimeout(60);
    rows.push(await page.evaluate(([w, h]) => {
      const hero = document.querySelector('.hero').getBoundingClientRect(), R = window.__ridge, n = R.length;
      const s = Math.max(hero.width / 2000, hero.height / 1334), ox = (hero.width - 2000 * s) / 2;
      const ry = x => hero.top + R[Math.min(n - 1, Math.max(0, Math.round((x - hero.left - ox) / (2000 * s) * n)))] * 1334 * s;
      const out = { w, h, fontSize: Math.round(parseFloat(getComputedStyle(document.querySelector('#heroH')).fontSize)) };
      const cv = document.createElement('canvas').getContext('2d');
      document.querySelectorAll('#heroH .hl').forEach((el, i) => {
        const cs = getComputedStyle(el); cv.font = `${cs.fontWeight} ${cs.fontSize} ${cs.fontFamily}`; // the face the line is set in
        const m = cv.measureText(el.textContent), rg = document.createRange(); rg.selectNodeContents(el);
        let base = 1e9, desc = 1e9;
        for (const rc of rg.getClientRects()) {
          const bl = rc.bottom - m.fontBoundingBoxDescent;
          for (let x = rc.left; x <= rc.right; x += 2) { const y = ry(x); base = Math.min(base, y - bl); desc = Math.min(desc, y - bl - m.actualBoundingBoxDescent); }
        }
        out['l' + i] = Math.round(base); out['d' + i] = Math.round(desc);
      });
      out.subToButtons = Math.round(document.querySelector('.hero-actions').getBoundingClientRect().top - document.querySelector('.hl-sub').getBoundingClientRect().bottom);
      return out;
    }, [w, h]));
  }
} finally { await browser.close(); }

const failing = rows.filter(r => r.l0 < 4 || r.l1 < 4 || r.d2 < 2 || r.subToButtons < 8);
const summary = { url, viewports: rows.length, failing: failing.length,
  minBaselineClearance: Math.min(...rows.map(r => Math.min(r.l0, r.l1, r.l2))), minSublineDescenderClearance: Math.min(...rows.map(r => r.d2)),
  minSublineToButtons: Math.min(...rows.map(r => r.subToButtons)) };
if (args.out) await writeFile(resolve(args.out), JSON.stringify({ summary, failing, rows }, null, 1));
console.log(JSON.stringify(summary));
for (const r of failing) console.log('FAIL', JSON.stringify(r));
process.exitCode = failing.length ? 1 : 0;
