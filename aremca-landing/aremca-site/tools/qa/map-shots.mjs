// Screenshots of the page's three scroll scenes for review, at 1440x900, 1920x1080, 768x1024 and 390x844 (2x):
//   - licences: the map settled after its entrance, then each of the four licences selected in turn (its button
//     pressed, checked here), then the country again;
//   - funnel: the traction section entering (p .05) and at each stage's settled moment (p .27, .49, .73, .97);
//   - about: the cross-section's beats (surface, descent, contact, section; cycle 10), or, in a build before cycle 10,
//     the plate. The section beat is saved as "about" too, so the comparison pairs it with the old plate.
// With --compare, the same shots of a second build (the one before the redesign), and for every shot both builds
// have, a side-by-side image (before left, after right) composed in the same browser.
// --gpu draws WebGL on this machine's GPU (ANGLE Metal, macOS), which is what a visitor with a GPU sees; without it
// SwiftShader draws, and js/terrain.js lowers its resolution for software WebGL. One browser launch.
//
// Usage: node tools/qa/map-shots.mjs --url http://127.0.0.1:4317/ [--compare http://127.0.0.1:4318/ --compare-label "Before (9e62985)"]
//        [--gpu] [--widths 1440,390] --out <dir>
import { createRequire } from 'node:module';
import { mkdir, writeFile } from 'node:fs/promises';
import { resolve } from 'node:path';
const require = createRequire(resolve('tooling/visual-qa/package.json'));
const { chromium } = require('playwright');

const args = Object.fromEntries(process.argv.slice(2).reduce((a, v, i, all) => {
  if (v.startsWith('--')) a.push([v.slice(2), all[i + 1] && !all[i + 1].startsWith('--') ? all[i + 1] : true]);
  return a;
}, []));
const out = resolve(args.out || 'studio/evidence/map-shots');
await mkdir(out, { recursive: true });
const builds = [['after', args.url || 'http://127.0.0.1:4317/'], ...(args.compare ? [['before', args.compare]] : [])];
const VIEWPORTS = [[1440, 900, 1], [1920, 1080, 1], [768, 1024, 1], [390, 844, 2]].filter(([w]) => !args.widths || String(args.widths).split(',').includes(String(w)));
const STAGES = [['funnel-0-entry', .05], ['funnel-1-174', .27], ['funnel-2-19', .49], ['funnel-3-4', .73], ['funnel-4-100m', .97]];
const shots = {}; // name -> { before, after } png buffers
const errors = [];
const label = args['compare-label'] || 'Before';

