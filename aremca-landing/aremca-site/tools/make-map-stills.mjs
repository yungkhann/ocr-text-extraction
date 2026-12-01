// Renders the stills of the licences map from the live page, so the picture shown without WebGL, in the About section
// and in the funnel's static layout is the same map, drawn by the same code (js/terrain.js and js/licences.js), with
// nothing added by hand. Three variants, each drawn at about the width it is shown at, so the pins' and places' names
// keep their live size (index.html picks one with <picture>):
//   - assets/terrain/still-{2400,1600,1200}.webp: wider screens, the map at 1600x1067 CSS px at 1.5x;
//   - assets/terrain/still-md-{1560,780}.webp: tablets (up to 1099 px), at 780x520 at 2x;
//   - assets/terrain/still-sm-{1260,840}.webp: phones (up to 599 px), at 420x280 at 3x.
// The map is shown alone, with reduced motion so it is in its settled state, and the whole of Kazakhstan in view.
// Headless Chromium draws WebGL with SwiftShader, so this needs no GPU; the page is asked for its full resolution,
// which it otherwise lowers for software WebGL. One browser launch.
//
// Usage: node tools/make-map-stills.mjs [--url http://127.0.0.1:4317/]
import { createRequire } from 'node:module';
import { mkdtemp, stat } from 'node:fs/promises';
import { execFileSync } from 'node:child_process';
import { tmpdir } from 'node:os';
import { join, resolve } from 'node:path';
const require = createRequire(resolve('tooling/visual-qa/package.json'));
const { chromium } = require('playwright');

const args = process.argv.slice(2);
const url = args.includes('--url') ? args[args.indexOf('--url') + 1] : 'http://127.0.0.1:4317/';
const tmp = await mkdtemp(join(tmpdir(), 'aremca-stills-'));
// [file prefix, CSS width, CSS height, pixel ratio, [[saved width, WebP quality], ...]]; the first size is the render's own
const VARIANTS = [
  ['still', 1600, 1067, 1.5, [[2400, 74], [1600, 78], [1200, 78]]],
  ['still-md', 780, 520, 2, [[1560, 76], [780, 80]]],
  ['still-sm', 420, 280, 3, [[1260, 74], [840, 78]]],
];

const browser = await chromium.launch();
try {
  for (const [name, w, h, dpr] of VARIANTS) {
    const ctx = await browser.newContext({ viewport: { width: w, height: h }, deviceScaleFactor: dpr, reducedMotion: 'reduce' });
    // full resolution even though SwiftShader draws it (js/terrain.js would otherwise draw software WebGL at 0.65)
    await ctx.addInitScript(() => { window.AremcaTerrainOptions = { fullResolution: true }; });
    const page = await ctx.newPage();
    const errors = [];
    page.on('pageerror', e => errors.push(e.message));
    page.on('console', m => { if (m.type() === 'warning' && /Terrain unavailable/.test(m.text())) errors.push(m.text()); });
    await page.goto(url, { waitUntil: 'load' });
    await page.evaluate(() => document.getElementById('lx').scrollIntoView());
    // the map alone, filling the window (the list is hidden, so the camera frames the whole map)
    await page.addStyleTag({ content: `.site-header,main>section:not(#licences),.licences>.wrap{display:none!important}
      .lx-map{position:fixed!important;inset:0!important;height:auto!important;min-height:0!important;max-height:none!important;z-index:999;background:#061426}
      .lx-side{display:none!important}` });
    await page.evaluate(() => dispatchEvent(new Event('resize')));
    await page.waitForFunction(() => { const e = window.AremcaTerrain && window.AremcaTerrain.engine; return e && e.owns(document.querySelector('.lx-map')) && e.info().render.frame > 0; }, null, { timeout: 60000 });
    await page.evaluate(() => document.fonts.ready);
    await page.waitForTimeout(1500);
    if (errors.length) throw new Error(`${name}: ${errors.join('\n')}`);
    await page.screenshot({ path: join(tmp, `${name}.png`) });
    await ctx.close();
  }
} finally { await browser.close(); }

for (const [name, , , , sizes] of VARIANTS) for (const [i, [w, q]] of sizes.entries()) {
  const out = `assets/terrain/${name}-${w}.webp`;
  execFileSync('cwebp', ['-quiet', '-m', '6', '-sharp_yuv', '-q', String(q), ...(i ? ['-resize', String(w), '0'] : []), join(tmp, `${name}.png`), '-o', out]);
  console.log(`${out} ${((await stat(out)).size / 1024).toFixed(0)} KB`);
}
