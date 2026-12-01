// Evidence for the manual accessibility review: keyboard order, visible focus, zoom/reflow and reduced motion.
// The screenshots still need a person (or reviewer agent) to look at them; this only gathers them in one launch.
//
// Usage: node tools/qa/manual-checks.mjs --url http://127.0.0.1:4317/ --out studio/evidence/cycle-1/manual
// Writes focus-NN.png (keyboard walk), zoom-*.png, reduced-*.png and manual.json.
import { createRequire } from 'node:module';
import { mkdir, writeFile } from 'node:fs/promises';
import { resolve } from 'node:path';
const require = createRequire(resolve('tooling/visual-qa/package.json'));
const { chromium } = require('playwright');

const args = Object.fromEntries(process.argv.slice(2).reduce((a, v, i, all) => {
  if (v.startsWith('--')) a.push([v.slice(2), all[i + 1] && !all[i + 1].startsWith('--') ? all[i + 1] : true]);
  return a;
}, []));
const url = args.url || 'http://127.0.0.1:4317/';
const out = resolve(args.out || 'studio/evidence/manual');
await mkdir(out, { recursive: true });
const result = {};
const browser = await chromium.launch();
try {
  // keyboard: walk the tab order, record each stop, whether a focus outline is drawn, and whether the control is the
  // topmost element at its centre (WCAG 2.4.11: focus not obscured, e.g. by the sticky contact layer or the header)
  {
    const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 }, reducedMotion: 'no-preference' });
    const page = await ctx.newPage();
    await page.goto(url, { waitUntil: 'load' });
    await page.waitForTimeout(3500);
    const stops = [];
    for (let i = 0; i < 40; i++) {
      await page.keyboard.press('Tab');
      await page.waitForTimeout(i < 3 ? 250 : 200);
      const s = await page.evaluate(() => {
        const e = document.activeElement; if (!e || e === document.body) return null;
        const cs = getComputedStyle(e), r = e.getBoundingClientRect();
        return { tag: e.tagName, text: (e.getAttribute('aria-label') || e.textContent || '').trim().replace(/\s+/g, ' ').slice(0, 40), href: e.getAttribute('href'),
          outline: `${cs.outlineStyle} ${cs.outlineWidth} ${cs.outlineColor}`, inView: r.bottom > 0 && r.top < innerHeight && r.width > 0,
          unobscured: (h => !!h && (h === e || e.contains(h)))(document.elementFromPoint(r.left + r.width / 2, r.top + r.height / 2)) };
      });
      if (!s) break;
      stops.push(s);
      if ([0, 1, 8, 9, 12, 16].includes(i)) await page.screenshot({ path: `${out}/focus-${String(i).padStart(2, '0')}.png` });
      if (stops.length > 1 && s.href === stops[0].href && s.text === stops[0].text) break;
    }
    // skip link moves focus into the content
    await page.goto(url, { waitUntil: 'load' }); await page.waitForTimeout(1500);
    await page.keyboard.press('Tab'); await page.keyboard.press('Enter'); await page.waitForTimeout(1800);
    result.keyboard = { stops, afterSkip: await page.evaluate(() => ({ active: document.activeElement?.id || document.activeElement?.tagName, scrollY: Math.round(scrollY) })) };
    await ctx.close();
  }
  // zoom: 200% text zoom equals a half-width viewport at 2x; reflow is checked at 320 CSS px
  result.zoom = {};
  for (const [name, w, h, dpr] of [['200pct', 720, 450, 2], ['reflow-320', 320, 640, 1]]) {
    const ctx = await browser.newContext({ viewport: { width: w, height: h }, deviceScaleFactor: dpr, reducedMotion: 'reduce' });
    const page = await ctx.newPage();
    await page.goto(url, { waitUntil: 'load' }); await page.waitForTimeout(1500);
    result.zoom[name] = await page.evaluate(() => ({ scrollWidth: document.documentElement.scrollWidth, innerWidth,
      clipped: [...document.querySelectorAll('h1,h2,h3,p,dd,dt,a,button')].filter(e => e.scrollWidth > e.clientWidth + 2 && getComputedStyle(e).overflow !== 'visible').map(e => e.tagName + ' ' + e.textContent.trim().slice(0, 30)).slice(0, 10) }));
    await page.screenshot({ path: `${out}/zoom-${name}.png` });
    await page.evaluate(() => document.querySelector('#traction').scrollIntoView());
    await page.waitForTimeout(400);
    await page.screenshot({ path: `${out}/zoom-${name}-traction.png` });
    await ctx.close();
  }
  // reduced motion: no intro, no smooth scroll, no pins; every revealed element is at full opacity
  {
    const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 }, reducedMotion: 'reduce' });
    const page = await ctx.newPage();
    await page.goto(url, { waitUntil: 'load' }); await page.waitForTimeout(1500);
    result.reducedMotion = await page.evaluate(() => ({
      htmlClass: document.documentElement.className,
      introVisible: !!document.querySelector('#intro') && getComputedStyle(document.querySelector('#intro')).display !== 'none' && getComputedStyle(document.querySelector('#intro')).visibility !== 'hidden',
      pinSpacers: document.querySelectorAll('.pin-spacer').length,
      // text hidden from assistive technology too (the maps' pin and site names, which the lists repeat, and place names) is decoration
      hiddenText: [...document.querySelectorAll('main h1,main h2,main h3,main p,main dd,main li')].filter(e => +getComputedStyle(e).opacity < 1 && !e.closest('[aria-hidden="true"]')).length,
      countsFinal: [...document.querySelectorAll('[data-count]')].map(e => e.textContent.trim()),
    }));
    for (const id of ['about', 'platform', 'traction']) {
      await page.evaluate(i => document.getElementById(i).scrollIntoView(), id);
      await page.waitForTimeout(300);
      await page.screenshot({ path: `${out}/reduced-${id}.png` });
    }
    await ctx.close();
  }
  // motion: the scroll-linked layer is active and pins exist on wide screens
  {
    const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 }, reducedMotion: 'no-preference' });
    const page = await ctx.newPage();
    await page.goto(url, { waitUntil: 'load' }); await page.waitForTimeout(3500);
    result.motion = await page.evaluate(() => ({ htmlClass: document.documentElement.className, pinSpacers: document.querySelectorAll('.pin-spacer').length,
      triggers: window.ScrollTrigger ? ScrollTrigger.getAll().length : 0 }));
    await ctx.close();
  }
} finally { await browser.close(); }
await writeFile(`${out}/manual.json`, JSON.stringify(result, null, 2));
console.log(JSON.stringify({ stops: result.keyboard.stops.length, obscured: result.keyboard.stops.filter(s => !s.unobscured || !s.inView).map(s => s.text), afterSkip: result.keyboard.afterSkip, zoom: result.zoom, reduced: result.reducedMotion, motion: result.motion }, null, 1));
