// Opens the generated copies in a browser (run tools/build-dist.mjs first):
//   - aremca-public/ served from its own folder on a stand-in origin, so a file missing from the deploy copy shows up
//     as a 404 even if the working tree has it; both pages load and the licences map finishes its entrance;
//   - dist/aremca-website-standalone.html from disk with every network request blocked: it must need none, and the
//     terrain must start from its inlined library and textures;
//   - on the company page, the Descent (#hero) once its outline is drawn: the satellite layer has loaded and the
//     copper outline is in the frame (copper pixels with the outline shown, less those with it hidden, without the
//     text; since 2026-11-05); and the traction funnel at its priority-sites stage: the four copper pins are drawn in the
//     frame (copper pixels in a screenshot without the text) and the four sites named (since 2026-10-31 the funnel
//     draws one dot per target).
// Records page errors, console errors, failed or blocked requests and screenshots. One browser launch.
//
// Usage: node tools/qa/dist-smoke.mjs [--out studio/evidence/cycle-N/dist-smoke]
import { createRequire } from 'node:module';
import { mkdir, writeFile, stat } from 'node:fs/promises';
import { resolve, join } from 'node:path';
import { pathToFileURL } from 'node:url';
const require = createRequire(resolve('tooling/visual-qa/package.json'));
const { chromium } = require('playwright');

const args = Object.fromEntries(process.argv.slice(2).reduce((a, v, i, all) => {
  if (v.startsWith('--')) a.push([v.slice(2), all[i + 1] && !all[i + 1].startsWith('--') ? all[i + 1] : true]);
  return a;
}, []));
const out = resolve(args.out || 'studio/evidence/dist-smoke');
await mkdir(out, { recursive: true });
const ORIGIN = 'http://deploy-copy.test', PUBLIC = resolve('aremca-public'), CDN = 'https://cdn.jsdelivr.net';
const log = { cases: [] };