const browser = await chromium.launch(args.gpu ? { args: ['--use-angle=metal', '--enable-gpu', '--ignore-gpu-blocklist'] } : {});
try {
  for (const [tag, url] of builds) for (const [w, h, dpr] of VIEWPORTS) {
    const ctx = await browser.newContext({ viewport: { width: w, height: h }, deviceScaleFactor: dpr, isMobile: w < 600, hasTouch: w < 600 });
    await ctx.addInitScript(() => { try { sessionStorage.setItem('aremca-intro', '1'); } catch (e) {} });
    const page = await ctx.newPage();
    page.on('pageerror', e => errors.push(`${tag} ${w}: ${e.message}`));
    await page.goto(url, { waitUntil: 'load' });
    const shot = async name => {
      const png = await page.screenshot();
      await writeFile(`${out}/${tag}-${w}-${name}.png`, png);
      (shots[`${w}-${name}`] ||= {})[tag] = png;
    };
    const scrollTo = y => page.evaluate(y => { (window.lenis && window.lenis.scrollTo) ? window.lenis.scrollTo(y, { immediate: true }) : window.scrollTo(0, y); window.scrollTo(0, y); }, y);
    // licences: the section's top at the top of the window, settled
    const lic = await page.evaluate(() => { const e = document.getElementById('licences'); return e.getBoundingClientRect().top + scrollY; });
    await scrollTo(lic); await page.waitForTimeout(5500);
    await shot('licences');
    const ids = await page.evaluate(() => [...document.querySelectorAll('button.site')].map(b => b.dataset.marker));
    for (const id of ids) {
      await page.locator(`button.site[data-marker="${id}"]`).click(); await page.waitForTimeout(3200);
      const pressed = await page.evaluate(id => [...document.querySelectorAll('button.site')].filter(b => b.getAttribute('aria-pressed') === 'true').map(b => b.dataset.marker), id);
      if (pressed.length !== 1 || pressed[0] !== id) errors.push(`${tag} ${w}: ${id} selected, pressed: ${pressed.join(',') || 'none'}`);
      await shot(`licences-${id}`);
    }
    await page.locator(`button.site[data-marker="${ids[ids.length - 1]}"]`).click(); await page.waitForTimeout(3200);
    await shot('licences-country');
    // the funnel's stages
    const fz = await page.evaluate(() => { const e = document.getElementById('fz'); return e ? { top: e.getBoundingClientRect().top + scrollY, h: e.offsetHeight } : null; });
    if (fz) for (const [name, p] of STAGES) {
      await scrollTo(fz.top + p * Math.max(0, fz.h - h)); await page.waitForTimeout(2600);
      await shot(name);
    }
    // the About section: the cross-section's beats, or the old plate
    const geo = await page.evaluate(() => { const e = document.getElementById('geo'); return e ? { top: e.getBoundingClientRect().top + scrollY, h: e.offsetHeight } : null; });
    if (geo) {
      for (const [name, p] of [['about-0-surface', 0], ['about-1-descent', .36], ['about-2-contact', .62], ['about-3-section', 1]]) {
        await scrollTo(geo.top + p * Math.max(0, geo.h - h)); await page.waitForTimeout(3000);
        await shot(name);
      }
      await shot('about');
    } else {
      const plate = await page.evaluate(() => { const e = document.querySelector('#about img'); if (!e) return null; const r = e.getBoundingClientRect(); return r.top + scrollY + r.height / 2; });
      if (plate != null) { await scrollTo(plate - h / 2); await page.waitForTimeout(1500); await shot('about'); }
    }
    await ctx.close();
  }
  // side by side, before left and after right, each scaled to at most 960 px wide
  if (args.compare) {
    const page = await (await browser.newContext({ viewport: { width: 400, height: 300 } })).newPage();
    for (const [name, pair] of Object.entries(shots)) {
      if (!pair.before || !pair.after) continue;
      const data = await page.evaluate(async ([a, b, label]) => {
        const load = s => { const i = new Image(); i.src = 'data:image/png;base64,' + s; return i.decode().then(() => i); };
        const [ib, ia] = await Promise.all([load(a), load(b)]);
        const k = Math.min(1, 960 / ia.width), w = Math.round(ia.width * k), h = Math.round(ia.height * k), pad = 16, top = 44;
        const c = document.createElement('canvas'); c.width = w * 2 + pad * 3; c.height = h + top + pad;
        const x = c.getContext('2d'); x.fillStyle = '#0b1220'; x.fillRect(0, 0, c.width, c.height);
        x.drawImage(ib, pad, top, w, h); x.drawImage(ia, pad * 2 + w, top, w, h);
        x.fillStyle = '#e8edf2'; x.font = '600 18px system-ui, sans-serif';
        x.fillText(label, pad, 30); x.fillText('After', pad * 2 + w, 30);
        return c.toDataURL('image/png').split(',')[1];
      }, [pair.before.toString('base64'), pair.after.toString('base64'), label]);
      await writeFile(`${out}/compare-${name}.png`, Buffer.from(data, 'base64'));
    }
  }
} finally { await browser.close(); }
console.log(`${Object.keys(shots).length} shots per build in ${out}`, errors.length ? `\npage errors:\n${errors.join('\n')}` : '');
if (errors.length) process.exitCode = 1;
