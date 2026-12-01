// Checks the licences map (js/licences.js) and its terrain (js/terrain.js) in a browser, one launch:
//   - motion (1440x900, 390x844 and 320x640 at 2x): the entrance runs once the map is on screen and ends with the four
//     pins shown inside the map and the names clear of each other, of the pins and (on wide screens) of the licence
//     list; a licence button flies the camera (frame times recorded), presses the button and lights its pin, names it,
//     and keeps the names clear in the same way; rendering stops when the flight ends; pressing it again returns to
//     the whole country;
//   - rendering is on demand: no frame is drawn while nothing moves; there is never more than one terrain canvas; the
//     renderer is released (GPU memory freed) when the map is more than three screens away and rebuilt on return;
//     the drawing buffer's pixel ratio is capped at 1.5, and is 0.65 where WebGL runs in software (as here, unless the
//     GPU is used);
//   - reduced motion: no entrance, and a licence button cuts to the site (at most two frames drawn);
//   - no WebGL (getContext refused for webgl and webgl2): the licences map shows its still, loaded, and the full list,
//     the About cross-section its still (cycle 10), and the funnel, a 2D drawing since cycle 10, still runs; no page
//     error; no JS: the licences map shows its still; while the maps are live, no image in either section is
//     left half-loaded (the stills leave the page);
//   - contrast: the licence list over the faded map, at the overview and with a licence selected, measured against
//     the pixels behind it (a screenshot without the text), and the pin and place names against the ground with their halos (a screenshot with the glyphs made
//     transparent and the halos kept): 4.5:1 at the 5th percentile;
//   - layout shift while scrolling from the licences map through the funnel: elements of those two sections must not shift more than 0.1
//     in total; the page total and every shift's elements are reported as well;
//   - performance, reported: texture transfer sizes and times, renderer memory, JS heap. Headless Chromium draws WebGL with SwiftShader on the CPU, so frame times are pessimistic.
// Screenshots of each state are saved.
//
// Usage: node tools/qa/map-check.mjs --url http://127.0.0.1:4317/ [--out studio/evidence/cycle-N/maps]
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
const out = resolve(args.out || 'studio/evidence/maps');
await mkdir(out, { recursive: true });
const report = { url, cases: [], failing: [] };
const fail = (what, detail) => report.failing.push({ what, detail });

