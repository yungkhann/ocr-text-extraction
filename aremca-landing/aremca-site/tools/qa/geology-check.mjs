// Checks the About cross-section (js/geology.js) in a browser, one launch:
//   - tiers: motion and reduced motion run the sticky stage (reduced motion stepped); no JS, a window under 420px tall,
//     and a narrow one with under 200px above the captions (720x450 at 2x, 800x500, 600x480), give the static layout:
//     the still, its names inside it, the About text and all three captions; so does a
//     fallback after drawing (the context lost at 1920, a phone turned short), with no name the drawing placed left;
//     the still's names, at six widths, sit on neither the surface band, the drill hole nor each other;
//   - on narrow screens, every 2% of the track from caption 01, no name is shown under a caption (passing or settled),
//     and the settled section names the skarn and the granite above its caption;
//   - at each beat's settled moment (surface, descent, contact, section; found through the page's own warp, as the
//     captions share one sticky slot since 2026-10-30) the drawing is not blank, the visible names
//     are inside the stage and clear of each other, the About text and the captions keep 4.5:1 (large text 3:1)
//     over what is actually behind them (pixels sampled from a screenshot taken without the text), and the names keep
//     4.5:1 against the drawing with their halos (a screenshot with the glyphs made transparent and the halos kept);
//   - reduced motion: two scroll positions inside one beat draw the same frame;
//   - the scale is never covered: every 2.5% of the track the scale must be the top element at its centre,
//     so nothing, transparent or not, is layered over it (the captions pass under it);
//   - the About text on clear ground while any of it is on screen: every 2% of the track from the top, the drawing
//     settled each time, no rock behind any of it (from a screenshot taken without the text), moving and stepped, in
//     short windows (laptops), the audited sizes and phones; at the top the text keeps its contrast;
//   - performance: no WebGL draw call while the page rests, none while the visitor scrolls elsewhere, and the context
//     is released (GPU memory freed) once the section is far away; it is never alive together with the licences map's
//     terrain context (sampled every third of a screen from the top to the funnel), and it is rebuilt on return; frame timing while a wheel scrolls through it,
//     next to the platform's pinned scene as a baseline (headless Chromium renders WebGL in software, so absolute
//     numbers are pessimistic);
//   - no page errors.
// Viewports: 1920x1080, 1440x900, 768x1024, 375x812, and for the About text also 1366x768, 1280x720, 1536x864, 960x540,
// 1024x500, 880x560, 800x600, 390x844 and 360x640; screenshots of every beat are saved.
//
// Usage: node tools/qa/geology-check.mjs --url http://127.0.0.1:4317/ [--out studio/evidence/cycle-N/geology]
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
const out = resolve(args.out || 'studio/evidence/geology');
await mkdir(out, { recursive: true });
const BEATS = [['surface', 0], ['descent', .36], ['contact', .62], ['section', 1]];
const report = { url, cases: [], failing: [] };
const fail = (what, detail) => report.failing.push({ what, detail });

