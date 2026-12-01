// Checks the traction funnel (js/funnel.js, one dot per target on a 2D canvas since 2026-10-31) in a browser, one launch:
//   - the three figures and their labels are exactly the approved ones, in every tier, and no other number appears in
//     the section's text (the value stage, US$100M+, was removed at the owner's request on 2026-10-30);
//   - motion: at each stage's settled moment the dots are drawn (the frame is not blank), the list marks the right
//     stage, and at the priority-sites stage the four site names are fully shown, inside the frame and clear of each
//     other; the step text keeps 4.5:1 (figures 3:1) over what is actually behind it (pixels sampled from a
//     screenshot taken without the text);
//   - nothing drawn crosses the page's gutters where the frame runs to the screen's edges (the sites' rings included);
//   - motion: at the top of the track, before the wave, the dots already show faintly (the frame is never empty);
//   - stacked layouts: from the second stage, the highest drawn pixel keeps 16px from the heading;
//   - motion at 1440, 768 and 390: every 2% of the track, the stage the list marks; each stage holds for at least 0.4
//     of a screen of scrolling, and once the four are named they stay named, in copper, to the end of the track;
//   - motion: frame timing while a wheel scrolls through the whole section (Lenis on), reported as the share of frames
//     over 25 ms, the 95th percentile and the worst frame, next to the same measure over the platform section's pinned
//     scene as a baseline for this renderer (headless Chromium rasterises in software, so absolute numbers are
//     pessimistic);
//   - reduced motion: the stage switches with scrolling, the drawing does not change between two scroll positions of
//     one stage, and nothing animates;
//   - no JS: the full list shows, every caption visible, and no drawing;
//   - windows too short for the pinned stage (200% zoom as 720x450 at 2x, a landscape phone at 844x390): either the
//     stage holds every line of text at each stage, or the section falls back to the static layout with every caption
//     shown.
// Viewports: 1920x1080, 1440x900, 1280x720, 768x1024, 390x844, 360x640, 320x640 and 375x560. Screenshots of every
// settled stage are saved.
//
// Usage: node tools/qa/funnel-check.mjs --url http://127.0.0.1:4317/ [--out studio/evidence/cycle-N/funnel]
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
const out = resolve(args.out || 'studio/evidence/funnel');
await mkdir(out, { recursive: true });
const APPROVED = [['174', 'Targets surveyed'], ['19', 'Sites explored'], ['4', 'Priority sites']];
const HOLD = [.3, .62, .95];
const report = { url, cases: [], failing: [] };
const fail = (what, detail) => report.failing.push({ what, detail });

