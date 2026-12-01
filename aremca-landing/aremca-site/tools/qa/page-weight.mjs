// Measures what the company page transfers after a visitor scrolls through all of it, at 1440, 768 and 390 with
// motion allowed (the terrain library and textures behind the licences map, the About section's rock textures, and every lazy image, load). Budget: 3.0 MB per
// viewport, for that scroll-through.
// Then it selects the first licence and reports the total again: where the map is wide enough, that loads the sharper
// 4096 colour texture (about 0.6 MB). The page is asked for its full-resolution terrain, so that decision is the one a
// device with a GPU makes (SwiftShader would otherwise lower the resolution and skip the texture). The selection total
// is reported against the same budget but does not decide the result, as the budget is defined for the scroll-through.
// One browser launch. --dpr 2 repeats the same budget check at that pixel density (retina laptops, phones).
//
// Usage: node tools/qa/page-weight.mjs --url http://127.0.0.1:4317/ [--out studio/evidence/cycle-N/page-weight.json] [--dpr 2]
import { createRequire } from 'node:module';
import { writeFile, mkdir } from 'node:fs/promises';
import { dirname, resolve } from 'node:path';
const require = createRequire(resolve('tooling/visual-qa/package.json'));
const { chromium } = require('playwright');

const args = Object.fromEntries(process.argv.slice(2).reduce((a, v, i, all) => {
  if (v.startsWith('--')) a.push([v.slice(2), all[i + 1] && !all[i + 1].startsWith('--') ? all[i + 1] : true]);
  return a;
}, []));
const url = args.url || 'http://127.0.0.1:4317/';
const out = resolve(args.out || 'studio/evidence/page-weight.json');
const BUDGET = 3000000, dpr = +args.dpr || 1;
const result = { url, budgetBytes: BUDGET, dpr, viewports: [] };
const browser = await chromium.launch();
try {
  for (const [w, h] of [[1440, 900], [768, 1024], [390, 844]]) {
    const ctx = await browser.newContext({ viewport: { width: w, height: h }, deviceScaleFactor: dpr, hasTouch: w < 800, isMobile: w < 500 });
    await ctx.addInitScript(() => { window.AremcaTerrainOptions = { fullResolution: true }; });
    const page = await ctx.newPage();
    const files = new Map();
    page.on('response', async r => { try { const b = await r.body(); files.set(r.url(), b.length); } catch {} });
    await page.goto(url, { waitUntil: 'load' });
    await page.waitForTimeout(3600);
    const total = await page.evaluate(() => document.documentElement.scrollHeight);
    for (let y = 0; y <= total; y += Math.round(h * .5)) { await page.evaluate(y => scrollTo(0, y), y); await page.waitForTimeout(250); }
    await page.waitForTimeout(2500);
    const sum = () => [...files.values()].reduce((s, b) => s + b, 0);
    const bytes = sum();
    const top = [...files.entries()].sort((a, b) => b[1] - a[1]).slice(0, 12).map(([u, b]) => [new URL(u).pathname, b]);
    // a visitor selects a licence
    await page.evaluate(() => document.getElementById('lx').scrollIntoView());
    await page.waitForTimeout(3000);
    await page.locator('button.site').first().click();
    await page.waitForTimeout(3500);
    const selected = sum(), sharp = [...files.keys()].some(u => u.includes('colour-4096'));
    const id = `${w}x${h}${dpr !== 1 ? `@${dpr}x` : ''}`;
    result.viewports.push({ viewport: id, requests: files.size, bytes, withinBudget: bytes <= BUDGET, largest: top,
      withSelection: { bytes: selected, sharperTexture: sharp, withinBudget: selected <= BUDGET } });
    console.log(`${id}: ${(bytes / 1e6).toFixed(2)} MB in ${files.size} requests${bytes > BUDGET ? ' (OVER BUDGET)' : ''}; with a licence selected ${(selected / 1e6).toFixed(2)} MB${sharp ? ' (4096 texture)' : ''}${selected > BUDGET ? ' (over budget)' : ''}`);
    await ctx.close();
  }
} finally { await browser.close(); }
result.passed = result.viewports.every(v => v.withinBudget);
await mkdir(dirname(out), { recursive: true });
await writeFile(out, JSON.stringify(result, null, 1));
process.exitCode = result.passed ? 0 : 1;