// counts WebGL draw calls, so idle and far-away frames can be checked
const COUNT_DRAWS = () => {
  window.__draws = 0;
  const p = WebGLRenderingContext.prototype, f = p.drawArrays;
  p.drawArrays = function (...a) { window.__draws++; return f.apply(this, a); };
};
// runs in the page: the text to test for contrast, and the visible names
function readStage() {
  const geo = document.getElementById('geo'), st = geo.querySelector('.geo-stage').getBoundingClientRect();
  const text = [];
  for (const el of geo.querySelectorAll('.about-text .kicker, .about-text .h2, .fill .w, .sign, .geo-card .geo-i, .geo-card .geo-h, .geo-card p, .geo-meta')) {
    const r = el.getBoundingClientRect(), cs = getComputedStyle(el);
    if (!r.width || !r.height || r.top < 0 || r.bottom > innerHeight || r.left < 0 || r.right > innerWidth) continue;
    text.push({ sel: el.className || el.tagName, color: cs.color, size: parseFloat(cs.fontSize), weight: +cs.fontWeight, box: [r.left, r.top, r.width, r.height] });
  }
  const labels = [...geo.querySelectorAll('.geo-labels li')].map(li => { const r = li.getBoundingClientRect(), cs = getComputedStyle(li); return { name: li.textContent, x: r.left - st.left, y: r.top - st.top, w: r.width, h: r.height, o: +cs.opacity, color: cs.color, size: parseFloat(cs.fontSize), weight: +cs.fontWeight, box: [r.left, r.top, r.width, r.height] }; }).filter(l => l.o > .5);
  return { on: geo.classList.contains('geo-on'), stepped: geo.classList.contains('geo-stepped'), gl: geo.dataset.gl || '', w: st.width, h: st.height, text, labels };
}
// runs in a blank page: decode a screenshot, measure text boxes against the pixels behind them, and how much is drawn
async function measure({ png, text }) {
  const img = new Image(); img.src = 'data:image/png;base64,' + png; await img.decode();
  const c = document.createElement('canvas'); c.width = img.width; c.height = img.height;
  const x = c.getContext('2d'); x.drawImage(img, 0, 0);
  const lin = v => { v /= 255; return v <= .03928 ? v / 12.92 : Math.pow((v + .055) / 1.055, 2.4); };
  const L = (r, g, b) => .2126 * lin(r) + .7152 * lin(g) + .0722 * lin(b);
  const all = x.getImageData(0, 0, c.width, c.height).data; let lit = 0, n = 0;
  for (let i = 0; i < all.length; i += 4 * 11) { n++; if (Math.abs(all[i] - 6) + Math.abs(all[i + 1] - 20) + Math.abs(all[i + 2] - 51) > 40) lit++; }
  return { drawn: +(lit / n).toFixed(3), text: text.map(t => {
    const [r, g, b] = t.color.match(/\d+(\.\d+)?/g).map(Number), lt = L(r, g, b);
    const [bx, by, bw, bh] = t.box.map(Math.round);
    const d = x.getImageData(Math.max(0, bx), Math.max(0, by), Math.max(1, Math.min(bw, c.width - bx)), Math.max(1, Math.min(bh, c.height - by))).data;
    const ratios = [];
    for (let i = 0; i < d.length; i += 4 * 3) { const lb = L(d[i], d[i + 1], d[i + 2]); ratios.push((Math.max(lt, lb) + .05) / (Math.min(lt, lb) + .05)); }
    ratios.sort((a, b) => a - b);
    const large = t.size >= 24 || (t.size >= 18.66 && t.weight >= 700);
    return { sel: t.sel, p5: +ratios[Math.floor(ratios.length * .05)].toFixed(2), need: large ? 3 : 4.5 };
  }) };
}
// the text hidden, its own grounds kept (the scale's chip, the target name's tag)
const HIDE = '.geo-flow,#hdr,.geo-labels li:not(.geo-cu),.geo-scale i{visibility:hidden!important}.geo-meta,.geo-meta *,.geo-cu{color:transparent!important}';
const HALOS = '*{transition:none!important}.geo-flow,#hdr,.geo-meta{visibility:hidden!important}.geo-labels li{color:transparent!important}';
const overlap = (a, b) => !(a.x + a.w <= b.x || b.x + b.w <= a.x || a.y + a.h <= b.y || b.y + b.h <= a.y);
// runs in the page: is the scale the top element at its centre (the layer holding it ignores the pointer, so it is
// given the pointer for the test)
function scaleOnTop() {
  const n = document.querySelector('.geo-scale'), m = n.closest('.geo-meta'), r = n.getBoundingClientRect();
  m.style.pointerEvents = 'auto';
  const hit = document.elementFromPoint(r.left + r.width / 2, r.top + r.height / 2);
  m.style.pointerEvents = '';
  return !!hit && m.contains(hit);
}
// runs in a blank page: the share of drawn (not night-ground) pixels inside a box of a screenshot
async function drawnIn({ png, box, k = 1 }) {
  const img = new Image(); img.src = 'data:image/png;base64,' + png; await img.decode();
  const c = document.createElement('canvas'); c.width = img.width; c.height = img.height;
  const x = c.getContext('2d'); x.drawImage(img, 0, 0);
  // kept inside the image: pixels past its edge read as transparent black, which would count as drawn
  const bx = Math.max(0, Math.round(box[0] * k)), by = Math.max(0, Math.round(box[1] * k));
  const bw = Math.min(Math.round(box[2] * k), img.width - bx), bh = Math.min(Math.round(box[3] * k), img.height - by);
  const d = x.getImageData(bx, by, Math.max(1, bw), Math.max(1, bh)).data; let lit = 0, n = 0;
  for (let i = 0; i < d.length; i += 4 * 2) { n++; if (Math.abs(d[i] - 6) + Math.abs(d[i + 1] - 20) + Math.abs(d[i + 2] - 51) > 40) lit++; }
  return +(lit / n).toFixed(4);
}