const browser = await chromium.launch();
try {
  for (const c of [
    { id: 'deploy-copy-home', url: `${ORIGIN}/index.html`, maps: true },
    { id: 'deploy-copy-metal-explorer', url: `${ORIGIN}/metal-explorer/index.html`, maps: false },
    { id: 'standalone-home', url: pathToFileURL(resolve('dist/aremca-website-standalone.html')).href, maps: true, offline: true },
  ]) {
    const ctx = await browser.newContext({ viewport: { width: 1440, height: 1000 }, deviceScaleFactor: 1 });
    const r = { id: c.id, url: c.url, pageErrors: [], consoleErrors: [], failed: [], blocked: [], requests: 0 };
    log.cases.push(r);
    await ctx.route('**/*', async route => {
      const u = new URL(route.request().url());
      r.requests++;
      if (u.protocol === 'data:' || u.protocol === 'blob:') return route.continue();
      if (c.offline) { if (u.href === c.url) return route.continue(); r.blocked.push(u.href); return route.abort('blockedbyclient'); }
      if (u.origin === ORIGIN) {
        const file = join(PUBLIC, decodeURIComponent(u.pathname));
        if (!file.startsWith(PUBLIC) || !(await stat(file).catch(() => null))?.isFile()) { r.failed.push(`404 ${u.pathname}`); return route.fulfill({ status: 404, body: 'not in the deploy copy' }); }
        return route.fulfill({ path: file });
      }
      if (u.origin === CDN && !c.maps) return route.continue(); // Metal Explorer's charting and globe libraries
      r.blocked.push(u.href); return route.abort('blockedbyclient');
    });
    const page = await ctx.newPage();
    page.on('pageerror', e => r.pageErrors.push(String(e)));
    page.on('console', m => { if (m.type() === 'error') r.consoleErrors.push(m.text()); });
    page.on('requestfailed', q => { const u = q.url(); if (!r.blocked.includes(u)) r.failed.push(`${u.slice(0, 120)} ${q.failure()?.errorText}`); });
    await page.goto(c.url, { waitUntil: 'load' });
    await page.waitForTimeout(3800);
    // the company page's two faces (Inter Tight since 2026-11-05; Metal Explorer has its own)
    r.fonts = await page.evaluate(() => ['16px "Inter Tight"', '16px "Martian Mono"'].map(f => document.fonts.check(f)));
    r.images = await page.evaluate(() => [...document.images].filter(i => i.loading !== 'lazy' || i.complete).map(i => i.naturalWidth > 0).reduce((a, ok) => (ok ? a.ok++ : a.broken++, a), { ok: 0, broken: 0 }));
    await page.screenshot({ path: `${out}/${c.id}-top.png` });
    if (c.maps) {
      // the Descent once the outline has drawn (js/archives.js: draw .5-.64, the sheet gone by .74, the camera from .72)
      await page.evaluate(() => { const t = document.querySelector('#fa .fa-track'), r = t.getBoundingClientRect(), y = r.top + scrollY + .78 * (r.height - innerHeight); if (window.aremcaLenis) window.aremcaLenis.scrollTo(y, { immediate: true, force: true }); else scrollTo(0, y); });
      await page.waitForTimeout(2500);
      const fr = await page.evaluate(() => { const r = document.querySelector('#fa .fa-frame').getBoundingClientRect(); return { x: r.left + 1, y: r.top + 1, width: r.width - 2, height: r.height - 2 }; });
      const hide = '.fa-caps,.fa-grat,.fa-tag,.fa-target,.fa-ticks,#hdr';
      const shot = async extra => (await page.screenshot({ clip: fr, style: `${hide}${extra}{visibility:hidden!important}` })).toString('base64');
      const bare = await shot(''), noZone = await shot(',.fa-zone');
      r.archives = await page.evaluate(async ([a, b]) => {
        // copper-hi #e5a16d and its blends with the ground; the sheet's red hatching (low green) does not pass
        const count = async png => {
          const img = new Image(); img.src = 'data:image/png;base64,' + png; await img.decode();
          const cv = document.createElement('canvas'); cv.width = img.width; cv.height = img.height; const x = cv.getContext('2d'); x.drawImage(img, 0, 0);
          const d = x.getImageData(0, 0, cv.width, cv.height).data; let copper = 0, n = 0;
          for (let i = 0; i < d.length; i += 4 * 3) { n++; if (d[i] > 170 && d[i] - d[i + 2] > 90 && d[i + 1] > 110 && d[i + 1] < 185) copper++; }
          return copper / n;
        };
        const sat = [...document.querySelectorAll('#fa .fa-sat img')].every(i => i.complete && i.naturalWidth > 0);
        const withZone = await count(a), without = await count(b);
        return { sat, copper: +(withZone - without).toFixed(4), background: +without.toFixed(4) };
      }, [bare, noZone]).catch(e => ({ error: String(e) }));
      await page.screenshot({ path: `${out}/${c.id}-archives.png` });
      await page.evaluate(() => document.getElementById('licences').scrollIntoView());
      r.mapReady = await page.waitForFunction(() => document.getElementById('lx').classList.contains('lx-named') && window.AremcaTerrain?.engine?.info().render.frame > 0, null, { timeout: 30000 }).then(() => true, () => false);
      await page.waitForTimeout(2600);
      await page.screenshot({ path: `${out}/${c.id}-licences.png` });
      // the priority-sites stage (hold .73), where the ground is in colour and the four sites are named
      await page.evaluate(() => { const r = document.getElementById('fz').getBoundingClientRect(); scrollTo(0, r.top + scrollY + .95 * (r.height - innerHeight)); }); // the priority-sites hold (js/funnel.js HOLD[2]; .73 before the value stage was removed, 2026-10-30)
      await page.waitForTimeout(2500);
      const frame = await page.evaluate(() => { const fz = document.getElementById('fz'), f = fz.querySelector('.fz-frame').getBoundingClientRect();
        return fz.classList.contains('fz-on') ? { x: f.left, y: f.top, width: f.width, height: f.height } : null; });
      if (!frame) r.funnel = { on: false };
      else {
        const png = (await page.screenshot({ clip: frame, style: '.fz-ui,.fz-sites,#hdr{visibility:hidden!important}' })).toString('base64');
        r.funnel = await page.evaluate(async png => {
          const img = new Image(); img.src = 'data:image/png;base64,' + png; await img.decode();
          const cv = document.createElement('canvas'); cv.width = img.width; cv.height = img.height; const x = cv.getContext('2d'); x.drawImage(img, 0, 0);
          const d = x.getImageData(0, 0, cv.width, cv.height).data; let copper = 0, n = 0;
          for (let i = 0; i < d.length; i += 4 * 3) { n++; if (d[i] > 150 && d[i] - d[i + 2] > 70) copper++; }
          return { on: true, copper: +(copper / n).toFixed(4), names: [...document.querySelectorAll('#fz .fz-sites li')].map(li => +getComputedStyle(li).opacity) };
        }, png).catch(e => ({ error: String(e) }));
      }
      await page.screenshot({ path: `${out}/${c.id}-funnel.png` });
    }
    await ctx.close();
    r.passed = !r.pageErrors.length && !r.consoleErrors.length && !r.failed.length && !(c.offline && r.blocked.length) && (!c.maps || r.mapReady) && r.fonts.every(Boolean)
      // four copper pins (a dot and a ring each, about 160px) in the frame: well over .05% of it is copper
      && (!c.maps || (r.funnel?.on && r.funnel.copper > .0005 && r.funnel.names.every(o => o > .99)))
      && (!c.maps || (r.archives?.sat && r.archives.copper > .0005));
    console.log(c.id, JSON.stringify({ passed: r.passed, mapReady: r.mapReady, archives: r.archives, funnel: r.funnel, fonts: r.fonts, images: r.images, pageErrors: r.pageErrors.length, consoleErrors: r.consoleErrors.length, failed: r.failed.length, blocked: r.blocked.length }));
  }
} finally { await browser.close(); }
log.passed = log.cases.every(c => c.passed);
await writeFile(`${out}/log.json`, JSON.stringify(log, null, 1));
console.log(log.passed ? 'PASS' : 'FAIL');
process.exitCode = log.passed ? 0 : 1;
