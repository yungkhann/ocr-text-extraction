// Captures scroll-linked states of the company page with real wheel input, so Lenis, ScrollTrigger pins and
// reveals run the way they do for a visitor. Full-page screenshots cannot show these states.
//
// Usage: node tools/qa/scroll-states.mjs --url http://127.0.0.1:4317/ --out studio/evidence/cycle-1/scroll
//        [--sizes 1440x900,390x844] [--step 0.55] [--wait 750] [--reduced] [--clicks]
// Writes <size>-NN.png viewport frames, a contact sheet per size, and log.json (console errors, page errors,
// failed requests, frame scroll positions, and the results of the interaction checks with --clicks).
import { createRequire } from 'node:module';
import { mkdir, writeFile } from 'node:fs/promises';
import { resolve } from 'node:path';
import { pathToFileURL } from 'node:url';
const require = createRequire(resolve('tooling/visual-qa/package.json'));
const { chromium } = require('playwright');

const args = Object.fromEntries(process.argv.slice(2).reduce((a, v, i, all) => {
  if (v.startsWith('--')) a.push([v.slice(2), all[i + 1] && !all[i + 1].startsWith('--') ? all[i + 1] : true]);
  return a;
}, []));
const url = args.url || 'http://127.0.0.1:4317/';
const out = resolve(args.out || 'studio/evidence/scroll');
const sizes = String(args.sizes || '1440x900,390x844').split(',').map(s => s.split('x').map(Number));
const step = Number(args.step || 0.55), wait = Number(args.wait || 750);
await mkdir(out, { recursive: true });

const browser = await chromium.launch();
const log = { url, reduced: !!args.reduced, sizes: {} };
try {
  for (const [w, h] of sizes) {
    const tag = `${w}x${h}${args.reduced ? '-reduce' : ''}`;
    const ctx = await browser.newContext({ viewport: { width: w, height: h }, reducedMotion: args.reduced ? 'reduce' : 'no-preference', hasTouch: w < 700, isMobile: w < 700, deviceScaleFactor: 1 });
    const page = await ctx.newPage();
    const entry = { console: [], pageErrors: [], failed: [], frames: [], checks: {} };
    page.on('console', m => { if (m.type() === 'error' || m.type() === 'warning') entry.console.push(`${m.type()}: ${m.text()}`); });
    page.on('pageerror', e => entry.pageErrors.push(String(e)));
    page.on('requestfailed', r => entry.failed.push(`${r.url()} ${r.failure()?.errorText}`));
    page.on('response', r => { if (r.status() >= 400) entry.failed.push(`${r.status()} ${r.url()}`); });
    await page.goto(url, { waitUntil: 'load' });
    await page.waitForTimeout(3600);
    const total = await page.evaluate(() => document.documentElement.scrollHeight);
    let n = 0;
    const shot = async () => {
      const y = await page.evaluate(() => Math.round(scrollY));
      const file = `${tag}-${String(n).padStart(2, '0')}.png`;
      await page.screenshot({ path: `${out}/${file}` });
      entry.frames.push({ file, y });
      n++;
    };
    await shot();
    await page.mouse.move(w / 2, h / 2);
    for (let guard = 0; guard < 120; guard++) {
      const before = await page.evaluate(() => scrollY);
      if (w < 700) await page.evaluate(d => window.scrollBy(0, d), Math.round(h * step)); // touch scrolling is native
      else await page.mouse.wheel(0, Math.round(h * step / 0.9));
      await page.waitForTimeout(wait);
      const after = await page.evaluate(() => scrollY);
      await shot();
      if (after + h >= total - 4 || Math.abs(after - before) < 2) break;
    }
    if (args.clicks) try {
      // licence button flies the licences map to its site; copy button announces; menu opens and closes with Escape on small screens
      await page.evaluate(() => document.querySelector('#licences').scrollIntoView());
      await page.waitForTimeout(2500);
      const btn = page.locator('button.site').nth(1);
      await btn.click();
      await page.waitForTimeout(3200);
      entry.checks.sitePressed = await btn.getAttribute('aria-pressed');
      await page.screenshot({ path: `${out}/${tag}-site-click.png` });
      await page.evaluate(() => window.scrollTo(0, document.documentElement.scrollHeight));
      await page.waitForTimeout(1200);
      await page.locator('#copy').click();
      await page.waitForTimeout(200);
      entry.checks.copyStatus = await page.locator('#copyStatus').textContent();
      entry.checks.copyLabel = await page.locator('#copy').textContent();
      if (await page.locator('#menuBtn').isVisible()) {
        await page.evaluate(() => window.scrollTo(0, 0));
        await page.waitForTimeout(600);
        await page.locator('#menuBtn').click();
        await page.waitForTimeout(600);
        entry.checks.menuExpanded = await page.locator('#menuBtn').getAttribute('aria-expanded');
        entry.checks.menuFocus = await page.evaluate(() => document.activeElement?.textContent);
        await page.screenshot({ path: `${out}/${tag}-menu-open.png` });
        await page.keyboard.press('Escape');
        await page.waitForTimeout(500);
        entry.checks.menuAfterEscape = await page.locator('#menuBtn').getAttribute('aria-expanded');
      }
    } catch (err) { entry.checks.error = String(err).split('\n')[0]; }
    log.sizes[tag] = entry;
    await ctx.close();
    // contact sheet of this size's frames
    const cols = w < 700 ? 6 : 4, tw = w < 700 ? 230 : 420;
    const sheet = await browser.newPage();
    const html = `<!doctype html><body style="margin:0;background:#111;font:11px monospace;color:#ccc"><div style="display:grid;grid-template-columns:repeat(${cols},${tw}px);gap:6px;padding:6px">${entry.frames.map(f => `<figure style="margin:0"><img src="${pathToFileURL(`${out}/${f.file}`)}" style="width:${tw}px;display:block"><figcaption>${f.file} y=${f.y}</figcaption></figure>`).join('')}</div></body>`;
    await writeFile(`${out}/${tag}-sheet.html`, html);
    await sheet.setViewportSize({ width: cols * (tw + 6) + 6, height: 400 });
    await sheet.goto(pathToFileURL(`${out}/${tag}-sheet.html`).href, { waitUntil: 'load' });
    await sheet.screenshot({ path: `${out}/${tag}-sheet.png`, fullPage: true });
    await sheet.close();
  }
} finally {
  await browser.close();
}
await writeFile(`${out}/log.json`, JSON.stringify(log, null, 2));
for (const [k, v] of Object.entries(log.sizes)) console.log(k, 'frames', v.frames.length, 'console', v.console.length, 'pageErrors', v.pageErrors.length, 'failed', v.failed.length, JSON.stringify(v.checks));
