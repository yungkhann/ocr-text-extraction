// Measures how readable the header is on every sampled frame, not only at rest:
//   - still: every scroll position in 48px steps, bottom to top (scrolling up keeps the header shown), each sampled
//     once the page has stopped moving;
//   - scroll: wheel input down the whole page and back up (touch-size screens scroll natively), so Lenis, the theme
//     swaps and the hide/reveal run as they do for a visitor; several samples follow each input;
//   - menu (screens up to 1080px): the overlay's open and close fades at three scroll positions, with CSS time slowed
//     tenfold through the DevTools protocol so the 0.45 s fades are sampled densely.
// Each sample reads the animated computed colours (nav links, menu button, the two logo images' opacities, the header
// backdrop ::before and the menu overlay) and screenshots the page under the header with the header hidden (the whole
// viewport: a clipped shot taken while Lenis is still scrolling can slip above the page top). A helper
// page composites backdrop and overlay over those pixels and takes text contrast per pixel inside each element's box;
// the 5th-percentile value is reported. The state is read before and after the screenshot; each reading is measured
// and the worse result kept. A reading is used only if the page did not scroll during the sample or its backdrop is
// opaque (then the pixels underneath do not matter); otherwise the sample counts as "moving" and is skipped.
// Pass: links >= 4.5:1, logo and menu button >= 3:1 on every measured sample.
// One browser launch.
//
// Usage: node tools/qa/nav-contrast.mjs --url http://127.0.0.1:4317/ [--out studio/evidence/cycle-N/nav-contrast]
//        [--sizes 1440x1000,768x1024,390x844] [--style "<css>"]   (--style injects CSS, to check the tool can fail)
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
const out = args.out ? resolve(args.out) : null;
const sizes = String(args.sizes || '1440x1000,768x1024,390x844').split(',').map(s => s.split('x').map(Number));
const MIN = { link: 4.5, logo: 3, menu: 3 };
if (out) await mkdir(out, { recursive: true });

// runs in the page under test: what is drawn in the header right now
function collect() {
  const h = document.getElementById('hdr'), hr = h.getBoundingClientRect();
  if (hr.bottom <= 1) return null;
  const box = r => [r.left, r.top, r.width, r.height];
  // on screen, and not under something drawn above the header (the intro overlay, for one)
  const seen = r => r.width > 0 && r.height > 0 && r.bottom > 0 && r.top < innerHeight
    && h.contains(document.elementFromPoint(Math.min(innerWidth - 1, Math.max(0, r.left + r.width / 2)), Math.min(innerHeight - 1, Math.max(0, r.top + r.height / 2))));
  // the backdrop is the header's ::before, or the floating capsule's glass (.hdr-in::before, since 2026-11-05); its
  // blur is not modelled, so the sharp page pixels under it stay the worst case
  const bs = getComputedStyle(h.querySelector('.hdr-in') || h, '::before'), wrap = document.querySelector('.nav-wrap'), ws = getComputedStyle(wrap);
  const overlay = ws.position === 'fixed' && ws.visibility !== 'hidden' ? { color: ws.backgroundColor, opacity: +ws.opacity, box: box(wrap.getBoundingClientRect()) } : null;
  const els = [];
  // in the open mobile menu the links sit on the overlay and fade in with it, so only bar links are measured
  if (ws.position !== 'fixed') for (const a of document.querySelectorAll('#nav a')) {
    const r = a.getBoundingClientRect();
    // a link drawn as a button (the capsule's call to action) sits on its own ground
    if (seen(r)) els.push({ kind: 'link', name: a.textContent, box: box(r), color: getComputedStyle(a).color, ground: getComputedStyle(a).backgroundColor });
  }
  const mb = document.getElementById('menuBtn');
  if (getComputedStyle(mb).display !== 'none') {
    const r = mb.getBoundingClientRect();
    if (seen(r)) els.push({ kind: 'menu', name: 'menu button', box: box(r), color: getComputedStyle(mb.querySelector('span')).backgroundColor });
  }
  const brand = document.querySelector('.brand'), r = brand.getBoundingClientRect();
  if (seen(r)) els.push({ kind: 'logo', name: 'logo', box: box(r), navy: +getComputedStyle(brand.querySelector('.logo-navy')).opacity, paper: +getComputedStyle(brand.querySelector('.logo-paper')).opacity });
  return { y: Math.round(scrollY), theme: h.dataset.theme, cls: h.className, clip: [0, Math.max(0, hr.top), innerWidth, Math.min(innerHeight, hr.bottom) - Math.max(0, hr.top)],
    before: { color: bs.backgroundColor, opacity: +bs.opacity }, overlay, els };
}