// runs in the page
const frames = () => { const e = window.AremcaTerrain.engine; return e ? e.info().render.frame : null; };
function readMap() {
  const host = document.querySelector('.lx-map'), m = host.getBoundingClientRect();
  const box = el => { const r = el.getBoundingClientRect(); return { x: r.left - m.left, y: r.top - m.top, w: r.width, h: r.height }; };
  const pins = [...host.querySelectorAll('.lx-pin')].map(p => ({ name: p.textContent, dot: box(p.querySelector('i')), label: box(p.querySelector('span')),
    shown: getComputedStyle(p).visibility !== 'hidden' && +getComputedStyle(p).opacity > .5, named: +getComputedStyle(p.querySelector('span')).opacity > .5, on: p.classList.contains('on') }));
  const places = [...host.querySelectorAll('.lx-pl')].filter(p => !p.classList.contains('off') && +getComputedStyle(p).opacity > .5).map(p => ({ name: p.textContent, ...box(p) }));
  // the licence list, where it lies over the map (wide screens): the list and its note
  const side = document.querySelector('.lx-side'), sites = document.querySelector('.sites').getBoundingClientRect(), note = document.querySelector('.approx').getBoundingClientRect();
  const list = getComputedStyle(side).position === 'absolute' ? { x: sites.left - m.left, y: sites.top - m.top, w: sites.width, h: Math.max(sites.bottom, note.bottom) - sites.top } : null;
  return { w: m.width, h: m.height, pins, places, list, live: !document.getElementById('lx').classList.contains('lx-static'),
    entered: document.getElementById('lx').classList.contains('lx-named'), canvases: document.querySelectorAll('canvas.terrain-canvas').length };
}
// runs in a blank page: the 5th-percentile contrast of each text box over a screenshot
async function measure({ png, text }) {
  const img = new Image(); img.src = 'data:image/png;base64,' + png; await img.decode();
  const c = document.createElement('canvas'); c.width = img.width; c.height = img.height;
  const x = c.getContext('2d'); x.drawImage(img, 0, 0);
  const lin = v => { v /= 255; return v <= .03928 ? v / 12.92 : Math.pow((v + .055) / 1.055, 2.4); };
  const L = (r, g, b) => .2126 * lin(r) + .7152 * lin(g) + .0722 * lin(b);
  return text.map(t => {
    const [r, g, b] = t.color.match(/\d+(\.\d+)?/g).map(Number), lt = L(r, g, b);
    const [bx, by, bw, bh] = t.box.map(Math.round);
    const d = x.getImageData(Math.max(0, bx), Math.max(0, by), Math.max(1, Math.min(bw, c.width - bx)), Math.max(1, Math.min(bh, c.height - by))).data;
    const ratios = [];
    for (let i = 0; i < d.length; i += 4 * 2) { const lb = L(d[i], d[i + 1], d[i + 2]); ratios.push((Math.max(lt, lb) + .05) / (Math.min(lt, lb) + .05)); }
    ratios.sort((a, b) => a - b);
    return { sel: t.sel, name: t.name, p5: +ratios[Math.floor(ratios.length * .05)].toFixed(2), need: t.size >= 24 ? 3 : 4.5 };
  });
}
const textBoxes = sel => [...document.querySelectorAll(sel)].filter(e => e.getBoundingClientRect().width && getComputedStyle(e).visibility !== 'hidden' && +getComputedStyle(e).opacity > .5
  && !e.classList.contains('off') && getComputedStyle(e.closest('.lx-pin') || e).visibility !== 'hidden')
  // the text's own extent (a block's box can reach far beyond its words)
  .map(e => { const g = document.createRange(); g.selectNodeContents(e); const r = g.getBoundingClientRect(), cs = getComputedStyle(e); return { sel, name: e.textContent.trim().slice(0, 24), color: cs.color, size: parseFloat(cs.fontSize), box: [r.left, r.top, r.width, r.height] }; });
const overlap = (a, b) => !(a.x + a.w <= b.x || b.x + b.w <= a.x || a.y + a.h <= b.y || b.y + b.h <= a.y);
// every pair of shown names, pins and the list that overlap (a pin and its own name excepted)
function collisions(M) {
  const boxes = [...M.pins.filter(p => p.shown && p.named).map(p => ({ ...p.label, name: p.name })), ...M.pins.filter(p => p.shown).map(p => ({ ...p.dot, name: p.name + ' pin' })),
    ...M.places, ...(M.list ? [{ ...M.list, name: 'the licence list' }] : [])];
  const out = [];
  for (let i = 0; i < boxes.length; i++) for (let j = i + 1; j < boxes.length; j++)
    if (boxes[i].name.replace(' pin', '') !== boxes[j].name.replace(' pin', '') && overlap(boxes[i], boxes[j])) out.push([boxes[i], boxes[j]]);
  return out;
}