// runs in the page: the figures, the section's numbers, the list state
function readList() {
  const fz = document.getElementById('fz');
  const figs = [...fz.querySelectorAll('.fz-step')].map(s => [s.querySelector('.fz-n').textContent.trim(), s.querySelector('.fz-l').textContent.trim()]);
  const text = fz.innerText;
  const numbers = [...text.matchAll(/(?:US\$)?\d[\d,.]*(?:M\+)?/g)].map(m => m[0]).filter(n => !/^\d+°?$/.test(n) || ['174', '19', '4'].includes(n));
  return { figs, numbers, on: [...fz.querySelectorAll('.fz-step')].findIndex(s => s.classList.contains('on')), stepped: fz.classList.contains('fz-stepped'), active: fz.classList.contains('fz-on') };
}
// runs in the page: geometry of the frame, labels and dots, and the text boxes to test for contrast
function readGeometry() {
  const st = document.querySelector('.fz-stage').getBoundingClientRect(), f = document.querySelector('.fz-frame').getBoundingClientRect();
  const labels = [...document.querySelectorAll('.fz-sites li')].map(li => { const r = li.getBoundingClientRect(); return { name: li.textContent, x: r.left - st.left, y: r.top - st.top, w: r.width, h: r.height, o: +getComputedStyle(li).opacity }; });
  const text = [];
  for (const s of document.querySelectorAll('.fz-step')) for (const sel of ['.fz-n', '.fz-l', '.fz-c']) {
    const el = s.querySelector(sel); if (!el) continue; // only the priority-sites stage has a caption
    const r = el.getBoundingClientRect(), cs = getComputedStyle(el);
    if (!r.width || !r.height || r.bottom < 0 || r.top > innerHeight || +cs.opacity === 0) continue;
    const box = el.closest('.fz-more'); if (box && box.getBoundingClientRect().height < 4) continue;
    text.push({ sel, stage: s.dataset.stage, color: cs.color, size: parseFloat(cs.fontSize), weight: +cs.fontWeight, box: [r.left, r.top, r.width, r.height] });
  }
  const gutter = parseFloat(getComputedStyle(document.querySelector('.fz-ui')).paddingLeft);
  return { frame: { x: f.left - st.left, y: f.top - st.top, w: f.width, h: f.height }, labels, text, gutter, edge: f.left <= st.left + 1 || f.right >= st.right - 1, W: st.width };
}
// runs in a blank page: decode a screenshot and measure each text box against the pixels behind it
async function measure({ png, text, dpr }) {
  const img = new Image(); img.src = 'data:image/png;base64,' + png; await img.decode();
  const c = document.createElement('canvas'); c.width = img.width; c.height = img.height;
  const x = c.getContext('2d'); x.drawImage(img, 0, 0);
  const lin = v => { v /= 255; return v <= .03928 ? v / 12.92 : Math.pow((v + .055) / 1.055, 2.4); };
  const L = (r, g, b) => .2126 * lin(r) + .7152 * lin(g) + .0722 * lin(b);
  return text.map(t => {
    const [r, g, b] = t.color.match(/\d+(\.\d+)?/g).map(Number), lt = L(r, g, b);
    const [bx, by, bw, bh] = t.box.map(v => Math.round(v * dpr));
    const d = x.getImageData(Math.max(0, bx), Math.max(0, by), Math.max(1, Math.min(bw, c.width - bx)), Math.max(1, Math.min(bh, c.height - by))).data;
    const ratios = [];
    for (let i = 0; i < d.length; i += 4 * 3) { const lb = L(d[i], d[i + 1], d[i + 2]); ratios.push((Math.max(lt, lb) + .05) / (Math.min(lt, lb) + .05)); }
    ratios.sort((a, b) => a - b);
    const large = t.size >= 24 || (t.size >= 18.66 && t.weight >= 700);
    return { ...t, p5: +ratios[Math.floor(ratios.length * .05)].toFixed(2), need: large ? 3 : 4.5 };
  });
}

// runs in a blank page: the number of copper pixels inside the frame (the four sites' marks are the only copper in it)
async function copperIn({ png, f }) {
  const img = new Image(); img.src = 'data:image/png;base64,' + png; await img.decode();
  const cv = document.createElement('canvas'); cv.width = img.width; cv.height = img.height; const x = cv.getContext('2d'); x.drawImage(img, 0, 0);
  const x0 = Math.max(0, Math.round(f.x)), y0 = Math.max(0, Math.round(f.y));
  const d = x.getImageData(x0, y0, Math.max(1, Math.min(Math.round(f.w), img.width - x0)), Math.max(1, Math.min(Math.round(f.h), img.height - y0))).data;
  let n = 0; for (let i = 0; i < d.length; i += 4) if (d[i] > 150 && d[i] - d[i + 2] > 60) n++;
  return n;
}
// runs in a blank page: within the frame's rows, the share of pixels drawn (off the ground by more than 40) and the
// right-most drawn column
async function plateStats({ png, f }) {
  const img = new Image(); img.src = 'data:image/png;base64,' + png; await img.decode();
  const cv = document.createElement('canvas'); cv.width = img.width; cv.height = img.height; const x = cv.getContext('2d'); x.drawImage(img, 0, 0);
  const y0 = Math.max(0, Math.round(f.y)), hh = Math.max(1, Math.min(Math.round(f.h), img.height - y0));
  const d = x.getImageData(0, y0, img.width, hh).data, g = [d[0], d[1], d[2]];
  let faint = 0, n = 0, right = -1;
  for (let yy = 0; yy < hh; yy += 2) for (let xx = 0; xx < img.width; xx++) {
    const i = (yy * img.width + xx) * 4, off = Math.abs(d[i] - g[0]) + Math.abs(d[i + 1] - g[1]) + Math.abs(d[i + 2] - g[2]);
    if (xx >= f.x && xx < f.x + f.w) { n++; if (off > 40) faint++; }
    if (off > 60 && xx > right) right = xx;
  }
  return { faint: +(faint / n).toFixed(4), right };
}
const HIDE_TEXT = '.fz-ui,.fz-sites,#hdr{visibility:hidden!important}';