// runs in the helper page: contrast of each element against the composited backdrop, per pixel
async function measure({ png, st }) {
  const im = new Image(); im.src = 'data:image/png;base64,' + png; await im.decode();
  const cv = document.createElement('canvas'); cv.width = im.width; cv.height = im.height;
  const g = cv.getContext('2d', { willReadFrequently: true }); g.drawImage(im, 0, 0);
  const px = g.getImageData(0, 0, cv.width, cv.height).data;
  const rgba = s => { const m = s.match(/[\d.]+/g).map(Number); return [m[0], m[1], m[2], m.length > 3 ? m[3] : 1]; };
  const mix = (a, b, t) => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, a[2] + (b[2] - a[2]) * t];
  const lum = c => { const f = v => { v /= 255; return v <= .03928 ? v / 12.92 : ((v + .055) / 1.055) ** 2.4; }; return .2126 * f(c[0]) + .7152 * f(c[1]) + .0722 * f(c[2]); };
  const ratio = (a, b) => { const x = lum(a), y = lum(b); return (Math.max(x, y) + .05) / (Math.min(x, y) + .05); };
  const bf = rgba(st.before.color), bk = st.before.opacity * bf[3], ov = st.overlay ? rgba(st.overlay.color) : null, ok = st.overlay ? st.overlay.opacity * ov[3] : 0;
  const NAVY = [0, 32, 96], PAPER = [242, 245, 248], oy = 0; // the shot is the whole viewport
  const res = [];
  for (const e of st.els) {
    const [x0, y0, w, h] = e.box, vals = [];
    for (let y = Math.max(0, Math.floor(y0 - oy)); y < Math.min(cv.height, Math.ceil(y0 - oy + h)); y++)
      for (let x = Math.max(0, Math.floor(x0)); x < Math.min(cv.width, Math.ceil(x0 + w)); x++) {
        const i = (y * cv.width + x) * 4;
        let bg = mix([px[i], px[i + 1], px[i + 2]], bf, bk);
        const ob = st.overlay?.box;
        if (ov && x >= ob[0] && x < ob[0] + ob[2] && y + oy >= ob[1] && y + oy < ob[1] + ob[3]) bg = mix(bg, ov, ok);
        if (e.ground) { const gc = rgba(e.ground); if (gc[3] > 0) bg = mix(bg, gc, gc[3]); }
        let fg;
        if (e.kind === 'logo') fg = mix(mix(bg, NAVY, e.navy), PAPER, e.paper);
        else { const c = rgba(e.color); fg = mix(bg, c, c[3]); }
        vals.push(ratio(fg, bg));
      }
    if (!vals.length) continue;
    vals.sort((a, b) => a - b);
    res.push({ kind: e.kind, name: e.name, p5: +vals[Math.floor(vals.length * .05)].toFixed(2), median: +vals[vals.length >> 1].toFixed(2),
      text: e.kind === 'logo' ? `navy ${e.navy} / paper ${e.paper}` : e.color, backdrop: `${st.before.color} x ${st.before.opacity}`, theme: st.theme, y: st.y });
  }
  return res;
}