const browser = await chromium.launch();
try {
  const helper = await browser.newPage();
  for (const c of [
    { id: '1440x900-motion', w: 1440, h: 900, dpr: 1 },
    { id: '390x844@2-motion', w: 390, h: 844, dpr: 2, mobile: true },
    { id: '320x640@2-motion', w: 320, h: 640, dpr: 2, mobile: true },
    // the path a device with a GPU takes (full mesh, antialiasing, pixel ratio capped at 1.5), still drawn by SwiftShader
    { id: '390x844@2-full', w: 390, h: 844, dpr: 2, mobile: true, full: true },
    { id: '1440x900-reduce', w: 1440, h: 900, dpr: 1, reduce: true },
    { id: '1440x900-nowebgl', w: 1440, h: 900, dpr: 1, noWebGL: true },
    { id: '1440x900-nojs', w: 1440, h: 900, dpr: 1, noJS: true },
  ]) {
    const r = { id: c.id, errors: [] }; report.cases.push(r);
    const ctx = await browser.newContext({ viewport: { width: c.w, height: c.h }, deviceScaleFactor: c.dpr, reducedMotion: c.reduce ? 'reduce' : 'no-preference',
      hasTouch: !!c.mobile, isMobile: !!c.mobile, javaScriptEnabled: !c.noJS });
    await ctx.addInitScript(() => { try { sessionStorage.setItem('aremca-intro', '1'); } catch (e) {} });
    if (c.full) await ctx.addInitScript(() => { window.AremcaTerrainOptions = { fullResolution: true }; });
    if (c.noWebGL) await ctx.addInitScript(() => { const g = HTMLCanvasElement.prototype.getContext; HTMLCanvasElement.prototype.getContext = function (t, o) { return /webgl/.test(t) ? null : g.call(this, t, o); }; });
    // layout shift, from the first paint
    await ctx.addInitScript(() => { window.__cls = 0; window.__shifts = []; try { new PerformanceObserver(l => { for (const e of l.getEntries()) if (!e.hadRecentInput) {
      window.__cls += e.value;
      // a shift belongs to the maps when every element it moved is inside the licences or traction section
      const inMaps = (e.sources || []).length > 0 && e.sources.every(s => s.node && (s.node.nodeType === 1 ? s.node : s.node.parentElement)?.closest('#licences, #traction'));
      if (inMaps) window.__mapCls = (window.__mapCls || 0) + e.value;
      if (e.value > .002) window.__shifts.push({ value: +e.value.toFixed(4), inMaps, scrollY: Math.round(scrollY), sources: (e.sources || []).slice(0, 3).map(s => `${s.node ? (s.node.id || s.node.className || s.node.nodeName) : '?'} ${Math.round(s.previousRect.y)}→${Math.round(s.currentRect.y)}`) });
    } }).observe({ type: 'layout-shift', buffered: true }); } catch (e) {} });
    const page = await ctx.newPage();
    page.on('pageerror', e => r.errors.push(String(e)));
    page.on('console', m => { if (m.type() === 'error') r.errors.push(m.text()); });
    await page.goto(url, { waitUntil: 'load' });
    const top = await page.evaluate(() => document.getElementById('lx').getBoundingClientRect().top + scrollY);
    const shot = name => page.screenshot({ path: `${out}/${c.id}-${name}.png` });

    if (c.noJS || c.noWebGL) {
      await page.evaluate(t => scrollTo(0, t - 80), top); await page.waitForTimeout(c.noJS ? 400 : 2500);
      r.licences = await page.evaluate(() => ({ live: document.documentElement.classList.contains('js') && !document.getElementById('lx').classList.contains('lx-static'), still: document.querySelector('.lx-still').getBoundingClientRect().height,
        sites: [...document.querySelectorAll('.site')].filter(b => b.getBoundingClientRect().height > 0).length }));
      r.licences.loaded = await page.waitForFunction(() => { const i = document.querySelector('.lx-still'); return i.complete && i.naturalWidth > 0; }, null, { timeout: 10000 }).then(() => true, () => false);
      if (r.licences.live || !(r.licences.still > 100) || r.licences.sites !== 4 || !r.licences.loaded) fail(`${c.id}: licences map without its still or list`, r.licences);
      await shot('licences');
      if (c.noWebGL) {
        await page.evaluate(() => document.getElementById('geo').scrollIntoView()); await page.waitForTimeout(800);
        r.geology = await page.evaluate(() => ({ on: document.getElementById('geo').classList.contains('geo-on'), still: document.querySelector('.geo-still').getBoundingClientRect().height,
          captions: [...document.querySelectorAll('.geo-card')].every(p => p.getBoundingClientRect().height > 0) }));
        r.geology.loaded = await page.waitForFunction(() => { const i = document.querySelector('.geo-still'); return i.complete && i.naturalWidth > 0; }, null, { timeout: 10000 }).then(() => true, () => false);
        if (r.geology.on || !(r.geology.still > 100) || !r.geology.captions || !r.geology.loaded) fail(`${c.id}: About section without its still layout`, r.geology);
        await shot('geology');
        await page.evaluate(() => document.getElementById('fz').scrollIntoView()); await page.waitForTimeout(800);
        r.funnel = await page.evaluate(() => ({ on: document.getElementById('fz').classList.contains('fz-on') }));
        if (!r.funnel.on) fail(`${c.id}: the funnel needs no WebGL but did not run`, r.funnel);
        await shot('funnel');
      }
      if (r.errors.length) fail(`${c.id} page errors`, r.errors);
      console.log(c.id, JSON.stringify({ licences: r.licences, geology: r.geology || null, funnel: r.funnel || null }));
      await ctx.close(); continue;
    }

    // the entrance (or, under reduced motion, its absence)
    await page.evaluate(t => scrollTo(0, t - 80), top);
    const t0 = Date.now();
    r.entered = await page.waitForFunction(() => document.getElementById('lx').classList.contains('lx-named') && window.AremcaTerrain.engine, null, { timeout: 30000 }).then(() => true, () => false);
    r.entranceSeconds = +((Date.now() - t0) / 1000).toFixed(1);
    if (!r.entered) { fail(`${c.id}: the map never finished its entrance`, null); await shot('stuck'); await ctx.close(); continue; }
    await page.waitForTimeout(c.reduce ? 600 : 3000);
    r.textures = await page.evaluate(() => performance.getEntriesByType('resource').filter(e => /assets\/terrain\/|three\.min\.js/.test(e.name))
      .map(e => ({ file: e.name.split('/').pop(), kB: Math.round(e.transferSize / 1024), ms: Math.round(e.duration) })));
    const M = await page.evaluate(readMap);
    r.map = { pins: M.pins.map(p => p.shown), places: M.places.map(p => p.name), canvases: M.canvases };
    // the stills belong to the static tier: while the maps are live, no image of theirs is left half-loaded
    r.unloaded = await page.evaluate(() => [...document.querySelectorAll('#licences img, #traction img')].filter(i => !i.complete || !i.naturalWidth).map(i => i.className || i.getAttribute('src')));
    if (r.unloaded.length) fail(`${c.id}: images left unloaded in the map sections`, r.unloaded);
    for (const p of M.pins) {
      if (!p.shown) fail(`${c.id}: pin ${p.name} not shown at the overview`, p);
      const cx = p.dot.x + p.dot.w / 2, cy = p.dot.y + p.dot.h / 2;
      if (cx < 0 || cx > M.w || cy < 0 || cy > M.h) fail(`${c.id}: pin ${p.name} outside the map`, p.dot);
    }
    for (const [a, b] of collisions(M)) fail(`${c.id}: ${a.name} overlaps ${b.name} at the overview`, [a, b]);
    if (M.canvases > 1) fail(`${c.id}: ${M.canvases} terrain canvases`, null);
    await shot('overview');
    // on demand: nothing drawn while idle
    const f0 = await page.evaluate(frames); await page.waitForTimeout(2000); const f1 = await page.evaluate(frames);
    r.idleFrames = f1 - f0;
    if (r.idleFrames !== 0) fail(`${c.id}: ${r.idleFrames} frames drawn while idle`, null);
    const info = await page.evaluate(() => window.AremcaTerrain.engine.info());
    r.renderer = { memory: info.memory, triangles: info.render.triangles, dpr: info.dpr, segments: info.segments, colour: info.colour };
    if (info.dpr > 1.5) fail(`${c.id}: pixel ratio ${info.dpr} above the 1.5 cap`, null);
    if (info.software && info.dpr !== .65) fail(`${c.id}: software WebGL drawn at ${info.dpr}, not the reduced 0.65`, null);
    if (c.full && (info.dpr !== 1.5 || info.segments[0] !== 464)) fail(`${c.id}: full path drawn at ${info.dpr} with ${info.segments[0]} segments, not 1.5 and 464`, null);
    r.heapMB = await page.evaluate(() => performance.memory ? +(performance.memory.usedJSHeapSize / 1048576).toFixed(1) : null);
    // contrast: the list over the map, and the names over the ground with their halos
    if (!c.mobile) {
      const list = await page.evaluate(textBoxes, '.site-n, .site-m, .approx');
      const bare = (await page.screenshot({ style: '*{transition:none!important}.lx-side{visibility:hidden!important}' })).toString('base64');
      r.listContrast = await helper.evaluate(measure, { png: bare, text: list });
      for (const t of r.listContrast) if (t.p5 < t.need) fail(`${c.id}: ${t.name} at ${t.p5}:1 over the map`, t);
    }
    const names = await page.evaluate(textBoxes, '.lx-pin span, .lx-pl');
    const halos = (await page.screenshot({ style: '*{transition:none!important}.lx-pin span,.lx-pl{color:transparent!important}.lx-city::before{visibility:hidden}' })).toString('base64');
    r.nameContrast = await helper.evaluate(measure, { png: halos, text: names.map(t => ({ ...t, box: t.box.map(v => v * c.dpr) })) });
    for (const t of r.nameContrast) if (t.p5 < t.need) fail(`${c.id}: map name ${t.name} at ${t.p5}:1 against its halo`, t);
    // a flight to a site, timed, then back
    const btn = page.locator('button.site[data-marker="licence-2"]');
    if (c.mobile) await btn.scrollIntoViewIfNeeded();
    const fa = await page.evaluate(frames);
    await page.evaluate(() => { window.__ft = []; window.__run = true; let last = performance.now(); const tick = t => { window.__ft.push(t - last); last = t; if (window.__run) requestAnimationFrame(tick); }; requestAnimationFrame(tick); });
    await btn.click();
    await page.waitForTimeout(c.reduce ? 500 : 2600);
    const ft = await page.evaluate(() => { window.__run = false; return window.__ft.slice(2); });
    const fb = await page.evaluate(frames);
    r.flightFrames = fb - fa;
    ft.sort((a, b) => a - b);
    if (!c.reduce) r.flightTiming = { count: ft.length, over25ms: +(ft.filter(v => v > 25).length / ft.length).toFixed(3), p95: +ft[Math.floor(ft.length * .95)].toFixed(1), worst: +ft[ft.length - 1].toFixed(1) };
    if (c.reduce && r.flightFrames > 2) fail(`${c.id}: ${r.flightFrames} frames for a cut under reduced motion`, null);
    if (!c.reduce && r.flightFrames < 10) fail(`${c.id}: the flight drew only ${r.flightFrames} frames`, null);
    const S = await page.evaluate(() => ({ pressed: document.querySelector('.site[data-marker="licence-2"]').getAttribute('aria-pressed'),
      others: [...document.querySelectorAll('.site')].filter(b => b.getAttribute('aria-pressed') === 'true').length, pinOn: [...document.querySelectorAll('.lx-pin.on')].map(p => p.textContent) }));
    r.selected = S;
    if (S.pressed !== 'true' || S.others !== 1 || S.pinOn.join() !== 'Tleumbet') fail(`${c.id}: selecting Tleumbet`, S);
    if (c.mobile) await page.evaluate(t => scrollTo(0, t - 80), top);
    await page.waitForTimeout(300);
    const MS = await page.evaluate(readMap);
    if (!MS.pins.some(p => p.on && p.shown && p.named)) fail(`${c.id}: the selected site is not named`, MS.pins);
    for (const [a, b] of collisions(MS)) fail(`${c.id}: ${a.name} overlaps ${b.name} with Tleumbet selected`, [a, b]);
    if (!c.mobile) {
      const list = await page.evaluate(textBoxes, '.site-n, .site-m, .approx');
      const bare = (await page.screenshot({ style: '*{transition:none!important}.lx-side{visibility:hidden!important}' })).toString('base64');
      r.listContrastSelected = await helper.evaluate(measure, { png: bare, text: list });
      for (const t of r.listContrastSelected) if (t.p5 < t.need) fail(`${c.id}: ${t.name} at ${t.p5}:1 over the map with a licence selected`, t);
    }
    await shot('site');
    const g0 = await page.evaluate(frames); await page.waitForTimeout(1500); const g1 = await page.evaluate(frames);
    if (g1 !== g0) fail(`${c.id}: still drawing ${g1 - g0} frames after the flight`, null);
    await btn.click(); await page.waitForTimeout(c.reduce ? 500 : 2600);
    r.deselected = await page.evaluate(() => [...document.querySelectorAll('.site')].every(b => b.getAttribute('aria-pressed') === 'false'));
    if (!r.deselected) fail(`${c.id}: pressing the selected licence again did not return to the country`, null);
    // release far away, rebuild on return
    await page.evaluate(() => scrollTo(0, 0)); await page.waitForTimeout(1200);
    r.releasedAtTop = await page.evaluate(() => window.AremcaTerrain.engine === null);
    if (!r.releasedAtTop) fail(`${c.id}: the renderer was not released at the top of the page`, null);
    await page.evaluate(t => scrollTo(0, t - 80), top);
    r.rebuilt = await page.waitForFunction(() => { const e = window.AremcaTerrain.engine; return e && e.info().render.frame > 0; }, null, { timeout: 20000 }).then(() => true, () => false);
    if (!r.rebuilt) fail(`${c.id}: the renderer was not rebuilt on return`, null);
    // layout shift from the licences map down through the funnel
    const end = await page.evaluate(() => { const r = document.getElementById('fz').getBoundingClientRect(); return r.bottom + scrollY; });
    for (let y = top - c.h; y < end; y += Math.round(c.h / 3)) { await page.evaluate(y => scrollTo(0, y), y); await page.waitForTimeout(120); }
    await page.waitForTimeout(800);
    // the page total is reported; the maps' own share is the criterion (a shift of the contact section's map image on
    // load, intermittent and present before this redesign, is recorded in the delivery report as an open issue)
    r.cls = await page.evaluate(() => +window.__cls.toFixed(4));
    r.mapCls = await page.evaluate(() => +(window.__mapCls || 0).toFixed(4));
    r.shifts = await page.evaluate(() => window.__shifts);
    if (r.mapCls > .1) fail(`${c.id}: layout shift from the map sections ${r.mapCls}`, r.shifts);
    if (r.errors.length) fail(`${c.id} page errors`, r.errors);
    console.log(c.id, JSON.stringify({ entrance: r.entranceSeconds, idle: r.idleFrames, flight: r.flightFrames, timing: r.flightTiming || null, heap: r.heapMB, mapCls: r.mapCls, pageCls: r.cls, renderer: r.renderer }));
    await ctx.close();
  }
} finally { await browser.close(); }
report.passed = report.failing.length === 0;
await writeFile(`${out}/maps.json`, JSON.stringify(report, null, 1));
console.log(report.passed ? 'PASS' : `FAIL (${report.failing.length})`);
for (const f of report.failing.slice(0, 40)) console.log('  ', f.what, JSON.stringify(f.detail)?.slice(0, 220) ?? '');
process.exitCode = report.passed ? 0 : 1;
