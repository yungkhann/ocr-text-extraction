// Measures the two Kazakhstan maps' runtime cost, for one build or two side by side (before/after), one browser launch:
//   - idle: main-thread task time per second while the licences map sits on screen with nothing moving (Chrome
//     DevTools Protocol Performance.getMetrics, TaskDuration and ScriptDuration over 3 s);
//   - flight: frame intervals while a licence button moves the map's camera (the second button), 2.6 s;
//   - funnel: frame intervals while a wheel scrolls through the traction section (Lenis on);
//   - JS heap after both maps have been visited.
// Frame intervals are reported as the share over 25 ms, the 95th percentile and the worst.
// --gpu draws WebGL on this machine's GPU (ANGLE Metal, macOS) instead of SwiftShader on the CPU; the renderer string is
// recorded either way. Headless frame pacing is not a phone's, so treat the numbers as a comparison, not a promise.
//
// Usage: node tools/qa/map-perf.mjs --url http://127.0.0.1:4317/ [--compare http://127.0.0.1:4318/] [--gpu] [--out file.json]
import { createRequire } from 'node:module';
import { mkdir, writeFile } from 'node:fs/promises';
import { dirname, resolve } from 'node:path';
const require = createRequire(resolve('tooling/visual-qa/package.json'));
const { chromium } = require('playwright');

const args = Object.fromEntries(process.argv.slice(2).reduce((a, v, i, all) => {
  if (v.startsWith('--')) a.push([v.slice(2), all[i + 1] && !all[i + 1].startsWith('--') ? all[i + 1] : true]);
  return a;
}, []));
const urls = [args.url || 'http://127.0.0.1:4317/', ...(args.compare ? [args.compare] : [])];
const out = resolve(args.out || 'studio/evidence/map-perf.json');
const report = { gpu: !!args.gpu, viewport: '1440x900', builds: [] };
const stats = ft => { ft = ft.slice(2).sort((a, b) => a - b); return { frames: ft.length, over25ms: +(ft.filter(v => v > 25).length / ft.length).toFixed(3), p95: +ft[Math.floor(ft.length * .95)].toFixed(1), worst: +ft[ft.length - 1].toFixed(1) }; };

const browser = await chromium.launch(args.gpu ? { args: ['--use-angle=metal', '--enable-gpu', '--ignore-gpu-blocklist'] } : {});
try {
  for (const url of urls) {
    const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 } });
    await ctx.addInitScript(() => { try { sessionStorage.setItem('aremca-intro', '1'); } catch (e) {} });
    const page = await ctx.newPage();
    const cdp = await ctx.newCDPSession(page);
    await cdp.send('Performance.enable');
    const b = { url }; report.builds.push(b);
    await page.goto(url, { waitUntil: 'load' });
    b.renderer = await page.evaluate(() => { const g = document.createElement('canvas').getContext('webgl'); const e = g && g.getExtension('WEBGL_debug_renderer_info'); return e ? g.getParameter(e.UNMASKED_RENDERER_WEBGL) : null; });
    const record = () => page.evaluate(() => { window.__ft = []; window.__run = true; let last = performance.now(); const tick = t => { window.__ft.push(t - last); last = t; if (window.__run) requestAnimationFrame(tick); }; requestAnimationFrame(tick); });
    const stop = () => page.evaluate(() => { window.__run = false; return window.__ft; });
    // the licences map, settled
    await page.evaluate(() => document.getElementById('licences').scrollIntoView());
    await page.waitForTimeout(6000);
    const metric = async () => Object.fromEntries((await cdp.send('Performance.getMetrics')).metrics.map(m => [m.name, m.value]));
    const m0 = await metric(); await page.waitForTimeout(3000); const m1 = await metric();
    b.idle = { taskMsPerSecond: +((m1.TaskDuration - m0.TaskDuration) * 1000 / 3).toFixed(1), scriptMsPerSecond: +((m1.ScriptDuration - m0.ScriptDuration) * 1000 / 3).toFixed(1) };
    // a flight to the second licence
    await record(); await page.locator('button.site').nth(1).click(); await page.waitForTimeout(2600);
    b.flight = stats(await stop());
    // the funnel, scrolled by wheel
    const g = await page.evaluate(() => { const r = document.getElementById('traction').getBoundingClientRect(); return { top: r.top + scrollY, h: r.height }; });
    await page.evaluate(t => scrollTo(0, t - 900), g.top); await page.waitForTimeout(1500);
    await page.mouse.move(720, 450);
    await record();
    for (let i = 0; i < Math.ceil((g.h + 900) / 120); i++) { await page.mouse.wheel(0, 120); await page.waitForTimeout(16); }
    await page.waitForTimeout(1200);
    b.funnel = stats(await stop());
    b.heapMB = await page.evaluate(() => performance.memory ? +(performance.memory.usedJSHeapSize / 1048576).toFixed(1) : null);
    console.log(url, JSON.stringify(b));
    await ctx.close();
  }
} finally { await browser.close(); }
await mkdir(dirname(out), { recursive: true });
await writeFile(out, JSON.stringify(report, null, 1));
