// Opens Metal Explorer's detail states, which the page-level audit never reaches, and checks them:
//   - copper: every learning-trail step, a technology with its hotspots and part badges ("Where it's used"), and the
//     Kazakhstan profile on the supply map; argon: the "How is it bought and sold?" ladder with a rung selected;
//   - each state gets a screenshot of the explorer panel, an axe scan (WCAG 2.2 AA) of that panel, and a scan of
//     every element's computed colours for the retired interface gold (#FFD36B, #C9962E). SVG illustration art
//     (including the small previews inside technology cards) is listed separately: gold there is depiction (a sun, a
//     lightning bolt), not interface. The top-three rank colours (#FF4D4F, #FF8A3D, #FFC53D) are data and not scanned;
//   - the footer gap between the logo row and the Sources toggle (at least 12px), and the periodic-table intro on
//     narrow screens (inside the viewport, not inside the sideways scroller), at several widths;
//   - phones and touch (P1-21 to P1-24): below 600px a "Find an element" list is the default, every element opens
//     from it with rows of at least 44x44px and text of at least 14px, the full table is one tap away, the hint
//     works on touch, the H1 reads "Metal Explorer", a visible link leads back to ../index.html, deep links such
//     as #Zr open that story (on load and on hashchange) with focus on its heading, #table stays an ordinary
//     anchor, all eight copper steps open by click and by keyboard, and no width scrolls sideways.
// Reduced motion for settled states. One browser launch.
//
// Usage: node tools/qa/explorer-checks.mjs --url http://127.0.0.1:4317/metal-explorer/index.html
//        [--out studio/evidence/cycle-N/explorer]
import { createRequire } from 'node:module';
import { mkdir, writeFile } from 'node:fs/promises';
import { resolve } from 'node:path';
const require = createRequire(resolve('tooling/visual-qa/package.json'));
const { chromium } = require('playwright');
const axe = require('@axe-core/playwright'), AxeBuilder = axe.default || axe.AxeBuilder || axe;

const args = Object.fromEntries(process.argv.slice(2).reduce((a, v, i, all) => {
  if (v.startsWith('--')) a.push([v.slice(2), all[i + 1] && !all[i + 1].startsWith('--') ? all[i + 1] : true]);
  return a;
}, []));
const url = args.url || 'http://127.0.0.1:4317/metal-explorer/index.html';
const out = resolve(args.out || 'studio/evidence/explorer');
await mkdir(out, { recursive: true });
const report = { url, states: [], footer: [], tableIntro: [], phone: [], deepLinks: [], copperSteps: [], failing: [] };
const fail = (what, detail) => report.failing.push({ what, detail });

// runs in the page: elements whose computed colours use the retired gold
function goldScan(scope) {
  const GOLD = ['rgb(255, 211, 107)', 'rgb(201, 150, 46)'];
  const props = ['color', 'background-color', 'border-top-color', 'border-left-color', 'outline-color', 'fill', 'stroke', 'accent-color', 'box-shadow', 'background-image'];
  const ui = [], art = [];
  for (const el of document.querySelectorAll(scope + ', ' + scope + ' *')) {
    const cs = getComputedStyle(el);
    if (cs.display === 'none' || cs.visibility === 'hidden') continue;
    const hit = props.filter(p => GOLD.some(g => cs.getPropertyValue(p).includes(g)));
    if (!hit.length) continue;
    const r = el.getBoundingClientRect(); if (!r.width && !r.height) continue;
    // illustration art: shapes and text inside an inline SVG figure, other than the interactive hotspots
    const inArt = el.closest('svg') && !el.closest('.hs');
    (inArt ? art : ui).push(`${el.tagName.toLowerCase()}${el.className && typeof el.className === 'string' ? '.' + el.className.trim().split(/\s+/).join('.') : ''} [${hit.join(', ')}]`);
  }
  return { ui: [...new Set(ui)], art: [...new Set(art)] };
}