const browser = await chromium.launch();
const report = { url, thresholds: MIN, injectedStyle: args.style || null, cases: {}, failing: [] };
try {
  const helper = await (await browser.newContext()).newPage();
  for (const [w, h] of sizes) for (const motion of ['no-preference', 'reduce']) {
    const id = `${w}x${h}-${motion}`;
    const ctx = await browser.newContext({ viewport: { width: w, height: h }, reducedMotion: motion, hasTouch: w < 700, isMobile: w < 700, deviceScaleFactor: 1 });
    const page = await ctx.newPage();
    const errors = [];
    page.on('pageerror', e => errors.push(String(e)));
    await page.goto(url, { waitUntil: 'load' });
    if (args.style) await page.addStyleTag({ content: args.style });
    await page.waitForFunction(() => !document.getElementById('intro'), null, { timeout: 20000 }); // the once-per-session intro
    await page.waitForTimeout(400);
    const c = report.cases[id] = { samples: 0, measured: 0, min: {}, worst: {}, menu: [], errors };
    let n = 0;
    const sample = async (phase) => {
      const t = Date.now(), st = await page.evaluate(collect);
      c.samples++;
      if (!st || st.clip[3] < 2 || !st.els.length) return;
      const png = (await page.screenshot({ style: '#hdr{opacity:0!important}' })).toString('base64');
      const st2 = await page.evaluate(collect);
      const moved = st2 ? Math.abs(st2.y - st.y) : 0;
      const usable = [st, st2].filter(x => x && x.els.length && (moved <= 1 || x.before.opacity >= 1));
      if (!usable.length) { c.moving = (c.moving || 0) + 1; return; }
      const res = [];
      for (const x of usable) for (const r of await helper.evaluate(measure, { png, st: x })) {
        const same = res.find(q => q.kind === r.kind && q.name === r.name);
        if (!same) res.push(r); else if (r.p5 < same.p5) Object.assign(same, r);
      }
      c.measured++;
      c.maxMoved = Math.max(c.maxMoved || 0, moved);
      for (const r of res) {
        const k = r.kind;
        if (!(k in c.min) || r.p5 < c.min[k]) {
          c.min[k] = r.p5; c.worst[k] = { phase, y: st.y, theme: st.theme, cls: st.cls, backdrop: st.before.opacity, overlay: st.overlay?.opacity ?? null, name: r.name, p5: r.p5 };
          if (out) await page.screenshot({ path: `${out}/${id}-worst-${k}.jpg`, type: 'jpeg', quality: 80 });
        }
        if (r.p5 < MIN[k]) report.failing.push({ case: id, phase, cls: st.cls, overlay: st.overlay?.opacity ?? null, moved, ...r, ms: Date.now() - t });
      }
      n++;
    };
    const total = await page.evaluate(() => document.documentElement.scrollHeight);
    // every scroll position at rest, bottom to top
    const still = () => page.evaluate(() => new Promise(res => { let last = -1, same = 0; const t0 = performance.now();
      const tick = () => { const y = scrollY; same = y === last ? same + 1 : 0; last = y; if (same >= 3 || performance.now() - t0 > 1500) res(); else requestAnimationFrame(tick); }; requestAnimationFrame(tick); }));
    await page.evaluate(t => scrollTo(0, t), total); await page.waitForTimeout(800);
    for (let y = total - h; y >= 0; y -= 48) {
      await page.evaluate(y => scrollTo(0, y), y);
      await still();
      await sample('still');
    }
    await page.evaluate(() => scrollTo(0, 0)); await page.waitForTimeout(800);
    // scroll down the page and back up, sampling while things move
    const touch = w < 700, stepPx = Math.round(h * .36), reduce = motion === 'reduce';
    await page.mouse.move(w / 2, h / 2);
    for (const dir of [1, -1]) {
      for (let guard = 0; guard < 160; guard++) {
        const before = await page.evaluate(() => scrollY);
        if (touch) await page.evaluate(([d, r]) => scrollBy({ top: d, behavior: r ? 'auto' : 'smooth' }), [dir * stepPx, reduce]);
        else await page.mouse.wheel(0, dir * stepPx);
        for (const wait of [0, 70, 160, 320]) { if (wait) await page.waitForTimeout(wait); await sample(dir > 0 ? 'scroll-down' : 'scroll-up'); }
        const after = await page.evaluate(() => scrollY);
        if (dir > 0 && after + h >= total - 4 || dir < 0 && after <= 0 || Math.abs(after - before) < 2 && guard > 2) break;
      }
      await page.waitForTimeout(600);
    }
    // the mobile menu's fades, at the top, over a dark section and over a light one
    if (w <= 1080) {
      const cdp = await ctx.newCDPSession(page);
      await cdp.send('Animation.enable');
      const spots = await page.evaluate(() => {
        const s = [...document.querySelectorAll('main > section[data-theme]')];
        const dark = s.find(x => x.dataset.theme === 'dark'), light = s.find((x, i) => i > 0 && x.dataset.theme === 'light');
        return [['top', 0], ['dark section', dark ? dark.offsetTop + 200 : null], ['light section', light ? light.offsetTop + 200 : null]].filter(x => x[1] !== null);
      });
      for (const [where, y] of spots) {
        await page.evaluate(y => scrollTo(0, y + 160), y); await page.waitForTimeout(500);
        await page.evaluate(() => scrollBy(0, -160)); await page.waitForTimeout(900); // scrolling up reveals the header
        await cdp.send('Animation.setPlaybackRate', { playbackRate: .1 });
        const m = { where, open: 0, close: 0 };
        await page.click('#menuBtn');
        for (const end = Date.now() + 5600; Date.now() < end; await page.waitForTimeout(30)) { await sample(`menu-open @ ${where}`); m.open++; }
        await page.keyboard.press('Escape');
        for (const end = Date.now() + 5600; Date.now() < end; await page.waitForTimeout(30)) { await sample(`menu-close @ ${where}`); m.close++; }
        await cdp.send('Animation.setPlaybackRate', { playbackRate: 1 });
        await page.waitForTimeout(700);
        c.menu.push(m);
      }
    }
    await ctx.close();
    console.log(id, JSON.stringify({ samples: c.samples, measured: c.measured, moving: c.moving || 0, min: c.min, errors: errors.length }));
  }
} finally { await browser.close(); }

report.passed = report.failing.length === 0 && Object.values(report.cases).every(c => !c.errors.length && c.measured > 0);
if (out) await writeFile(`${out}/nav-contrast.json`, JSON.stringify(report, null, 1));
console.log(report.passed ? 'PASS' : `FAIL: ${report.failing.length} samples under threshold`);
for (const f of report.failing.slice(0, 12)) console.log('  ', JSON.stringify(f));
process.exitCode = report.passed ? 0 : 1;
