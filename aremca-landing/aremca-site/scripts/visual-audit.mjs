import { chromium } from '../tooling/visual-qa/node_modules/playwright/index.mjs';
import AxeBuilder from '../tooling/visual-qa/node_modules/@axe-core/playwright/dist/index.mjs';
import { readFile } from 'node:fs/promises';
import { resolve, relative } from 'node:path';
import { randomUUID } from 'node:crypto';
import { args, config, fingerprint, hash, save, within } from './lib.mjs';

const a = args(process.argv.slice(2), ['--root', '--out', '--config']);
const root = resolve(a.root ?? '.');
const c = await config(root);
// An alternate config is useful for regression fixtures; the chosen file is hashed too.
const qa = a.config ? JSON.parse(await readFile(await within(root, a.config), 'utf8')) : c.qa;
const base = new URL(qa.baseURL);
if (!['localhost', '127.0.0.1', '[::1]'].includes(base.hostname) || base.protocol !== 'http:' || base.username || base.password) throw new Error('QA requires a local HTTP server, without credentials');
if (!qa.routes?.length || !qa.viewports?.length || !qa.reducedMotion) throw new Error('Routes, viewports and reducedMotion=true are required');
if (![1440, 768, 390].every(w => qa.viewports.some(v => v.width === w))) throw new Error('Include 1440, 768 and 390px viewports');
const ids = new Set();
for (const route of qa.routes) {
  if (!/^[a-z0-9-]+$/.test(route.name) || ids.has(route.name)) throw new Error('Route names must be unique lowercase slugs');
  ids.add(route.name);
  const url = new URL(route.path, base);
  if (url.origin !== base.origin) throw new Error('Route escapes local origin');
  if (!route.steps?.some(s => ['visible', 'text', 'url'].includes(s.action))) throw new Error(`Add smoke assertions for ${route.name}`);
}
const runId = randomUUID();
const out = await within(root, a.out ?? `studio/evidence/${new Date().toISOString().replace(/[:.]/g, '-')}-${runId.slice(0, 8)}`);
const source = await fingerprint(root, c);
const report = { version: 1, runId, generatedAt: new Date().toISOString(), source, qaHash: hash(JSON.stringify(qa)), baseURL: base.href, automatedPassed: false, visualStatus: 'pending', captures: [], cases: [], issues: [] };
const add = (kind, detail, caseId) => report.issues.push({ kind, detail, caseId });
let browser;
try {
  browser = await chromium.launch({ headless: true });
  report.browser = browser.version();
  for (const route of qa.routes) for (const viewport of qa.viewports) for (const motion of ['no-preference', 'reduce']) {
    const caseId = `${route.name}-${viewport.width}-${motion}`;
    const context = await browser.newContext({ viewport, reducedMotion: motion, deviceScaleFactor: 1, isMobile: viewport.width < 500, hasTouch: viewport.width < 800, serviceWorkers: 'block', acceptDownloads: false });
    await context.routeWebSocket('**/*', socket => {
      const url = new URL(socket.url());
      const local = ['localhost', '127.0.0.1', '[::1]'].includes(url.hostname) && url.port === base.port;
      if (local) socket.connectToServer();
      else { add('blocked-external-websocket', `${url.origin}${url.pathname}`, caseId); socket.close(); }
    });
    await context.route('**/*', async r => {
      const request = r.request();
      const url = new URL(request.url());
      if (url.origin === base.origin || ['data:', 'blob:'].includes(url.protocol)) return r.continue();
      if (!request.isNavigationRequest() && request.method() === 'GET' && (qa.allowExternalAssetOrigins ?? []).includes(url.origin)) return r.continue();
      add('blocked-external-request', `${request.method()} ${url.origin}${url.pathname}`, caseId);
      return r.abort('blockedbyclient');
    });
    const page = await context.newPage();
    page.setDefaultTimeout(qa.timeoutMs ?? 15000);
    page.on('console', msg => { if (msg.type() === 'error') add('console', msg.text(), caseId); });
    page.on('pageerror', error => add('runtime', error.message, caseId));
    page.on('response', response => { if (response.status() >= 400) add('http', `${response.status()} ${response.url()}`, caseId); });
    page.on('requestfailed', request => add('network', `${request.url()}: ${request.failure()?.errorText}`, caseId));
    const state = { caseId, route: route.path, viewport, motion, assertions: [], metrics: null };
    report.cases.push(state);
    async function capture(label) {
      if (!/^[a-z0-9-]+$/.test(label)) throw new Error('Screenshot labels must be lowercase slugs');
      const id = `${caseId}-${label}`;
      if (report.captures.some(x => x.id === id)) throw new Error(`Duplicate screenshot label: ${label}`);
      // Check each captured state, including menus, dialogs and form feedback.
      const layout = await page.evaluate(() => ({
        overflow: document.documentElement.scrollWidth > innerWidth + 1,
        offenders: [...document.querySelectorAll('body *')].filter(e => { const r = e.getBoundingClientRect(); return r.width > 0 && (r.right > innerWidth + 1 || r.left < -1); }).slice(0, 12).map(e => `${e.tagName.toLowerCase()}${e.id ? '#' + e.id : ''}`),
        brokenImages: [...document.images].filter(i => !i.complete || i.naturalWidth === 0).map(i => i.getAttribute('src'))
      }));
      if (layout.overflow) add('overflow', layout.offenders.join(', '), caseId);
      if (layout.brokenImages.length) add('broken-image', layout.brokenImages.join(', '), caseId);
      const axe = await new AxeBuilder({ page }).withTags(qa.axeTags ?? ['wcag2a', 'wcag2aa', 'wcag21aa', 'wcag22aa']).analyze();
      for (const v of axe.violations) add('accessibility', { id: v.id, impact: v.impact, help: v.help, targets: v.nodes.map(n => n.target), helpUrl: v.helpUrl }, caseId);
      const path = await within(root, resolve(out, `${id}.png`));
      // Settled states only: finite CSS transitions and animations are fast-forwarded to their end for the capture
      // (infinite ones restart after it). With a transition in flight, Chromium's full-page renderer can paint stale colours.
      await page.screenshot({ path, fullPage: true, animations: 'disabled', timeout: qa.timeoutMs ?? 15000 });
      report.captures.push({ id, caseId, label, path: relative(root, path), sha256: hash(await readFile(path)), layout });
    }
    try {
      const response = await page.goto(new URL(route.path, base).href, { waitUntil: 'load', timeout: qa.timeoutMs ?? 15000 });
      if (!response?.ok()) throw new Error(`Route load failed: ${response?.status()}`);
      await page.evaluate(() => document.fonts.ready);
      // Trigger lazy assets and scroll reveals before taking full-page evidence.
      await page.evaluate(async () => {
        const stop = Math.min(document.documentElement.scrollHeight, 30000);
        for (let y = 0; y < stop; y += innerHeight * .8) { scrollTo(0, y); await new Promise(r => setTimeout(r, 40)); }
        scrollTo(0, 0);
      });
      await page.waitForTimeout(qa.settleMs ?? 250);
      await capture('initial');
      for (const step of route.steps ?? []) {
        if (step.minWidth && viewport.width < step.minWidth || step.maxWidth && viewport.width > step.maxWidth) continue;
        const locator = step.selector ? page.locator(step.selector) : null;
        switch (step.action) {
          case 'click': await locator.click(); break;
          case 'fill': await locator.fill(step.value); break;
          case 'press': await (locator ?? page.locator('body')).press(step.key); break;
          case 'visible': await locator.waitFor({ state: 'visible' }); break;
          case 'hidden': await locator.waitFor({ state: 'hidden' }); break;
          case 'text': await locator.filter({ hasText: step.value }).waitFor({ state: 'visible' }); break;
          case 'url': await page.waitForURL(new URL(step.value, base).href); break;
          case 'screenshot': await page.waitForTimeout(qa.settleMs ?? 250); await capture(step.name); break;
          default: throw new Error(`Unsupported step: ${step.action}`);
        }
        state.assertions.push({ action: step.action, selector: step.selector, passed: true });
      }
      state.metrics = await page.evaluate(() => {
        const n = performance.getEntriesByType('navigation')[0];
        return { domContentLoadedMs: Math.round(n.domContentLoadedEventEnd), transferBytes: performance.getEntriesByType('resource').reduce((s, r) => s + r.transferSize, n.transferSize) };
      });
      for (const [metric, limit] of Object.entries(qa.budgets ?? {})) {
        if (!(metric in state.metrics)) throw new Error(`Unknown performance budget: ${metric}`);
        if (state.metrics[metric] > limit) add('performance-budget', `${metric}: ${state.metrics[metric]} > ${limit}`, caseId);
      }
    } catch (error) { add('case-failure', error.message, caseId); }
    finally { await context.close(); }
  }
} catch (error) { add('harness', error.message, 'setup'); }
finally { await browser?.close(); }
if ((await fingerprint(root, c)).digest !== source.digest) add('stale-source', 'Source changed during browser QA', 'setup');
report.automatedPassed = report.issues.length === 0 && report.captures.length >= qa.routes.length * qa.viewports.length * 2;
await save(resolve(out, 'report.json'), report, root);
const md = [`# Browser QA`, `Run: ${runId}`, `Automated checks: ${report.automatedPassed ? 'PASS' : 'FAIL'}`, `Visual review: PENDING (open every screenshot before recording a verdict)`, `Browser: ${report.browser ?? 'unavailable'}`, ``, ...report.captures.map(s => `- [${s.id}](${s.id}.png)`), ``, `Issues:`, ...report.issues.map(i => `- ${i.caseId} / ${i.kind}: ${typeof i.detail === 'string' ? i.detail : JSON.stringify(i.detail)}`), ``, `DCL and transferred bytes are local lab signals, not Core Web Vitals or a GPU benchmark.`].join('\n');
await save(resolve(out, 'report.md'), md + '\n', root);
console.log(`${report.automatedPassed ? 'PASS' : 'FAIL'}: ${report.cases.length} cases, ${report.captures.length} screenshots, ${report.issues.length} issues.\n${resolve(out, 'report.json')}`);
process.exitCode = report.automatedPassed ? 0 : 1;