const browser = await chromium.launch();
try {
  const helper = await browser.newPage();
  for (const [w, h] of [[1920, 1080], [1440, 900], [1280, 720], [768, 1024], [390, 844], [360, 640], [320, 640], [375, 560]]) for (const tier of ['motion', 'reduce', 'nojs']) {
    if (tier === 'nojs' && ![1440, 390].includes(w)) continue;
    if (tier !== 'motion' && (w === 1920 || w === 320 || h === 560)) continue;
    const id = `${w}x${h}-${tier}`, c = { id, stages: [], errors: [] };
    report.cases.push(c);
    const ctx = await browser.newContext({ viewport: { width: w, height: h }, deviceScaleFactor: 1, reducedMotion: tier === 'reduce' ? 'reduce' : 'no-preference', hasTouch: w < 800, isMobile: w < 500, javaScriptEnabled: tier !== 'nojs' });
    const page = await ctx.newPage();
    page.on('pageerror', e => c.errors.push(String(e)));
    page.on('console', m => { if (m.type() === 'error') c.errors.push(m.text()); });
    await page.goto(url, { waitUntil: 'load' });
    if (tier !== 'nojs') await page.waitForFunction(() => !document.getElementById('intro'), null, { timeout: 15000 }).catch(() => {});
    const geo = await page.evaluate(() => { const r = document.getElementById('fz').getBoundingClientRect(); return { top: r.top + scrollY, h: r.height }; });
    const list = await page.evaluate(readList);
    c.figures = list.figs;
    if (JSON.stringify(list.figs) !== JSON.stringify(APPROVED)) fail(`${id} figures`, list.figs);
    const extra = list.numbers.filter(n => !['174', '19', '4'].includes(n));
    if (extra.length) fail(`${id} numbers beyond the approved set`, extra);
    if (tier === 'nojs') {
      const st = await page.evaluate(() => ({ plate: document.querySelector('.fz-plate').getBoundingClientRect().height, captions: [...document.querySelectorAll('.fz-c')].map(p => p.getBoundingClientRect().height > 0) }));
      c.static = st;
      if (st.plate > 0 || !st.captions.every(Boolean)) fail(`${id} static layout`, st);
      await page.evaluate(t => scrollTo(0, t), geo.top); await page.waitForTimeout(300);
      await page.screenshot({ path: `${out}/${id}.png` });
      await ctx.close(); continue;
    }
    if (!list.active || list.stepped !== (tier === 'reduce')) { fail(`${id} tier`, list); await ctx.close(); continue; }
    if (tier === 'motion') {
      // the top of the track, before the wave: the dots wait faintly
      await page.evaluate(y => scrollTo(0, y), Math.round(geo.top)); await page.waitForTimeout(900);
      const G0 = await page.evaluate(readGeometry);
      c.atTop = await helper.evaluate(plateStats, { png: (await page.screenshot({ style: HIDE_TEXT })).toString('base64'), f: G0.frame });
      if (c.atTop.faint < .003) fail(`${id}: the frame is empty at the top of the track`, c.atTop);
      // every 2% of the track: the stage the list marks, so each stage's share of the scroll can be measured; and from
      // the moment the four are named they stay named, in copper, to the end
      if ([1440, 768, 390].includes(w)) {
        c.sweep = []; let named = false;
        for (let p = 0; p <= 1.0001; p += .02) {
          await page.evaluate(y => scrollTo(0, y), Math.round(geo.top + p * (geo.h - h))); await page.waitForTimeout(p > .66 ? 500 : 250);
          const st = await page.evaluate(() => ({ on: [...document.querySelectorAll('.fz-step')].findIndex(s => s.classList.contains('on')), names: Math.min(...[...document.querySelectorAll('.fz-sites li')].map(li => +getComputedStyle(li).opacity)) }));
          let cu = null;
          if (named || st.names > .99) {
            const G = await page.evaluate(readGeometry);
            cu = await helper.evaluate(copperIn, { png: (await page.screenshot({ style: HIDE_TEXT })).toString('base64'), f: G.frame });
            if (named && (st.names < .99 || cu < 20)) fail(`${id}: at ${p.toFixed(2)} of the track the four sites are no longer named in copper (names ${st.names}, copper pixels ${cu})`, null);
            named = true;
          }
          c.sweep.push([+p.toFixed(2), st.on, st.names, cu]);
        }
        if (!named) fail(`${id}: the four sites are never named in the sweep`, null);
        const run = (geo.h - h) / h, share = [0, 1, 2].map(n => c.sweep.filter(r => r[1] === n).length * .02 * run);
        c.stageScreens = share.map(v => +v.toFixed(2));
        share.forEach((v, n) => { if (v < .4) fail(`${id}: stage ${n + 1} holds for only ${v.toFixed(2)} of a screen`, null); });
        c.trackScreens = +(geo.h / h).toFixed(2);
      }
    }
    for (let n = 0; n < 3; n++) {
      const y = Math.round(geo.top + HOLD[n] * (geo.h - h));
      await page.evaluate(y => scrollTo(0, y), y);
      await page.waitForTimeout(1100);
      const L = await page.evaluate(readList), G = await page.evaluate(readGeometry);
      const s = { stage: n, on: L.on, file: `${id}-stage${n + 1}.png` };
      if (L.on !== n) fail(`${id} stage ${n + 1}: list shows stage ${L.on + 1}`, null);
      await page.screenshot({ path: `${out}/${s.file}` });
      // the drawing without the text, for blankness and contrast
      const bare = (await page.screenshot({ style: HIDE_TEXT })).toString('base64');
      s.plate = await helper.evaluate(async ({ png, f }) => {
        const img = new Image(); img.src = 'data:image/png;base64,' + png; await img.decode();
        const cv = document.createElement('canvas'); cv.width = img.width; cv.height = img.height; const x = cv.getContext('2d'); x.drawImage(img, 0, 0);
        const d = x.getImageData(Math.round(f.x), Math.round(f.y), Math.round(f.w), Math.round(f.h)).data; let lit = 0, n = 0;
        const g = [d[0], d[1], d[2]];
        for (let i = 0; i < d.length; i += 4 * 3) { n++; if (Math.abs(d[i] - g[0]) + Math.abs(d[i + 1] - g[1]) + Math.abs(d[i + 2] - g[2]) > 40) lit++; }
        return +(lit / n).toFixed(3);
      }, { png: bare, f: G.frame });
      // small dots on the map ground, faint or bright: at least .4% of the frame is drawn (off the ground by more than 40)
      if (s.plate < .004) fail(`${id} stage ${n + 1}: the drawing looks blank`, s.plate);
      // stacked (the frame under the heading): the highest drawn pixel keeps 16px from the heading's letters
      const hb = await page.evaluate(() => { const st = document.querySelector('.fz-stage').getBoundingClientRect(), r = document.getElementById('tractionH').getBoundingClientRect(); return { bottom: r.bottom - st.top, right: r.right - st.left }; });
      if (G.frame.y >= hb.bottom - 1 && n > 0) {
        s.headGap = await helper.evaluate(async ({ png, f, from }) => {
          const img = new Image(); img.src = 'data:image/png;base64,' + png; await img.decode();
          const cv = document.createElement('canvas'); cv.width = img.width; cv.height = img.height; const x = cv.getContext('2d'); x.drawImage(img, 0, 0);
          const y0 = Math.max(0, Math.round(from)), d = x.getImageData(0, y0, img.width, Math.max(1, Math.round(f.y + f.h) - y0)).data, g = [d[0], d[1], d[2]];
          for (let yy = 0; yy * img.width * 4 < d.length; yy++) for (let xx = Math.max(0, Math.round(f.x)); xx < Math.min(img.width, f.x + f.w); xx++) {
            const i = (yy * img.width + xx) * 4; if (Math.abs(d[i] - g[0]) + Math.abs(d[i + 1] - g[1]) + Math.abs(d[i + 2] - g[2]) > 60) return yy;
          }
          return null;
        }, { png: bare, f: G.frame, from: hb.bottom });
        if (s.headGap !== null && s.headGap < 16) fail(`${id} stage ${n + 1}: the drawing comes within ${s.headGap}px of the heading`, null);
      }
      s.contrast = (await helper.evaluate(measure, { png: bare, text: G.text, dpr: 1 })).map(t => ({ sel: t.sel, stage: t.stage, p5: t.p5, need: t.need }));
      for (const t of s.contrast) if (t.p5 < t.need) fail(`${id} stage ${n + 1}: ${t.sel} (stage ${+t.stage + 1 || '-'}) at ${t.p5}:1`, t);
      // nothing drawn crosses the right gutter where the frame runs to the screen's edge
      if (G.edge) {
        s.drawnRight = (await helper.evaluate(plateStats, { png: bare, f: G.frame })).right;
        if (s.drawnRight > G.W - G.gutter + 1) fail(`${id} stage ${n + 1}: the drawing reaches x=${s.drawnRight}, past the gutter at ${G.W - G.gutter}`, null);
      }
      if (n === 2) { // the names arrive with the four priority sites
        const lab = G.labels;
        s.labels = lab.map(l => ({ name: l.name, x: Math.round(l.x), y: Math.round(l.y), w: Math.round(l.w), o: l.o }));
        for (const l of lab) {
          if (l.o < .99) fail(`${id} stage ${n + 1}: ${l.name} not fully shown`, l.o);
          if (l.x < G.frame.x - 1 || l.x + l.w > G.frame.x + G.frame.w + 1) fail(`${id}: ${l.name} outside the frame`, l);
        }
        for (let i = 0; i < lab.length; i++) for (let j = i + 1; j < lab.length; j++) {
          const a = lab[i], b = lab[j];
          if (!(a.x + a.w <= b.x || b.x + b.w <= a.x || a.y + a.h <= b.y || b.y + b.h <= a.y)) fail(`${id}: ${a.name} overlaps ${b.name}`, [a, b]);
        }
      }
      if (tier === 'reduce') {
        // a second position inside the same stage must draw the same frame
        const y2 = Math.round(geo.top + (HOLD[n] - .04) * (geo.h - h));
        await page.evaluate(y => scrollTo(0, y), y2); await page.waitForTimeout(400);
        const again = (await page.screenshot({ style: HIDE_TEXT })).toString('base64');
        s.sameFrame = again === bare;
        if (!s.sameFrame) fail(`${id} stage ${n + 1}: the drawing changed within a stage under reduced motion`, null);
      }
      c.stages.push(s);
    }
    if (tier === 'motion' && w >= 1280) {
      // frame timing with real wheel input: through the funnel, then through the platform scene as a baseline
      const timing = async sel => {
        const g = await page.evaluate(sel => { const r = document.querySelector(sel).getBoundingClientRect(); return { top: r.top + scrollY, h: r.height }; }, sel);
        await page.evaluate(t => scrollTo(0, t), g.top - h); await page.waitForTimeout(900);
        await page.mouse.move(w / 2, h / 2);
        await page.evaluate(() => { window.__ft = []; window.__run = true; let last = performance.now(); const tick = t => { window.__ft.push(t - last); last = t; if (window.__run) requestAnimationFrame(tick); }; requestAnimationFrame(tick); });
        const steps = Math.ceil((g.h + h) / 120);
        for (let i = 0; i < steps; i++) { await page.mouse.wheel(0, 120); await page.waitForTimeout(16); }
        await page.waitForTimeout(1200);
        const ft = await page.evaluate(() => { window.__run = false; return window.__ft.slice(2); });
        ft.sort((a, b) => a - b);
        return { count: ft.length, over25ms: +(ft.filter(v => v > 25).length / ft.length).toFixed(3), p95: +ft[Math.floor(ft.length * .95)].toFixed(1), worst: +ft[ft.length - 1].toFixed(1) };
      };
      c.frames = await timing('#fz');
      c.baselinePlatform = await timing('#platform');
    }
    if (c.errors.length) fail(`${id} page errors`, c.errors);
    await ctx.close();
    console.log(id, JSON.stringify({ stages: c.stages.map(s => s.plate), top: c.atTop || null, stageScreens: c.stageScreens || null, track: c.trackScreens || null, right: c.stages.map(s => s.drawnRight ?? null), frames: c.frames || null, baseline: c.baselinePlatform || null }));
  }
  for (const [w, h, dpr] of [[720, 450, 2], [844, 390, 1]]) {
    const id = `${w}x${h}@${dpr}-fit`, c = { id, errors: [] };
    report.cases.push(c);
    const ctx = await browser.newContext({ viewport: { width: w, height: h }, deviceScaleFactor: dpr, hasTouch: w < 900, isMobile: w < 900 });
    const page = await ctx.newPage();
    page.on('pageerror', e => c.errors.push(String(e)));
    await page.goto(url, { waitUntil: 'load' });
    await page.waitForFunction(() => !document.getElementById('intro'), null, { timeout: 15000 }).catch(() => {});
    const geo = await page.evaluate(() => { const r = document.getElementById('fz').getBoundingClientRect(); return { top: r.top + scrollY, h: r.height }; });
    c.active = await page.evaluate(() => document.getElementById('fz').classList.contains('fz-on'));
    if (c.active) {
      c.stages = [];
      for (let n = 0; n < 3; n++) {
        await page.evaluate(y => scrollTo(0, y), Math.round(geo.top + HOLD[n] * (geo.h - h)));
        await page.waitForTimeout(900);
        const cut = await page.evaluate(() => [...document.querySelectorAll('#fz .fz-step.on :is(.fz-n,.fz-l,.fz-c), #tractionH')]
          .map(e => [e.className || e.id, e.getBoundingClientRect()]).filter(([, r]) => r.height && (r.top < -1 || r.bottom > innerHeight + 1)).map(([k, r]) => `${k} ${Math.round(r.top)}..${Math.round(r.bottom)}`));
        c.stages.push({ stage: n, cut });
        if (cut.length) fail(`${id} stage ${n + 1}: text outside the pinned stage`, cut);
      }
    } else {
      c.static = await page.evaluate(() => ({ captions: [...document.querySelectorAll('.fz-c')].map(p => p.getBoundingClientRect().height > 0) }));
      if (!c.static.captions.every(Boolean)) fail(`${id} static fallback`, c.static);
    }
    await page.evaluate(t => scrollTo(0, t), geo.top); await page.waitForTimeout(400);
    await page.screenshot({ path: `${out}/${id}.png` });
    if (c.errors.length) fail(`${id} page errors`, c.errors);
    console.log(id, JSON.stringify({ active: c.active, static: c.static || null }));
    await ctx.close();
  }
} finally { await browser.close(); }
report.passed = report.failing.length === 0;
await writeFile(`${out}/funnel.json`, JSON.stringify(report, null, 1));
console.log(report.passed ? 'PASS' : `FAIL (${report.failing.length})`);
for (const f of report.failing.slice(0, 40)) console.log('  ', f.what, JSON.stringify(f.detail)?.slice(0, 200) ?? '');
process.exitCode = report.passed ? 0 : 1;