const browser = await chromium.launch({ args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader'] });
try {
  const helper = await browser.newPage();
  for (const [w, h] of [[1920, 1080], [1440, 900], [768, 1024], [375, 812]]) for (const tier of ['motion', 'reduce', 'nojs']) {
    if (tier !== 'motion' && ![1440, 375].includes(w)) continue;
    const id = `${w}x${h}-${tier}`, c = { id, beats: [], errors: [] };
    report.cases.push(c);
    const ctx = await browser.newContext({ viewport: { width: w, height: h }, deviceScaleFactor: 1, reducedMotion: tier === 'reduce' ? 'reduce' : 'no-preference', hasTouch: w < 800, isMobile: w < 500, javaScriptEnabled: tier !== 'nojs' });
    await ctx.addInitScript(COUNT_DRAWS);
    // full resolution in software WebGL, so the screenshots show what a GPU draws
    await ctx.addInitScript(() => { window.AremcaGeologyOptions = { fullResolution: true }; });
    const page = await ctx.newPage();
    page.on('pageerror', e => c.errors.push(String(e)));
    page.on('console', m => { if (m.type() === 'error') c.errors.push(m.text()); });
    await page.goto(url, { waitUntil: 'load' });
    if (tier !== 'nojs') await page.waitForFunction(() => !document.getElementById('intro'), null, { timeout: 15000 }).catch(() => {});
    const geo = await page.evaluate(() => { const r = document.getElementById('geo').getBoundingClientRect(); return { top: r.top + scrollY, h: r.height }; });
    if (tier === 'nojs') {
      await page.evaluate(t => scrollTo(0, t), geo.top); await page.waitForTimeout(300);
      const st = await page.evaluate(() => {
        const img = document.querySelector('.geo-still'), r = img.getBoundingClientRect();
        const labels = [...document.querySelectorAll('.geo-labels li')].filter(li => getComputedStyle(li).display !== 'none').map(li => { const b = li.getBoundingClientRect(); return { name: li.textContent, inside: b.left >= r.left - 1 && b.right <= r.right + 1 && b.top >= r.top - 1 && b.bottom <= r.bottom + 1, x: b.left, y: b.top, w: b.width, h: b.height }; });
        return { still: r.height, loaded: img.complete && img.naturalWidth > 0, captions: [...document.querySelectorAll('.geo-card')].map(p => p.getBoundingClientRect().height > 0), labels };
      });
      await page.waitForFunction(() => { const i = document.querySelector('.geo-still'); return i.complete && i.naturalWidth > 0; }, null, { timeout: 10000 }).catch(() => {});
      c.static = st;
      if (!(st.still > 100) || !st.captions.every(Boolean)) fail(`${id} static layout`, st);
      for (const l of st.labels) if (!l.inside) fail(`${id}: ${l.name} outside the still`, l);
      for (let i = 0; i < st.labels.length; i++) for (let j = i + 1; j < st.labels.length; j++) if (overlap(st.labels[i], st.labels[j])) fail(`${id}: ${st.labels[i].name} overlaps ${st.labels[j].name}`, null);
      await page.screenshot({ path: `${out}/${id}.png`, fullPage: false });
      await ctx.close(); continue;
    }
    const first = await page.evaluate(readStage);
    if (!first.on || first.stepped !== (tier === 'reduce')) { fail(`${id} tier`, first); await ctx.close(); continue; }
    // the beats are points in the score; the page reads its track through where the captions actually are (the warp
    // in js/geology.js, its anchors in data-hold, data-c1 and data-c2), so each is found on the track through it
    const W = await page.evaluate(() => { const g = document.getElementById('geo').dataset; return { h0: +g.hold, c1: +g.c1, c2: +g.c2 }; });
    const unwarp = q => q >= 2 / 3 ? W.c2 + (q - 2 / 3) * 3 * (1 - W.c2) : q >= 1 / 3 ? W.c1 + (q - 1 / 3) * 3 * (W.c2 - W.c1) : q <= .05 ? q / .05 * W.h0 : W.h0 + (q - .05) / (1 / 3 - .05) * (W.c1 - W.h0);
    c.warp = W;
    for (const [name, q] of BEATS) {
      const p = unwarp(q);
      await page.evaluate(y => scrollTo(0, y), Math.round(geo.top + p * (geo.h - h)));
      await page.waitForTimeout(tier === 'reduce' ? 1500 : 2600);
      const S = await page.evaluate(readStage), b = { beat: name, file: `${id}-${name}.png` };
      await page.screenshot({ path: `${out}/${b.file}` });
      const bare = (await page.screenshot({ style: HIDE })).toString('base64');
      const m = await helper.evaluate(measure, { png: bare, text: S.text });
      b.drawn = m.drawn; b.contrast = m.text; b.labels = S.labels.map(l => l.name);
      if (m.drawn < .03) fail(`${id} ${name}: the section looks blank`, m.drawn);
      for (const t of m.text) if (t.p5 < t.need) fail(`${id} ${name}: ${t.sel} at ${t.p5}:1`, t);
      const shown = S.labels.filter(l => l.o > .95).map(l => ({ sel: l.name, color: l.color, size: l.size, weight: l.weight, box: l.box }));
      if (shown.length) {
        const halos = (await page.screenshot({ style: HALOS })).toString('base64');
        b.names = (await helper.evaluate(measure, { png: halos, text: shown })).text;
        for (const t of b.names) if (t.p5 < t.need) fail(`${id} ${name}: name ${t.sel} at ${t.p5}:1 against its halo`, t);
      }
      for (const l of S.labels) if (l.x < -1 || l.y < -1 || l.x + l.w > S.w + 1 || l.y + l.h > S.h + 1) fail(`${id} ${name}: ${l.name} outside the stage`, l);
      for (let i = 0; i < S.labels.length; i++) for (let j = i + 1; j < S.labels.length; j++) if (overlap(S.labels[i], S.labels[j])) fail(`${id} ${name}: ${S.labels[i].name} overlaps ${S.labels[j].name}`, null);
      if (tier === 'reduce' && q > 0 && q < 1) {
        await page.evaluate(y => scrollTo(0, y), Math.round(geo.top + unwarp(q + .05) * (geo.h - h))); await page.waitForTimeout(1500);
        b.sameFrame = (await page.screenshot({ style: HIDE })).toString('base64') === bare;
        if (!b.sameFrame) fail(`${id} ${name}: the drawing changed within a beat under reduced motion`, null);
      }
      c.beats.push(b);
    }
    // the scale above the passing captions, through the whole track
    c.scaleCovered = [];
    for (let p = 0; p <= 1.0001; p += .025) {
      await page.evaluate(y => scrollTo(0, y), Math.round(geo.top + p * (geo.h - h))); await page.waitForTimeout(60);
      if (!(await page.evaluate(scaleOnTop))) c.scaleCovered.push(+p.toFixed(3));
    }
    if (c.scaleCovered.length) fail(`${id}: the scale is covered at ${c.scaleCovered.length} of 41 positions`, c.scaleCovered);
    await page.waitForTimeout(3000);    // the drawing's short follow settles before the page is called at rest
    if (tier === 'motion') {
      // at rest: no draw calls
      const d0 = await page.evaluate(() => window.__draws); await page.waitForTimeout(1500);
      c.idleDraws = await page.evaluate(() => window.__draws) - d0;
      if (c.idleDraws) fail(`${id}: ${c.idleDraws} draws while the page rests`, null);
      // scrolling elsewhere (management, then contact): no draws, and the context is released
      const far = await page.evaluate(() => { const r = document.getElementById('management').getBoundingClientRect(); return r.top + scrollY; });
      await page.evaluate(y => scrollTo(0, y), far); await page.waitForTimeout(800);
      const d1 = await page.evaluate(() => window.__draws);
      for (let i = 0; i < 6; i++) { await page.evaluate(() => scrollBy(0, 160)); await page.waitForTimeout(120); }
      c.farDraws = await page.evaluate(() => window.__draws) - d1;
      c.glFar = await page.evaluate(() => document.getElementById('geo').dataset.gl);
      if (c.farDraws) fail(`${id}: ${c.farDraws} draws while scrolling far from the section`, null);
      if (c.glFar !== 'off') fail(`${id}: the WebGL context is kept far from the section`, c.glFar);
      const end = await page.evaluate(() => { const r = document.getElementById('fz').getBoundingClientRect(); return r.bottom + scrollY; });
      await page.evaluate(() => scrollTo(0, 0)); await page.waitForTimeout(600);
      c.bothContextsAt = [];
      for (let y = 0; y < end; y += Math.round(h / 3)) {
        await page.evaluate(y => scrollTo(0, y), y); await page.waitForTimeout(150);
        if (await page.evaluate(() => document.getElementById('geo').dataset.gl === 'on' && !!(window.AremcaTerrain && window.AremcaTerrain.engine))) c.bothContextsAt.push(y);
      }
      if (c.bothContextsAt.length) fail(`${id}: the section and the licences map hold two WebGL contexts`, c.bothContextsAt);
      await page.evaluate(y => scrollTo(0, y), Math.round(geo.top + .62 * (geo.h - h))); await page.waitForTimeout(2000);
      c.rebuilt = await page.evaluate(() => document.getElementById('geo').dataset.gl);
      if (c.rebuilt !== 'on') fail(`${id}: the context was not rebuilt on return`, c.rebuilt);
      if (w >= 1440) {
        // timed at the resolution a visitor without a GPU gets (software WebGL is drawn at half resolution)
        await ctx.close();
        const tctx = await browser.newContext({ viewport: { width: w, height: h }, deviceScaleFactor: 1 });
        const tp = await tctx.newPage();
        await tp.goto(url, { waitUntil: 'load' });
        await tp.waitForFunction(() => !document.getElementById('intro'), null, { timeout: 15000 }).catch(() => {});
        const page = tp;
        const timing = async sel => {
          const g = await page.evaluate(sel => { const r = document.querySelector(sel).getBoundingClientRect(); return { top: r.top + scrollY, h: r.height }; }, sel);
          await page.evaluate(t => scrollTo(0, t), g.top - h); await page.waitForTimeout(1500);
          await page.mouse.move(w / 2, h / 2);
          await page.evaluate(() => { window.__ft = []; window.__run = true; let last = performance.now(); const tick = t => { window.__ft.push(t - last); last = t; if (window.__run) requestAnimationFrame(tick); }; requestAnimationFrame(tick); });
          const n = Math.ceil((g.h + h) / 120);
          for (let i = 0; i < n; i++) { await page.mouse.wheel(0, 120); await page.waitForTimeout(16); }
          await page.waitForTimeout(1200);
          const ft = await page.evaluate(() => { window.__run = false; return window.__ft.slice(2); });
          ft.sort((a, b) => a - b);
          return { count: ft.length, over25ms: +(ft.filter(v => v > 25).length / ft.length).toFixed(3), p95: +ft[Math.floor(ft.length * .95)].toFixed(1), worst: +ft[ft.length - 1].toFixed(1) };
        };
        c.frames = await timing('#geo');
        c.baselinePlatform = await timing('#platform');
        await tctx.close();
      }
    }
    if (c.errors.length) fail(`${id} page errors`, c.errors);
    await ctx.close().catch(() => {});
    console.log(id, JSON.stringify({ drawn: c.beats.map(b => b.drawn), idle: c.idleDraws, far: c.farDraws, gl: c.glFar, both: c.bothContextsAt, rebuilt: c.rebuilt, frames: c.frames || null, baseline: c.baselinePlatform || null }));
  }
  // the About text on clear ground for as long as any of it is on screen: from the top of the track (where the About
  // link and the skip link land), every 2% of the track, the drawing settled each time, in short windows (laptops,
  // 200% zoom of 1440x900), the audited sizes and phones, moving and stepped (reduced motion, and the lite tier)
  const TEXT = [[1920, 1080, 1, 'motion'], [1440, 900, 1, 'motion'], [1366, 768, 1, 'motion'], [1280, 720, 1, 'motion'],
    [1536, 864, 1, 'motion'], [960, 540, 1, 'motion'], [1024, 500, 1, 'motion'], [880, 560, 1, 'motion'], [800, 600, 1, 'motion'],
    [768, 1024, 1, 'motion'], [390, 844, 1, 'motion'], [360, 640, 1, 'motion'], [1920, 1080, 1, 'reduce'], [1440, 900, 1, 'reduce'],
    [1280, 720, 1, 'reduce'], [960, 540, 1, 'reduce'], [880, 560, 1, 'reduce'], [768, 1024, 1, 'reduce'], [390, 844, 1, 'reduce'],
    [360, 640, 1, 'reduce']];
  for (const [w, h, dpr, tier] of TEXT) {
    const id = `${w}x${h}${dpr > 1 ? '@2' : ''}-${tier}-text`, c = { id, samples: [], errors: [] };
    report.cases.push(c);
    const ctx = await browser.newContext({ viewport: { width: w, height: h }, deviceScaleFactor: dpr, reducedMotion: tier === 'reduce' ? 'reduce' : 'no-preference', hasTouch: w < 800, isMobile: w < 500 });
    await ctx.addInitScript(() => { window.AremcaGeologyOptions = { fullResolution: true }; });
    const page = await ctx.newPage();
    page.on('pageerror', e => c.errors.push(String(e)));
    await page.goto(url, { waitUntil: 'load' });
    await page.waitForFunction(() => !document.getElementById('intro'), null, { timeout: 15000 }).catch(() => {});
    const g = await page.evaluate(() => { const r = document.getElementById('geo').getBoundingClientRect(); return { top: r.top + scrollY, run: r.height - innerHeight }; });
    let worst = 0;
    for (let p = 0; p <= .6; p += .02) {
      await page.evaluate(() => { delete document.getElementById('geo').dataset.at; });
      await page.evaluate(y => scrollTo(0, y), Math.round(g.top + p * g.run));
      await page.waitForFunction(() => document.getElementById('geo').dataset.at !== undefined, null, { timeout: 8000 }).catch(() => {});
      await page.waitForTimeout(p === 0 ? 1200 : 150);
      const box = await page.evaluate(() => { const r = document.getElementById('aboutText').getBoundingClientRect(); const t = Math.max(0, r.top), b = Math.min(innerHeight, r.bottom + 8); return b - t > 4 ? [Math.max(0, r.left), t, Math.min(innerWidth, r.right) - Math.max(0, r.left), b - t] : null; });
      if (!box) break;
      // measured in CSS pixels, so the boxes match at any density; the drawing alone: no text, names, header, section
      // sweep lines or meta strip
      const ground = (await page.screenshot({ style: HIDE + '.geo-over,.sweep{visibility:hidden!important}', scale: 'css' })).toString('base64');
      const under = await helper.evaluate(drawnIn, { png: ground, box });
      c.samples.push([+p.toFixed(2), under]); worst = Math.max(worst, under);
      if (p === 0) {
        const S = await page.evaluate(readStage);
        c.on = S.on; c.gl = S.gl; c.hold = await page.evaluate(() => document.getElementById('geo').dataset.hold);
        if (!S.on) { fail(`${id}: the stage did not run`, S); break; }
        if (tier === 'motion') {
          await page.screenshot({ path: `${out}/${w}x${h}${dpr > 1 ? '@2' : ''}-top.png` });
          c.contrast = (await helper.evaluate(measure, { png: (await page.screenshot({ style: HIDE, scale: 'css' })).toString('base64'), text: S.text })).text;
          for (const t of c.contrast) if (t.p5 < t.need) fail(`${id}: ${t.sel} at ${t.p5}:1`, t);
        }
      }
      if (under > .002) {
        fail(`${id}: at ${p.toFixed(2)} of the track the drawing runs behind the About text (${under} of its box)`, box);
        await page.screenshot({ path: `${out}/${id}-${p.toFixed(2)}.png` });
      }
    }
    c.groundUnderText = worst;
    if (c.errors.length) fail(`${id} page errors`, c.errors);
    console.log(id, JSON.stringify({ on: c.on, gl: c.gl, hold: c.hold, samples: c.samples.length, groundUnderText: worst }));
    await ctx.close();
  }
  // names never under a caption, passing or settled, and the settled section framed above its caption (the skarn and
  // the granite named): every 2% of the track from caption 01, on narrow screens, moving and stepped
  for (const [w, h, tier] of [[390, 844, 'motion'], [360, 640, 'motion'], [768, 1024, 'motion'], [880, 560, 'motion'], [390, 844, 'reduce'], [360, 640, 'reduce']]) {
    const id = `${w}x${h}-${tier}-captions`, c = { id, met: [], errors: [] };
    report.cases.push(c);
    const ctx = await browser.newContext({ viewport: { width: w, height: h }, deviceScaleFactor: 1, reducedMotion: tier === 'reduce' ? 'reduce' : 'no-preference', hasTouch: true, isMobile: w < 500 });
    const page = await ctx.newPage();
    page.on('pageerror', e => c.errors.push(String(e)));
    await page.goto(url, { waitUntil: 'load' });
    await page.waitForFunction(() => !document.getElementById('intro'), null, { timeout: 15000 }).catch(() => {});
    const g = await page.evaluate(() => { const r = document.getElementById('geo').getBoundingClientRect(); return { top: r.top + scrollY, run: r.height - innerHeight }; });
    for (let p = .3; p <= 1.0001; p += .02) {
      await page.evaluate(() => { delete document.getElementById('geo').dataset.at; });
      await page.evaluate(y => scrollTo(0, y), Math.round(g.top + Math.min(1, p) * g.run));
      await page.waitForFunction(() => document.getElementById('geo').dataset.at !== undefined, null, { timeout: 8000 }).catch(() => {});
      await page.waitForTimeout(120);
      const st = await page.evaluate(() => {
        const cards = [...document.querySelectorAll('.geo-card')].map(e => e.getBoundingClientRect()).filter(r => r.height && r.bottom > 0 && r.top < innerHeight);
        const shown = [...document.querySelectorAll('.geo-labels li')].filter(l => +(l.style.opacity || 0) > .01).map(l => ({ name: l.dataset.label, r: l.getBoundingClientRect() }));
        const hit = (a, b) => !(a.right <= b.left || b.right <= a.left || a.bottom <= b.top || b.bottom <= a.top);
        return { names: shown.map(s => s.name), under: shown.filter(s => cards.some(k => hit(s.r, k))).map(s => s.name) };
      });
      if (st.under.length) { c.met.push([+p.toFixed(2), st.under]); fail(`${id}: at ${p.toFixed(2)} of the track ${st.under.join(', ')} under a caption`, null); }
      if (p > .999) { c.end = st.names; if (!st.names.includes('skarn') || !st.names.includes('granite')) fail(`${id}: the settled section does not name the skarn and the granite above its caption`, st.names); }
    }
    if (c.errors.length) fail(`${id} page errors`, c.errors);
    console.log(id, JSON.stringify({ met: c.met.length, end: c.end }));
    await ctx.close();
  }
  // a narrow window with too little room above the captions (the 200% zoom of a laptop), and a landscape phone (under
  // 420px tall): the static layout
  for (const [w, h, dpr] of [[720, 450, 2], [800, 500, 1], [600, 480, 1]]) {
    const id = `${w}x${h}${dpr > 1 ? '@2' : ''}-still`, c = { id };
    report.cases.push(c);
    const ctx = await browser.newContext({ viewport: { width: w, height: h }, deviceScaleFactor: dpr });
    const page = await ctx.newPage();
    await page.goto(url, { waitUntil: 'load' });
    await page.waitForTimeout(800);
    c.state = await page.evaluate(() => ({ on: document.getElementById('geo').classList.contains('geo-on'), still: document.querySelector('.geo-still')?.getBoundingClientRect().height || 0, captions: [...document.querySelectorAll('.geo-card')].map(p => p.getBoundingClientRect().height > 0) }));
    if (c.state.on || !(c.state.still > 60) || !c.state.captions.every(Boolean)) fail(`${id} static layout`, c.state);
    await ctx.close();
  }
  {
    const id = '844x390-short', c = { id, errors: [] };
    report.cases.push(c);
    const ctx = await browser.newContext({ viewport: { width: 844, height: 390 }, hasTouch: true, isMobile: true });
    const page = await ctx.newPage();
    page.on('pageerror', e => c.errors.push(String(e)));
    await page.goto(url, { waitUntil: 'load' });
    await page.waitForTimeout(800);
    c.state = await page.evaluate(() => ({ on: document.getElementById('geo').classList.contains('geo-on'), still: document.querySelector('.geo-still')?.getBoundingClientRect().height || 0, captions: [...document.querySelectorAll('.geo-card')].map(p => p.getBoundingClientRect().height > 0) }));
    if (c.state.on || !(c.state.still > 60) || !c.state.captions.every(Boolean)) fail(`${id} static fallback`, c.state);
    if (c.errors.length) fail(`${id} page errors`, c.errors);
    await ctx.close();
  }
  // falling back after drawing, mid-descent with the bit's name lit: the context lost at 1920, and a phone turned into
  // a window under 420px tall. The still and its own names come back, and no name the drawing placed is left over.
  for (const [w, h, how] of [[1920, 1080, 'lost'], [390, 844, 'turned']]) {
    const id = `${w}x${h}-${how}`, c = { id, errors: [] };
    report.cases.push(c);
    const ctx = await browser.newContext({ viewport: { width: w, height: h }, deviceScaleFactor: 1, hasTouch: w < 800, isMobile: w < 500 });
    const page = await ctx.newPage();
    page.on('pageerror', e => c.errors.push(String(e)));
    await page.goto(url, { waitUntil: 'load' });
    await page.waitForFunction(() => !document.getElementById('intro'), null, { timeout: 15000 }).catch(() => {});
    const g = await page.evaluate(() => { const r = document.getElementById('geo').getBoundingClientRect(); return { top: r.top + scrollY, h: r.height }; });
    await page.evaluate(y => scrollTo(0, y), Math.round(g.top + .3 * (g.h - h)));
    await page.waitForFunction(() => +(document.querySelector('.geo-bit').style.opacity || 0) > .5, null, { timeout: 15000 }).catch(() => {});
    c.before = await page.evaluate(() => ({ gl: document.getElementById('geo').dataset.gl, bit: document.querySelector('.geo-bit').style.opacity }));
    if (how === 'lost') await page.evaluate(() => document.querySelector('#geo .geo-canvas').getContext('webgl').getExtension('WEBGL_lose_context').loseContext());
    else await page.setViewportSize({ width: h, height: w });
    await page.waitForTimeout(1500);
    c.state = await page.evaluate(() => {
      const geo = document.getElementById('geo'), s = document.querySelector('.geo-still').getBoundingClientRect();
      const shown = [...geo.querySelectorAll('.geo-labels li')].filter(li => getComputedStyle(li).display !== 'none' && li.getBoundingClientRect().width > 0);
      return { static: geo.classList.contains('geo-static'), gl: geo.dataset.gl, still: Math.round(s.height),
        stray: shown.filter(li => !li.style.getPropertyValue('--wx')).map(li => li.dataset.label),
        outside: shown.filter(li => { const r = li.getBoundingClientRect(); return r.left < s.left - 2 || r.right > s.right + 2 || r.top < s.top - 2 || r.bottom > s.bottom + 2; }).map(li => li.dataset.label) };
    });
    if (!(+c.before.bit > .5)) fail(`${id} the bit's name was not lit before the fallback`, c.before);
    if (!c.state.static || !(c.state.still > 60) || c.state.stray.length || c.state.outside.length || (how === 'lost' && c.state.gl !== 'off')) fail(`${id} fallback after drawing`, c.state);
    if (c.errors.length) fail(`${id} page errors`, c.errors);
    await ctx.close();
  }
  // the names on the still (no JS, or no WebGL), at their largest against it: none on the surface band or the drill
  // hole (warm or grey pixels in its box, read with the names hidden; the rock and the sky are blue), none on another
  for (const w of [320, 375, 390, 600, 768, 1440]) {
    const id = `${w}-still-names`, c = { id };
    report.cases.push(c);
    const ctx = await browser.newContext({ viewport: { width: w, height: 900 }, javaScriptEnabled: false });
    const page = await ctx.newPage();
    await page.goto(url, { waitUntil: 'load' });
    const boxes = await page.evaluate(() => { const f = document.querySelector('#geo .geo-plate').getBoundingClientRect(); return [...document.querySelectorAll('.geo-labels li')].filter(l => getComputedStyle(l).display !== 'none').map(l => { const r = l.getBoundingClientRect(); return { name: l.dataset.label, chip: l.classList.contains('geo-cu'), x: r.left - f.left, y: r.top - f.top, w: r.width, h: r.height }; }); });
    const png = (await page.locator('#geo .geo-plate').screenshot({ style: '.geo-labels li{visibility:hidden!important}' })).toString('base64');
    // the skarn's name is on a chip of its own, beside the lit target
    c.onLines = await helper.evaluate(async ({ png, boxes }) => {
      const img = new Image(); img.src = 'data:image/png;base64,' + png; await img.decode();
      const cv = document.createElement('canvas'); cv.width = img.width; cv.height = img.height; const x = cv.getContext('2d'); x.drawImage(img, 0, 0);
      return boxes.filter(b => !b.chip).map(b => {
        const X = Math.max(0, Math.round(b.x)), Y = Math.max(0, Math.round(b.y)), W = Math.min(Math.round(b.w), img.width - X), H = Math.min(Math.round(b.h), img.height - Y);
        const d = x.getImageData(X, Y, Math.max(1, W), Math.max(1, H)).data; let k = 0, t = 0;
        for (let i = 0; i < d.length; i += 4) { t++; if (d[i] > 45 && d[i] > d[i + 2] + 8) k++; }
        return [b.name, +(k / t).toFixed(3)];
      });
    }, { png, boxes });
    c.names = boxes.map(b => b.name);
    for (const [n, v] of c.onLines) if (v > .005) fail(`${id}: ${n} sits on the surface or the hole (${v} of its box)`, null);
    for (let i = 0; i < boxes.length; i++) for (let j = i + 1; j < boxes.length; j++) if (overlap(boxes[i], boxes[j])) fail(`${id}: ${boxes[i].name} overlaps ${boxes[j].name}`, null);
    await page.locator('#geo .geo-plate').screenshot({ path: `${out}/${id}.png` });
    await ctx.close();
  }
} finally {
  await browser.close();
}
await writeFile(`${out}/geology-check.json`, JSON.stringify(report, null, 2));
console.log(report.failing.length ? `FAIL (${report.failing.length})\n` + report.failing.map(f => `  ${f.what}`).join('\n') : 'geology check: PASS');
process.exitCode = report.failing.length ? 1 : 0;