const browser = await chromium.launch();
try {
  for (const [w, h] of [[1440, 1000], [768, 1024], [390, 844], [360, 640]]) {
    const ctx = await browser.newContext({ viewport: { width: w, height: h }, reducedMotion: 'reduce', hasTouch: w < 800, isMobile: w < 500, deviceScaleFactor: 1 });
    const page = await ctx.newPage();
    const errors = [];
    page.on('pageerror', e => errors.push(String(e)));
    page.on('console', m => { if (m.type() === 'error') errors.push(m.text()); });
    await page.goto(url, { waitUntil: 'load' });
    await page.waitForTimeout(1500);
    const state = async (name, prepare) => {
      if (prepare) await prepare();
      await page.waitForTimeout(700);
      const file = `${w}-${name}.png`;
      await page.locator('#explore').screenshot({ path: `${out}/${file}`, animations: 'disabled' });
      const axe = await new AxeBuilder({ page }).include('#explore').withTags(['wcag2a', 'wcag2aa', 'wcag21aa', 'wcag22aa']).analyze();
      const gold = await page.evaluate(goldScan, '#explore');
      const s = { width: w, name, file, axe: axe.violations.map(v => ({ id: v.id, impact: v.impact, nodes: v.nodes.length, targets: v.nodes.slice(0, 4).map(n => n.target.join(' ')) })), goldUI: gold.ui, goldArt: gold.art };
      report.states.push(s);
      if (s.axe.length) fail(`axe ${w} ${name}`, s.axe);
      if (s.goldUI.length) fail(`gold interface ${w} ${name}`, s.goldUI);
    };
    const step = label => () => page.locator('#steps button.step', { hasText: label }).first().click();
    // the page-wide basics at every width: one name, a way home, the touch hint, nothing sideways
    const basics = await page.evaluate(() => {
      const home = [...document.querySelectorAll('.topnav a[href="../index.html"]')].filter(a => !a.classList.contains('brand')).map(a => { const r = a.getBoundingClientRect(), cs = getComputedStyle(a); return { text: a.textContent.replace(/\s+/g, ' ').trim(), visible: r.width > 0 && r.height > 0 && cs.visibility !== 'hidden' && r.right <= innerWidth + 1 && r.left >= -1, w: Math.round(r.width), h: Math.round(r.height) }; });
      return { h1: document.querySelector('.hero h1').textContent.replace(/\s+/g, ' ').trim(), home, hint: document.getElementById('pinfo')?.textContent || '', overflow: document.documentElement.scrollWidth - innerWidth };
    });
    if (basics.h1 !== 'Metal Explorer') fail(`H1 ${w}`, basics.h1);
    if (!basics.home.some(a => a.visible && /AREMCA/.test(a.text))) fail(`visible home link ${w}`, basics.home);
    if (w < 600 && !basics.home.some(a => a.visible && a.h >= 44 && a.w >= 44)) fail(`home link touch target ${w}`, basics.home);
    if (!basics.hint.includes('Tap or click any element to open its story.') || /hover an element/i.test(basics.hint)) fail(`table hint ${w}`, basics.hint);
    if (basics.overflow > 0) fail(`horizontal overflow ${w}`, `${basics.overflow}px`);
    // phones: the "Find an element" list is the default and opens every element; the full table is one tap away
    if (w < 600) {
      const ph = await page.evaluate(() => {
        const L = document.getElementById('pflist'), rows = L ? [...L.querySelectorAll('button')] : [], tileEls = [...document.querySelectorAll('#groups .ptgrid button.pe')], tiles = tileEls.map(b => b.dataset.s || b.querySelector('.s')?.textContent);
        const vis = el => !!el && el.getClientRects().length > 0 && !el.closest('[hidden]');
        const small = [], tinyText = [];
        for (const b of rows) { const r = b.getBoundingClientRect(); if (r.width < 44 || r.height < 44) small.push(`${b.dataset.s} ${Math.round(r.width)}x${Math.round(r.height)}`);
          for (const t of b.querySelectorAll('span')) { const f = parseFloat(getComputedStyle(t).fontSize); if (f < 14) tinyText.push(`${b.dataset.s} ${f}px`); } }
        const controls = [...document.querySelectorAll('#groups .ptmode button, #pfq, #groups .ptleg button')].filter(vis).map(b => { const r = b.getBoundingClientRect(); return { el: b.id || b.textContent.trim(), w: Math.round(r.width), h: Math.round(r.height), font: parseFloat(getComputedStyle(b).fontSize) }; });
        return { listVisible: vis(L), tableVisible: vis(document.querySelector('#groups .ptscroll')), rows: rows.length, missing: tiles.filter(s => !rows.some(b => b.dataset.s === s)), small, tinyText,
          smallControls: controls.filter(c => c.w < 44 || c.h < 44), tinyControls: controls.filter(c => c.font < 14) };
      });
      // every row opens its own story, with focus on the story heading
      const opened = await page.evaluate(() => {
        // the story heading uses the table tile's name (Graphite for C, Iron ore for Fe), so compare with that
        const story = Object.fromEntries([...document.querySelectorAll('#groups .ptgrid button.pe')].map(t => [t.dataset.s || t.querySelector('.s')?.textContent, t.getAttribute('aria-label')]));
        const bad = []; for (const s of [...document.querySelectorAll('#pflist button')].map(b => b.dataset.s)) {
          const b = document.querySelector(`#pflist button[data-s="${s}"]`); b.click();
          const h = document.querySelector('#ename h2'), name = story[s];
          if (!h || h.textContent !== name || document.activeElement !== h) bad.push(`${s}: ${h && h.textContent} focus=${document.activeElement && document.activeElement.tagName}`); }
        return bad; });
      // search: typing narrows the list and Enter opens the best match
      await page.fill('#pfq', 'zirconium');
      const searchRows = await page.locator('#pflist li:not([hidden]) button').evaluateAll(bs => bs.map(b => b.dataset.s));
      await page.press('#pfq', 'Enter');
      const searchOpen = await page.evaluate(() => ({ h: document.querySelector('#ename h2')?.textContent, focus: document.activeElement === document.querySelector('#ename h2') }));
      await page.fill('#pfq', '');
      // the full table, one tap away, and back
      await page.locator('#groups .ptmode button[data-v="table"]').click();
      const tableShown = await page.evaluate(() => { const t = document.querySelector('#groups .ptscroll'); return !!t && t.getClientRects().length > 0 && !t.hidden && document.querySelectorAll('#groups .ptgrid button.pe').length; });
      await page.locator('#groups .ptmode button[data-v="list"]').click();
      const listBack = await page.locator('#pflist').isVisible();
      const r = { width: w, ...ph, opened: opened.length, notOpened: opened, searchRows, searchOpen, tableShown, listBack };
      report.phone.push(r);
      if (!ph.listVisible || ph.tableVisible) fail(`phone list is not the default ${w}`, { list: ph.listVisible, table: ph.tableVisible });
      if (ph.rows < 119 || ph.missing.length) fail(`phone list misses elements ${w}`, ph.missing);
      if (ph.small.length) fail(`phone rows under 44px ${w}`, ph.small.slice(0, 8));
      if (ph.tinyText.length) fail(`phone row text under 14px ${w}`, ph.tinyText.slice(0, 8));
      if (ph.smallControls.length || ph.tinyControls.length) fail(`phone picker controls ${w}`, { small: ph.smallControls, tiny: ph.tinyControls });
      if (opened.length) fail(`phone rows that do not open their story ${w}`, opened.slice(0, 8));
      if (searchRows.join() !== 'Zr' || searchOpen.h !== 'Zirconium' || !searchOpen.focus) fail(`phone search ${w}`, { searchRows, searchOpen });
      if (!tableShown) fail(`full table not reachable ${w}`, tableShown);
      if (!listBack) fail(`list not restored ${w}`, listBack);
      // start the copper walk from a fresh page, as a visitor would
      await page.goto(url, { waitUntil: 'load' });
      await page.waitForTimeout(800);
    }
    // copper: every step (the list row on phones, the table tile elsewhere)
    await page.locator('#groups button[data-s="Cu"]:visible').first().click();
    await page.locator('#explore').waitFor({ state: 'visible' });
    // all eight steps are available for copper and each opens its own question, by click and by keyboard
    // the History step opens on its timeline instead of a question heading
    const QUESTION = { 'Meet it': 'Who is this element?', History: null, 'Atom & science': 'What is inside its atom?', Superpowers: 'Why do industries choose it?', "Where it's used": 'Where does it end up?', 'Future tech': 'Which future technologies need it?', 'Where it comes from': 'Where on Earth is it found?', 'Price story': 'How has its price changed?' };
    const shown = () => page.evaluate(() => ({ q: document.querySelector('#body h3.q')?.textContent.replace(/^\d+/, '').trim() ?? (document.querySelector('#body .tlwrap svg') ? null : 'missing'), cur: document.querySelector('#steps [aria-current="step"]')?.textContent.trim(), body: (document.querySelector('#body')?.innerText || '').length, focus: document.activeElement?.closest('#steps') ? 'steps' : document.activeElement?.closest('#body') ? 'body' : document.activeElement?.tagName }));
    const labels = Object.keys(QUESTION);
    for (const [i, label] of labels.entries()) {
      const btn = page.locator('#steps button.step').nth(i);
      const enabled = await btn.isEnabled(), text = (await btn.textContent()).trim();
      await btn.focus(); await page.keyboard.press('Enter'); await page.waitForTimeout(250);
      const kb = await shown();
      const ok = enabled && text === label && kb.q === QUESTION[label] && kb.cur === label && kb.body > 80 && kb.focus === 'steps';
      report.copperSteps.push({ width: w, step: i + 1, label, enabled, keyboard: kb, ok });
      if (!ok) fail(`copper step ${i + 1} (${label}) by keyboard ${w}`, { enabled, text, ...kb });
    }
    // the arrow keys walk the trail too: back to the first step, then through to the last
    for (let i = 0; i < 8; i++) await page.keyboard.press('ArrowLeft');
    const arrowStart = await shown();
    for (let i = 0; i < 7; i++) await page.keyboard.press('ArrowRight');
    await page.waitForTimeout(250);
    const arrowEnd = await shown();
    if (arrowStart.cur !== 'Meet it' || arrowEnd.cur !== 'Price story') fail(`copper arrow keys ${w}`, { arrowStart, arrowEnd });
    for (const label of labels) {
      const ok = await page.locator('#steps button.step', { hasText: label }).first().isEnabled();
      if (!ok) { fail(`copper step disabled ${w}`, label); continue; }
      await state(label.toLowerCase().replace(/[^a-z]+/g, '-'), step(label));
      const byClick = await shown();
      if (byClick.q !== QUESTION[label] || byClick.cur !== label) fail(`copper step ${label} by click ${w}`, byClick);
      if (label === "Where it's used") {
        // open the first technology: its schematic has hotspots and numbered part badges
        const tech = page.locator('#body .futrow button, #body .tcard, #body [data-tech]').first();
        if (await tech.count()) await state('uses-technology', async () => { await tech.click(); const hs = page.locator('#body .hs').first(); if (await hs.count()) await hs.click(); });
      }
      if (label === 'Where it comes from') {
        const kz = page.locator('#body svg.cxmap path.ctry.cis').first();
        if (await kz.count()) await state('supply-cis-profile', () => kz.click({ force: true }));
      }
    }
    // argon: the "bought and sold" ladder, with a rung selected
    await page.evaluate(() => document.getElementById('tbtoggle')?.click());
    await page.waitForTimeout(400);
    const ar = page.locator('#groups button[data-s="Ar"]:visible').first();
    if (await ar.count()) {
      await ar.click();
      await page.locator('#explore').waitFor({ state: 'visible' });
      if (await page.locator('#steps button.step', { hasText: 'Price story' }).first().isEnabled()) {
        await state('argon-bought-and-sold', step('Price story'));
        const rung = page.locator('#body .rungx').nth(1);
        if (await rung.count()) await state('argon-rung-selected', () => rung.click());
      }
    }
    // footer gap
    const gap = await page.evaluate(() => {
      const logo = document.querySelector('#srcfoot .flogo').getBoundingClientRect(), src = document.querySelector('#srcfoot .srcbox summary').getBoundingClientRect();
      return Math.round(src.top - logo.bottom);
    });
    report.footer.push({ width: w, gapPx: gap });
    if (gap < 12) fail(`footer gap ${w}`, `${gap}px`);
    // deep links: on load and on hashchange, with focus on the story heading; ordinary anchors stay anchors
    for (const [how, sym, name] of [['load', 'Zr', 'Zirconium'], ['hashchange', 'Au', 'Gold'], ['hashchange', 'Cu', 'Copper'], ['anchor', 'table', 'Copper']]) {
      if (how === 'load') { await page.goto(`${url.split('#')[0]}#${sym}`, { waitUntil: 'load' }); await page.waitForTimeout(900); }
      else { await page.evaluate(h => { location.hash = h; }, sym); await page.waitForTimeout(500); }
      const d = await page.evaluate(() => { const h = document.querySelector('#ename h2'), r = h && h.getBoundingClientRect(); return { heading: h && h.textContent, focus: document.activeElement === h, inView: !!r && r.top >= 0 && r.bottom <= innerHeight, hash: location.hash }; });
      report.deepLinks.push({ width: w, how, hash: '#' + sym, ...d });
      if (d.heading !== name || (how !== 'anchor' && (!d.focus || !d.inView))) fail(`deep link #${sym} (${how}) ${w}`, d);
    }
    report.errors = (report.errors || []).concat(errors.map(e => `${w}: ${e}`));
    await ctx.close();
  }
  // the periodic-table intro on narrow screens: whole, inside the viewport, and outside the sideways scroller
  for (const w of [320, 360, 390, 430, 560, 600, 620, 640, 700]) {
    const ctx = await browser.newContext({ viewport: { width: w, height: 900 }, reducedMotion: 'reduce', hasTouch: true, isMobile: w < 500, deviceScaleFactor: 1 });
    const page = await ctx.newPage();
    await page.goto(url, { waitUntil: 'load' });
    await page.waitForTimeout(1200);
    const r = await page.evaluate(() => {
      const info = document.getElementById('pinfo'), scroller = document.querySelector('.ptscroll');
      const ir = info.getBoundingClientRect(), sr = scroller.getBoundingClientRect();
      const inScroller = scroller.contains(info), scrolls = scroller.scrollWidth > scroller.clientWidth + 1;
      // every text line of the intro must end inside the visible area
      const range = document.createRange(); let right = 0;
      for (const t of info.querySelectorAll('h3, p')) { range.selectNodeContents(t); for (const rc of range.getClientRects()) right = Math.max(right, rc.right); }
      const visibleRight = inScroller ? Math.min(innerWidth, sr.right) : innerWidth;
      return { inScroller, tableScrolls: scrolls, textRight: Math.round(right), visibleRight: Math.round(visibleRight), clipped: right > visibleRight + 1, infoWidth: Math.round(ir.width) };
    });
    report.tableIntro.push({ width: w, ...r });
    if (r.clipped) fail(`table intro clipped at ${w}`, r);
    await ctx.close();
  }
} finally { await browser.close(); }
if (report.errors?.length) fail('page errors', report.errors);
report.passed = report.failing.length === 0;
await writeFile(`${out}/explorer.json`, JSON.stringify(report, null, 1));
console.log(`phone list ${report.phone.map(p => `${p.width}:${p.rows} rows, ${p.opened ? p.opened + ' fail' : 'all open'}`).join(' ')}; deep links ${report.deepLinks.filter(d => d.focus).length}/${report.deepLinks.filter(d => d.how !== 'anchor').length} focused; copper steps ${report.copperSteps.filter(c => c.ok).length}/${report.copperSteps.length}`);
console.log(`${report.states.length} states; footer gaps ${report.footer.map(f => f.width + ':' + f.gapPx).join(' ')}; intro ${report.tableIntro.map(t => t.width + (t.clipped ? ':CLIPPED' : t.inScroller ? ':in-grid' : ':above')).join(' ')}`);
console.log(report.passed ? 'PASS' : 'FAIL'); for (const f of report.failing) console.log('  ', f.what, JSON.stringify(f.detail).slice(0, 400));
process.exitCode = report.passed ? 0 : 1;
