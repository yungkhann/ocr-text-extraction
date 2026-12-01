// Static contract tests for the company page: approved copy, navigation, local files, data wiring, tokens.
// Run: node --test tests/site.test.mjs
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, existsSync, statSync } from 'node:fs';
import { resolve, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const html = readFileSync(resolve(root, 'index.html'), 'utf8');
const css = readFileSync(resolve(root, 'css/style.css'), 'utf8');
// inline abbreviation tags join their text as the browser does; every other tag separates words
const text = html.replace(/<script[\s\S]*?<\/script>/g, '').replace(/<\/?abbr[^>]*>/g, '').replace(/<[^>]+>/g, ' ').replace(/&amp;/g, '&').replace(/\s+/g, ' ');

// the nav follows the page's order, set by the owner's brief of 2026-10-30 (plan P1-20, register D14) and revised with
// the stakeholder comments of 2026-11-23: Archives and Method are explained in their own sections, Services is folded
// into About ("Why AREMCA"), and an Evaluation section follows Method without a nav entry of its own

test('navigation keeps the approved labels and targets, in the page order', () => {
  const nav = html.match(/<ul class="nav" id="nav">([\s\S]*?)<\/ul>/)[1];
  const links = [...nav.matchAll(/<a href="([^"]+)">([^<]+)<\/a>/g)].map(m => [m[1], m[2]]);
  assert.deepEqual(links, [
    ['#about', 'About'], ['#archives', 'Archives'], ['#platform', 'Method'], ['#licences', 'Licences'],
    ['#management', 'Management'], ['metal-explorer/index.html', 'Metal Explorer'], ['#contact', 'Contact'],
  ]);
  const order = [...html.matchAll(/<section class="[^"]*" id="([^"]+)"/g)].map(m => m[1]);
  assert.deepEqual(order, ['hero', 'about', 'archives', 'platform', 'evaluate', 'traction', 'licences', 'management', 'contact']);
  const navOrder = links.filter(([h]) => h.startsWith('#')).map(([h]) => order.indexOf(h.slice(1)));
  assert.deepEqual(navOrder, [...navOrder].sort((a, b) => a - b), 'the nav is out of the page order');
  for (const [href] of links) {
    if (href.startsWith('#')) assert.ok(html.includes(`id="${href.slice(1)}"`), `missing section ${href}`);
    else assert.ok(existsSync(resolve(root, href)), `missing page ${href}`);
  }
});

test('approved copy and figures are present verbatim', () => {
  // the stakeholder revision of 2026-11-23 (studio/input/CONTENT.md, "Stakeholder revision"): the hero headline is the
  // stakeholder's own suggestion; the founder's signed statement, the city labels and the office list are removed
  const approved = [
    // owner decisions of 2026-12-02 (.impeccable/audit/2026-12-01-owner-decisions.md): A1 hero line, A2 the claims
    // without their titles and with softened figures, A3 the two headings, A4 the team and close headings
    'Data-driven mineral exploration.', 'Soviet archives, read again in the field.',
    'What AREMCA does', 'Why AREMCA',
    'Rare earth (REE), copper, gold and tungsten potential in belts untouched since the Soviet era.',
    'AI reads some 50 million archive pages in under 1% of manual time and ranks hundreds of targets.',
    'Seven years working with Kazakhstan’s government agencies, and a proven route to new licences.',
    '19 sites explored and 4 advanced, with several licences run in parallel.',
    'Decades of geological records, read again.', 'How AREMCA evaluates ground.', 'An anomaly is not yet a mine.',
    'Four licences in Kazakhstan.',
    'Sayak', 'Skarn Au-Cu-Mo', 'Kyzylsay', 'Zr-Nb-Mo & HREE, alkaline granite', 'Tleumbet', 'Be-Zr & HREE, alkaline granite',
    'Ishimski', 'HREE & Nb-Zr, nepheline syenite',
    'How the four sites were chosen.', 'Prospects listed', 'Sites acquired and explored', 'Sites selected',
    'Management and advisory board.',
    'Former British Army strategist with 11 years operating in Central Asia.',
    'Brooks Newmark', 'Chairman', 'Former UK MP and Minister; ex-Senior Partner at Apollo Global Management.',
    'Mark Parker, MIMMM', 'Independent Qualified Person (QP)', 'Geophysicist with 52 years in mineral exploration; Competent Person.',
    'Field Marshal Lord Richards', 'Head of Advisory Board', 'Former Chief of the Defence Staff; author and expert on geostrategy and risk.',
    'Write to the AREMCA team.', 'hq@aremca.net', '© 2026 AREMCA',
  ];
  for (const s of approved) assert.ok(text.includes(s), `missing approved copy: ${s}`);
  for (const [n, v] of [['174', '174'], ['19', '19'], ['4', '4']]) assert.ok(html.includes(`data-count="${n}">${v}<`), `figure ${n} missing`);
  // removed at the stakeholder's request: the city labels, the office list and the founder's signed statement
  assert.doesNotMatch(text, /LONDON|ASTANA|London|Astana/, 'a city reference is back');
  assert.doesNotMatch(html, /class="sign"|class="fill lead"|class="info"/, 'the signed statement or the office list is back');
  // the archive figure stays at the approved 50 million until AREMCA confirms otherwise (the stakeholder note is unclear)
  assert.match(text, /50 million pages/);
  assert.doesNotMatch(text, /100 million|100M/);
});

test('website copy uses no em or en dashes', () => {
  assert.doesNotMatch(text, /[\u2013\u2014]/, 'an em or en dash is in the copy');
  const alts = [...html.matchAll(/\salt="([^"]*)"/g)].map(m => m[1]).join(' ');
  assert.doesNotMatch(alts, /[\u2013\u2014]/, 'an em or en dash is in alt text');
});

// Batch 1 of studio/plans/SIMPLIFICATION_PLAN_2026-10-30.md (decision register D22), revised 2026-11-23
test('the first screen says what and where, from approved facts only', () => {
  const hero = section('hero');
  assert.match(hero, /<h1 class="hero-h" id="heroH"><span class="hl"><span class="hl-in">Data-driven mineral exploration\.<\/span><\/span> <span class="hl"><span class="hl-in">Soviet archives, read again in the field\.<\/span><\/span><\/h1>/);
  const sub = hero.match(/<p class="hero-sub">([^<]+)<\/p>/)[1];
  assert.match(sub, /Kazakhstan/, 'the first screen says where');
  assert.doesNotMatch(sub, /tungsten|US\$|million|resource|reserve/i, 'the summary makes a claim beyond the approved set');
  // nothing on the first screen is hidden from assistive technology, and no city labels or scroll cue remain
  assert.doesNotMatch(hero, /<(?:p|div|h1)\b[^>]*aria-hidden/, 'hero text is hidden from assistive technology');
  assert.doesNotMatch(hero, /hero-cities|hero-where|ds-cue|ds-chip/);
  // owner decision B2 (2026-12-02): one button, and the second action a text link
  const buttons = [...hero.matchAll(/<a class="(?:btn [^"]+|text-link)" href="([^"]+)">([^<]+)</g)].map(m => [m[1], m[2]]);
  assert.deepEqual(buttons, [['#licences', 'See the four licences'], ['#platform', 'How AREMCA evaluates ground']]);
  // one photograph, AREMCA's own, prioritised; a tall crop for portrait screens
  assert.match(hero, /<img class="hero-img" src="assets\/photo\/hero-steppe-1920\.webp"[^>]*fetchpriority="high"/);
  assert.match(hero, /<source media="\(max-aspect-ratio: 4\/5\)" srcset="assets\/photo\/hero-steppe-tall-720\.webp/);
  assert.doesNotMatch(hero, /loading="lazy"/, 'the hero image must not wait for lazy loading');
});

test('the hero headline is not repeated in About', () => {
  assert.ok(section('hero').includes('Data-driven mineral exploration.'));
  assert.doesNotMatch(section('about'), /Data-driven mineral exploration|Soviet archives, read again in the field/, 'the headline is repeated in About');
  assert.match(section('about'), /<h2 class="h2 split" id="aboutH">What AREMCA does<\/h2>/);
});

// audit MOT-01 (2026-11-11): the write head is gone; the statement and the Platform steps are shown fully inked
test('section text is shown fully inked', () => {
  const main = readFileSync(resolve(root, 'js/main.js'), 'utf8');
  assert.doesNotMatch(main, /class(Name)?=["']w["']|'wh'|paintWords/, 'text is split into words to be inked again');
  assert.doesNotMatch(css, /\.fill \.w|\.wh \./, 'a grey "unreached" state for text remains');
});

test('the funnel profiles carry no survey-line numbers', () => {
  const funnel = readFileSync(resolve(root, 'js/funnel.js'), 'utf8');
  assert.doesNotMatch(funnel, /fillText\(\s*'L'|padStart\(2,'0'\)/, 'line labels such as L01 are drawn again');
  assert.doesNotMatch(html, /\bL0[1-9]\b|\bL1[0-2]\b/);
});

test('no figures or claims beyond the approved set appear in the funnel', () => {
  const counts = [...html.matchAll(/data-count="(\d+)"/g)].map(m => m[1]);
  assert.deepEqual(counts, ['174', '19', '4']);
  // the captions are the stakeholder's own correction of 2026-11-23 (desktop studies over about two years; acquired and
  // explored over about two years; four selected), and add no figure, result or value
  const captions = [...html.matchAll(/<p class="fz-c">([^<]*)<\/p>/g)].map(m => m[1]);
  assert.equal(captions.length, 3);
  assert.match(captions[0], /^Desktop studies over about two years/);
  assert.match(captions[1], /^About two years of exploration and fieldwork/);
  for (const c of captions) assert.doesNotMatch(c.replace(/two years/g, ''), /\d|US\$|value|resource|reserve|drill-ready/i, `funnel caption makes a claim: ${c}`);
  const step = n => html.match(new RegExp(`data-stage="${n}">([\\s\\S]*?)</li>`))[1];
  assert.ok(step(2).includes('Kyzylsay, Ishimski, Tleumbet and Sayak.'), 'the site names belong to the last step');
  assert.ok(!/data-stage="3"/.test(html), 'the funnel has a fourth stage again');
});

// the owner removed the value stage on 2026-10-30: the funnel ends at the four priority sites, and US$100M+ is shown
// nowhere on the page (it never had a stated basis, decision register D10)
test('the funnel ends at 174, 19 and 4, with no value figure', () => {
  assert.doesNotMatch(text, /US\$|100M|Identified value|Priority opportunities/);
  const fz = section('traction');
  const figs = [...fz.matchAll(/<span class="fz-n"[^>]*>([^<]+)<\/span> <span class="fz-l">([^<]+)</g)].map(m => [m[1], m[2]]);
  assert.deepEqual(figs, [['174', 'Prospects listed'], ['19', 'Sites acquired and explored'], ['4', 'Sites selected']]);
  assert.doesNotMatch(fz, /fz-out|fz-name/, 'the value display or the review-only stage names are back');
  const funnel = readFileSync(resolve(root, 'js/funnel.js'), 'utf8');
  assert.match(funnel, /const HOLD=\[[.\d]+,[.\d]+,[.\d]+\];/, 'three settled stages');
  assert.doesNotMatch(funnel, /converge|fz-out/);
});

// Batch 2 of the simplification plan: plain language, the approved wording kept beside it (decision register D23)
test('licences say their metals in words and keep the approved symbols', () => {
  const lic = section('licences');
  const rows = [...lic.matchAll(/<span class="site-n">([^<]+)<\/span><span class="site-p">([^<]+)<\/span><span class="site-m">([^<]+)<\/span>/g)].map(m => m.slice(1));
  assert.deepEqual(rows, [
    ['Kyzylsay', 'Zirconium, niobium, molybdenum, heavy rare earths', 'Zr-Nb-Mo &amp; HREE, alkaline granite'],
    ['Ishimski', 'Heavy rare earths, niobium, zirconium', 'HREE &amp; Nb-Zr, nepheline syenite'],
    ['Tleumbet', 'Beryllium, zirconium, heavy rare earths', 'Be-Zr &amp; HREE, alkaline granite'],
    ['Sayak', 'Gold, copper, molybdenum', 'Skarn Au-Cu-Mo']]);
  // each word is the standard name of a symbol in the approved descriptor, and nothing else
  const words = { Au: 'gold', Cu: 'copper', Mo: 'molybdenum', Zr: 'zirconium', Nb: 'niobium', Be: 'beryllium', HREE: 'heavy rare earths' };
  for (const [, plain, sym] of rows) {
    const named = sym.replace(/&amp;/g, '&').match(/HREE|Au|Cu|Mo|Zr|Nb|Be/g).map(k => words[k]).sort();
    assert.deepEqual(plain.toLowerCase().split(', ').sort(), named, `${plain} is not ${sym} in words`);
  }
  assert.match(lic, /<p class="sec-note">A licence is government permission to explore an area\. Pins mark approximate positions, and licence boundaries are not shown\.<\/p>/);
  // each card's Sentinel-2 plate is the ground around the approximate position, and says it shows no boundary or result
  assert.equal([...lic.matchAll(/<figure class="site-plate"><img src="assets\/ground\/(sayak|kyzylsay|tleumbet|ishimski)-true-/g)].length, 4);
  // owner request, 2026-11-24: the cards follow the map, west to east (Tleumbet and Sayak share a meridian: north first)
  const pos = [...lic.matchAll(/data-lat="([\d.]+)" data-lon="([\d.]+)"/g)].map(m => [+m[2], -m[1]]);
  assert.equal(pos.length, 4);
  assert.deepEqual(pos, [...pos].sort((a, b) => a[0] - b[0] || a[1] - b[1]), 'the licence cards are out of map order');
  assert.match(lic, /It shows no licence boundary, target or result\./);
});

test('acronyms are expanded where they first appear, and the three methods are named', () => {
  for (const a of ['REE', 'JORC', 'NI 43-101', 'KAZ RC', 'MIMMM', 'QP']) assert.match(html, new RegExp(`<abbr title="[^"]+">${a}</abbr>`), `${a} has no expansion`);
  // the method names are the headings (owner decision B4, 2026-12-02: no index, no slogan)
  const k = [...section('platform').matchAll(/<h3 class="h3">([^<]+)<\/h3>/g)].map(m => m[1]);
  assert.deepEqual(k, ['Remote sensing', 'Geophysics', 'Geochemistry', 'Combining the evidence']);
  // each method states its limits, open on the page (audit H2), and the evaluation says the codes govern disclosure
  // and that nothing is reported here
  assert.equal([...section('platform').matchAll(/<p class="m-limit"><b>Its limits\.<\/b>/g)].length, 3);
  const ev = section('evaluate');
  assert.match(ev, /govern what a company may disclose/);
  assert.match(ev, /Meeting them does not by itself make a project economic\./);
  assert.match(ev, /No Mineral Resource or Ore Reserve is reported on this website\./);
});

test('every local file the page references exists', () => {
  const refs = new Set();
  for (const m of html.matchAll(/(?:src|href)="([^"#][^"]*)"/g)) refs.add(m[1].split('#')[0]); // a deep link's file must exist
  for (const m of html.matchAll(/(?:srcset|imagesrcset)="([^"]+)"/g)) m[1].split(',').forEach(p => refs.add(p.trim().split(/\s+/)[0]));
  for (const m of html.matchAll(/data-(?:fallback|colour|src-[\w-]+)="([^"]+)"/g)) refs.add(m[1]);
  for (const m of css.matchAll(/url\(([^)]+)\)/g)) if (!/^["']?data:/.test(m[1])) refs.add(resolve(root, 'css', m[1].replace(/["']/g, '')).slice(root.length + 1)); // inline data (the About grain) is no file
  // the terrain's lazily loaded library and textures
  const js = readFileSync(resolve(root, 'js/terrain.js'), 'utf8');
  for (const m of js.matchAll(/\bT\+'([^']+)'/g)) refs.add('assets/terrain/' + m[1]);
  for (const m of js.matchAll(/\bscript\('([^']+)'\)/g)) refs.add(m[1]);
  assert.ok([...refs].filter(r => r.startsWith('assets/terrain/')).length >= 7, 'terrain textures and stills not found');
  for (const ref of refs) {
    if (/^(mailto:|https?:|data:)/.test(ref)) continue;
    assert.ok(existsSync(resolve(root, ref)), `missing file: ${ref}`);
  }
});

test('the page loads nothing from third-party origins', () => {
  // links out load nothing; anything else that names a remote URL would
  const external = [...html.matchAll(/<(?!a\s)[a-z]+\b[^>]*?\s(?:src|href)="(https?:[^"]+)"/g)].map(m => m[1]);
  assert.deepEqual(external, []);
  for (const m of html.matchAll(/<a\s[^>]*href="https?:[^"]+"[^>]*>/g)) assert.match(m[0], /rel="noopener/, `external link without rel=noopener: ${m[0]}`);
  assert.ok(!/https?:\/\//.test(css), 'stylesheet references a remote URL');
});

test('ids are unique and every image has alt text and intrinsic size', () => {
  const ids = [...html.matchAll(/\sid="([^"]+)"/g)].map(m => m[1]);
  assert.deepEqual(ids.filter((id, i) => ids.indexOf(id) !== i), []);
  for (const m of html.matchAll(/<img\b[^>]*>/g)) {
    assert.match(m[0], /\salt="[^"]*"/, `img without alt: ${m[0].slice(0, 80)}`);
    assert.match(m[0], /\swidth="\d+"[^>]*\sheight="\d+"/, `img without width/height: ${m[0].slice(0, 80)}`);
  }
});

// the four positions were read off AREMCA's own map (register R2); studio/input/geo/licence-markers.json is the record
const markerRecord = Object.fromEntries(JSON.parse(readFileSync(resolve(root, 'studio/input/geo/licence-markers.json'), 'utf8')).map(m => [m.id, m]));

test('licence buttons carry the recorded licence positions', () => {
  const used = [...html.matchAll(/<button class="site"[^>]*data-marker="([^"]+)" data-lat="([\d.]+)" data-lon="([\d.]+)"/g)];
  assert.equal(used.length, 4);
  assert.deepEqual(used.map(m => m[1]).sort(), Object.keys(markerRecord).sort());
  for (const [, id, lat, lon] of used) {
    assert.equal(+lat, markerRecord[id].lat, `${id} latitude`);
    assert.equal(+lon, markerRecord[id].lon, `${id} longitude`);
  }
  assert.ok(text.includes('Pins mark approximate positions'), 'marker positions must be labelled approximate');
});

// one map: Kazakhstan's outline is the licences section's alone (decision register D16); About shows one licence's
// ground up close (since 2026-11-03) and, since 2026-10-31, the funnel draws one dot per target
const section = id => html.match(new RegExp(`<section[^>]*id="${id}"[\\s\\S]*?</section>`))[0];
test('Kazakhstan appears only in the licences section', () => {
  const rest = html.replace(section('licences'), '');
  assert.doesNotMatch(rest, /assets\/terrain\/|ree-belts|terrain-ghost|data-lon=/, 'a map or map still outside the licences section');
  assert.equal(html.split('NASA Earth Observatory').length - 1, 1, 'the map credit appears once, in the footer');
  for (const f of ['js/funnel.js', 'js/main.js'])
    assert.doesNotMatch(readFileSync(resolve(root, f), 'utf8'), /AremcaTerrain\.register|T\.register\(/, `${f} must not draw the terrain`);
  assert.match(readFileSync(resolve(root, 'js/licences.js'), 'utf8'), /T\.register\(/, 'the licences map registers with the terrain');
});

// the map's data is credited in the footer, off the map itself (owner request, 2026-10-27)
test('the footer credits the map data', () => {
  const credit = 'Map imagery: NASA Earth Observatory. Elevation: NOAA ETOPO1. Borders: Natural Earth.';
  const foot = html.match(/<footer class="foot">[\s\S]*?<\/footer>/)[0];
  assert.ok(foot.includes(`<p class="credit">${credit}</p>`), 'map credit missing from the footer');
  assert.doesNotMatch(section('licences'), /lx-credit/, 'the credit is back on the map');
});

test('the old globe, licence map and survey plates are gone', () => {
  for (const f of ['js/globe.js', 'js/vendor/OrbitControls.js', 'js/vendor/d3-geo.min.js', 'js/vendor/d3-array.min.js', 'js/vendor/topojson-client.min.js',
    'assets/globe/kz-satellite-4096.webp', 'assets/globe/licence-markers.json', 'assets/img/licence-map-2400.webp', 'assets/img/survey-plate-2100.webp',
    'tools/make-survey-plate.mjs', 'tools/warp.py']) assert.ok(!existsSync(resolve(root, f)), `${f} should be removed`);
  assert.doesNotMatch(html, /globe|licence-map|survey-plate|survey-detail|AremcaGlobe/, 'old map markup or references remain in the page');
  assert.doesNotMatch(css, /\.globe\b|\.lbl\b|\.gnote|\.gload|#labels|#8fc3ea/i, 'old globe styles remain');
  for (const f of ['js/main.js', 'js/funnel.js', 'js/licences.js', 'js/terrain.js'])
    assert.doesNotMatch(readFileSync(resolve(root, f), 'utf8'), /AremcaGlobe|OrbitControls|d3\.|topojson|survey-plate|graticule/, `${f} still refers to the old maps`);
});

test('map colours stay in the palette: copper for Kazakhstan and the sites, no cyan', () => {
  const maps = css.slice(css.indexOf('/* ---------- licences:'), css.indexOf('/* ---------- management'));
  assert.doesNotMatch(maps, /anomaly|#8fc3ea|#1e9bd7|cyan|#0ff|#00ffff/i, 'map styles use red or cyan');
  assert.match(css, /--copper:#c87945;--copper-hi:#e5a16d;/);
  const shader = readFileSync(resolve(root, 'js/terrain.js'), 'utf8');
  assert.match(shader, /COPPER_HI=vec3\(\.898,\.631,\.427\)/, 'the shader border copper must match --copper-hi');
  // the brief: a thin copper line, no glowing outline (DESIGN.md: no coloured glows)
  assert.doesNotMatch(shader, /uGlow/, 'the border must not glow');
  assert.doesNotMatch(maps, /box-shadow:0 0 \d+px rgba\((200|229),/, 'map styles must not add copper glows');
});

// owner request, 2026-10-31: the waveform profiles were replaced by a different picture, one dot for every target;
// owner request, 2026-12-01: the dots became one archive folder for every target
test('the funnel draws one folder per target and names the four, and the old pictures are gone', () => {
  const fz = section('traction');
  const names = [...fz.matchAll(/<ul class="fz-sites">([\s\S]*?)<\/ul>/g)][0][1].match(/<li>([^<]+)<\/li>/g).map(li => li.replace(/<\/?li>/g, ''));
  assert.deepEqual(names, ['Kyzylsay', 'Ishimski', 'Tleumbet', 'Sayak'], 'the drawing names the four priority sites, in the caption\'s order');
  assert.ok(html.includes('<script src="js/funnel.js" defer></script>'), 'funnel script missing');
  const funnel = readFileSync(resolve(root, 'js/funnel.js'), 'utf8');
  // the dots are the approved figures: 174 in the field, 19 explored, 4 priority sites
  assert.match(funnel, /const TOTAL=174,EXPLORED=19,PRIORITY=4;/, 'the field must hold the approved figures');
  assert.match(funnel, /const KEY='Each folder is one prospect';/, 'the key says what a folder stands for');
  // the selection really yields 19 and 4 (run the script's own selection)
  const pick = funnel.slice(funnel.indexOf('const TOTAL='), funnel.indexOf('const KEY='));
  const kinds = new Function(`${pick};return items.map(m=>m.kind);`)();
  assert.deepEqual([kinds.length, kinds.filter(k => k >= 1).length, kinds.filter(k => k === 2).length], [174, 19, 4]);
  // the survey profiles are gone
  assert.doesNotMatch(funnel, /profiles|signal\(|PRIORITY=\[\[|want=i%2/, 'the waveform profiles are back');
  const main = readFileSync(resolve(root, 'js/main.js'), 'utf8');
  assert.ok(!/id="field"|class="stats?"/.test(html), 'old funnel chart markup is still in the page');
  assert.ok(!/buildField|countUp/.test(main), 'old funnel chart code is still in main.js');
  assert.ok(!/\.field\b|\.stats?\b/.test(css), 'old funnel chart styles are still in the stylesheet');
});

// stakeholder revision, 2026-11-23: the four-screen Descent (valley, placeholder sheet, satellite, outlined target) is
// replaced by one photograph; the archive is explained in its own section, with the sheet at its own resolution
test('the hero is one photograph, and the archive sheet is explained, not enlarged', () => {
  const register = JSON.parse(readFileSync(resolve(root, 'studio/input/asset-register.json'), 'utf8')).assets;
  assert.ok(!/js\/archives\.js|js\/steps\.js|js\/xray\.js|js\/geology\.js/.test(html), 'a retired scroll script is loaded');
  assert.doesNotMatch(html + css, /class="fa[ -"]|\.fa-|\.ds-|assets\/sayak\/(archive|satellite)-|xr-|assets\/xray\//, 'Descent or scanner markup or styles remain');
  assert.ok(!existsSync(resolve(root, 'js/xray.js')) && !existsSync(resolve(root, 'assets/xray')), 'the scanner files are still around');
  // every photograph and satellite plate on the page is registered, AREMCA's own or credited
  const used = [...new Set([...html.matchAll(/assets\/(?:photo|ground)\/[\w-]+\.webp/g)].map(m => m[0]))];
  assert.ok(used.length >= 16);
  for (const path of used) assert.ok(register.some(x => x.path === path) && existsSync(resolve(root, path)), `${path} is unregistered or missing`);
  for (const x of register.filter(r => r.path.startsWith('assets/ground/'))) assert.ok(x.attributionRequired && x.attributionLocation.includes('credit-sat'));
  // the archive sheet: at its own 848 x 1034 pixels, never stretched past them, with a key for what is on it
  const arc = section('archives');
  assert.match(arc, /<img src="assets\/img\/platform-archive\.webp" alt="Fragment of a hand-drawn Soviet geological map sheet[^"]*" width="848" height="1034"/);
  assert.match(css, /\.arc-sheet\{[^}]*max-width:500px/);
  assert.equal([...arc.matchAll(/<span class="arc-pin"/g)].length, 4);
  assert.equal([...arc.matchAll(/<li><span class="arc-n" aria-hidden="true">\d<\/span>/g)].length, 4);
  // the sources: what the platform reads (deck slide 7) kept apart from the wider references geologists use, as one
  // footnote band (audit C2, 2026-12-02)
  assert.match(arc, /<h3 class="src-h" id="sourcesH">Where the information comes from<\/h3>/);
  assert.match(arc, /<p class="src-note">[^<]*Kaznedra[^<]*These are not platform inputs\.<\/p>/);
  // the satellite and the relief are credited, as their licences ask, in the footer with the page's other credits
  const foot = html.match(/<footer class="foot">[\s\S]*?<\/footer>/)[0];
  const credit = foot.match(/<p class="credit credit-sat">([^<]+)<\/p>/)[1];
  assert.match(credit, /contains modified Copernicus Sentinel data 2026/);
  assert.ok(credit.includes('produced using Copernicus WorldDEM-30 © DLR e.V. 2010-2014 and © Airbus Defence and Space GmbH 2014-2018 provided under COPERNICUS by the European Union and ESA; all rights reserved'));
  assert.ok(credit.includes('The organisations in charge of the Copernicus programme by law or by delegation do not incur any liability for any use of the Copernicus WorldDEM-30'));
  assert.match(foot, /<p class="credit">Photographs: AREMCA field teams\.<\/p>/);
  // nothing on the page is pinned to the scroll except the funnel; reduced motion stops the hero's settle
  assert.doesNotMatch(css, /\.js \.fa \.fa-track|\.pf-sticky/);
  assert.match(css, /\.js \.hero-img,\.js \.hl-in,\.js \.hero-foot\{animation:none\}/);
});

// owner request, 2026-11-24: the portraits are shown in colour to every visitor (the toned copies and the hover swap
// are gone)
test('every portrait is a registered colour original at its own size', () => {
  const register = JSON.parse(readFileSync(resolve(root, 'studio/input/asset-register.json'), 'utf8')).assets;
  const team = section('management');
  const imgs = [...team.matchAll(/<img src="([^"]+)"[^>]*width="(\d+)" height="(\d+)"/g)];
  assert.equal(imgs.length, 4, 'four portraits');
  assert.doesNotMatch(team, /data-colour/, 'a portrait is toned again, with a colour swap');
  // the portraits do not zoom on hover (owner request, 2026-10-27)
  assert.doesNotMatch(css, /\.(?:person|ph)[^{}]*:hover[^{}]*\{[^}]*(?:transform|scale)/, 'a portrait zooms on hover');
  for (const [tag, src, w, h] of imgs) {
    for (const file of [src, ...[...tag.matchAll(/(assets\/[^\s"]+) \d+w/g)].map(m => m[1])]) {
      assert.match(file, /-colour(-480)?\.webp$/, `${file} is not a colour original`);
      const a = register.find(x => x.path === file);
      assert.ok(a && existsSync(resolve(root, file)), `${file} unregistered or missing`);
      const [aw, ah] = a.dimensions.split('x').map(Number);
      assert.equal(aw * +h, ah * +w, `${file} is not at its portrait's ${w}x${h} frame`);
    }
  }
});

test('vendored libraries are the pinned versions', () => {
  const head = f => readFileSync(resolve(root, 'js/vendor', f), 'utf8').slice(0, 400);
  assert.match(head('gsap.min.js'), /GSAP 3\.13\.0/);
  assert.match(head('ScrollTrigger.min.js'), /ScrollTrigger 3\.13\.0/);
  assert.match(head('SplitText.min.js'), /SplitText 3\.13\.0/);
  assert.match(readFileSync(resolve(root, 'js/vendor/three.min.js'), 'utf8').slice(0, 200), /REVISION="128"|Copyright 2010-2021 Three\.js Authors/);
});

test('text colour tokens meet WCAG AA on their grounds', () => {
  const token = n => css.match(new RegExp(`--${n}:(#[0-9a-f]{6})`, 'i'))[1];
  const lum = h => { const c = [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16) / 255).map(v => v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4); return 0.2126 * c[0] + 0.7152 * c[1] + 0.0722 * c[2]; };
  const ratio = (a, b) => { const [x, y] = [lum(a), lum(b)].sort((p, q) => q - p); return (x + 0.05) / (y + 0.05); };
  const pairs = [['navy', 'sky', 4.5], ['ink', 'sky', 4.5], ['ink-2', 'sky', 4.5], ['ink-2', 'chalk', 4.5], ['paper', 'night', 4.5], ['paper-2', 'night', 4.5],
    ['paper-2', 'space', 4.5], ['anomaly-deep', 'sky', 4.5], ['navy', 'chalk', 4.5],
    ['paper', 'map-bg', 4.5], ['paper-2', 'map-bg', 4.5], ['soft', 'map-bg', 4.5], ['slate', 'map-bg', 4.5], ['copper', 'map-bg', 4.5], ['copper-hi', 'map-bg', 4.5]];
  for (const [fg, bg, min] of pairs) assert.ok(ratio(token(fg), token(bg)) >= min, `${fg} on ${bg} is ${ratio(token(fg), token(bg)).toFixed(2)}:1`);
  // inactive funnel figures shrink to 20-26px while another stage leads, so they are held to the small-text 4.5:1
  assert.ok(ratio(css.match(/\.fz-on \.fz-step \.fz-n\{color:(#[0-9a-f]{6})\}/)[1], token('map-bg')) >= 4.5, 'inactive funnel figures must reach 4.5:1 on the map ground');
});

test('the header never fades its text and its ground together', () => {
  // a shared fade passes both through the same mid-tone (cycle 4); only the header's slide is a transition
  const rule = css.match(/\.site-header\{[^}]*\}/)[0];
  assert.match(rule, /transition:translate \.6s var\(--ease\)\}/);
  assert.doesNotMatch(css, /\.site-header[^{]*\{[^}]*transition:[^}]*\b(color|background|background-color|opacity)\b/);
  assert.doesNotMatch(css, /\.brand \.logo\{[^}]*transition/);
});

test('the open mobile menu shows its focus ring against Night', () => {
  // the menu panel is Night whichever ground the header was on, so its ring cannot follow the header's light theme
  const lum = h => { const c = [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16) / 255).map(v => v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4); return 0.2126 * c[0] + 0.7152 * c[1] + 0.0722 * c[2]; };
  const ring = css.match(/\.site-header\.menu-open\{[^}]*--focus:(#[0-9a-f]{6})/i)[1], night = css.match(/--night:(#[0-9a-f]{6})/i)[1];
  const [x, y] = [lum(ring), lum(night)].sort((p, q) => q - p);
  assert.ok((x + 0.05) / (y + 0.05) >= 3, `the open menu's focus ring is ${((x + 0.05) / (y + 0.05)).toFixed(2)}:1 on Night`);
});

test('Metal Explorer interface styles carry no old gold', () => {
  // gold survives only as data or depiction, in the page's scripts (family colours, rank colours, illustrations)
  const me = readFileSync(resolve(root, 'metal-explorer/index.html'), 'utf8');
  const styles = [...me.matchAll(/<style[^>]*>([\s\S]*?)<\/style>/g)].map(m => m[1]).join('\n');
  for (const gold of [/#ffd36b/i, /rgba\(255, ?211, ?107/i, /#ffc53d/i]) assert.doesNotMatch(styles, gold);
});

test('Metal Explorer works on phones and takes deep links (P1-21 to P1-24)', () => {
  const me = readFileSync(resolve(root, 'metal-explorer/index.html'), 'utf8');
  // P1-23: one name, and a home link that stays visible on phones
  const h1 = me.match(/<h1>([\s\S]*?)<\/h1>/)[1].replace(/<[^>]+>/g, '').replace(/\s+/g, ' ').trim();
  assert.equal(h1, 'Metal Explorer');
  assert.doesNotMatch(me, /Elements <em>Exploration<\/em>/);
  assert.match(me, /<a class="pill home" href="\.\.\/index\.html">[^]*?AREMCA[^]*?<\/a>/);
  // the older rule that hid the home pill at 760px and below is overridden by a later one that shows it
  const hide = me.indexOf('html body .tnl a.pill.home{display:none!important}'), show = me.search(/html body \.tnl a\.pill\.home\{display:inline-flex!important/);
  assert.ok(show > hide, 'the home pill is shown again on phones, after the rule that hid it');
  // P1-22: the table hint works on touch; hover is never required
  assert.match(me, /Tap or click any element to open its story\./);
  assert.doesNotMatch(me, /Hover an element for its basics/);
  // P1-21: a "Find an element" list below 600px, with the full table one tap away, 44px rows and 14px text
  assert.match(me, /const PT_LIST=matchMedia\("\(max-width: 599\.98px\)"\)/);
  assert.match(me, /<label for="pfq">Find an element<\/label><input id="pfq" type="search"/);
  assert.match(me, /data-v="list"[^>]*>Element list<\/button><button type="button" class="pmv" data-v="table"[^>]*>Full table<\/button>/);
  assert.match(me, /html body \.pli\{[^}]*min-height:56px/);
  for (const part of ['plz', 'pln']) assert.match(me, new RegExp(`html body \\.pli \\.${part}\\{[^}]*font-size:14px`));
  assert.match(me, /html body \.pli \.pls\{[^}]*font-size:18px/);
  // P1-24: #Symbol deep links, on load and on hashchange, only for known symbols, without adding history entries
  assert.match(me, /Object\.prototype\.hasOwnProperty\.call\(DATA\.metals,h\)/);
  assert.match(me, /openFromHash\(\); addEventListener\("hashchange",openFromHash\);/);
  assert.match(me, /function openFromHash\(\)\{[^}]*focusEl\(\$\("#ename h2"\)\)/);
  assert.match(me, /history\.replaceState\(/);
  assert.doesNotMatch(me, /history\.pushState\(/);
  // the anchors that must stay ordinary anchors are not element symbols
  for (const id of ['top', 'highlights', 'table']) assert.match(me, new RegExp(`id="${id}"`));
});

test('the licence metals link to their Metal Explorer stories, outside the buttons, with no added claims', () => {
  const lx = section('licences');
  const more = lx.match(/<p class="lx-more">([\s\S]*?)<\/p>/);
  assert.ok(more, 'the licences name the Metal Explorer stories of their metals');
  const links = [...more[1].matchAll(/<a href="metal-explorer\/index\.html#(\w+)">([^<]+)<\/a>/g)].map(m => [m[1], m[2]]);
  assert.deepEqual(links, [['Au', 'gold'], ['Cu', 'copper'], ['Mo', 'molybdenum'], ['Zr', 'zirconium'], ['Nb', 'niobium'], ['Be', 'beryllium']]);
  // every linked metal is one the licences already name in words
  const words = [...lx.matchAll(/<span class="site-p">([^<]+)<\/span>/g)].map(m => m[1].toLowerCase()).join(', ');
  for (const [, w] of links) assert.ok(words.includes(w), `${w} is not a licence metal`);
  for (const b of lx.match(/<button[\s\S]*?<\/button>/g)) assert.doesNotMatch(b, /<a\s/, 'a link inside a licence button');
  assert.equal(more[1].replace(/<[^>]+>/g, ''), 'Read about the metals in the Metal Explorer: gold, copper, molybdenum, zirconium, niobium, beryllium.');
});

// independent review 2026-10-30, R-1: at 200% zoom and on a phone held sideways the open menu was centred in a fixed
// overlay that could not scroll, so links were cut off above and below the window
test('the open mobile menu scrolls when its links are taller than the window', () => {
  assert.match(html, /<nav class="nav-wrap" aria-label="Main" data-lenis-prevent>/);
  const narrow = css.slice(css.indexOf('@media (max-width:1080px){'));
  assert.match(narrow, /\.nav-wrap\{[^}]*overflow-y:auto[^}]*overscroll-behavior:contain/);
  assert.match(narrow, /\.nav\{[^}]*min-height:100%[^}]*justify-content:center/);
  assert.doesNotMatch(narrow.match(/\.nav\{[^}]*\}/)[0], /[^-]height:100%/);
  // R-7: opened by keyboard while the header slides back in, the menu starts at its top, its first link clear of the bar
  const main = readFileSync(resolve(root, 'js/main.js'), 'utf8');
  assert.match(main, /navWrap\.scrollTop=0;navLinks\[0\]\.focus\(\{preventScroll:true\}\)/);
});

// R-3: the phone list counts the 118 elements; since owner decision D3 (2026-12-02) NdPr oxide is not in the table or
// the list at all, and is named inside the neodymium and praseodymium entries instead
test('the Metal Explorer lists elements only', () => {
  const me = readFileSync(resolve(root, 'metal-explorer/index.html'), 'utf8');
  assert.match(me, /All \$\{E\} elements\. Type to narrow the list\./);
  assert.doesNotMatch(me, /"NdPr": \{"name"/);
  assert.match(me, /sold together as NdPr oxide for magnets/);
});

// owner approval T-4, 2026-11-05: each night/light boundary is cut along a real elevation transect of the Sayak
// hills (Copernicus DEM GLO-30, tools/make-sayak.py --profiles-only), not a drawn shape
// Since 2026-11-24 (audit fix): every night/light boundary has an edge, each a different recorded transect, painted in
// the lower section's ground; boundaries between two light grounds are straight cuts
test('the horizon edge is a real Sayak elevation profile', () => {
  const prof = JSON.parse(readFileSync(resolve(root, 'assets/sayak/profiles.json'), 'utf8'));
  assert.equal(prof.profiles.length, 4);
  const edges = [...html.matchAll(/<section class="[^"]*" id="([^"]+)"[^>]*>\s*<div class="edge" aria-hidden="true"><svg viewBox="0 0 1600 100" preserveAspectRatio="none" focusable="false"><path d="([^"]+)"\/><\/svg><\/div>/g)].map(m => [m[1], m[2]]);
  assert.deepEqual(edges.map(e => e[0]), ['about', 'evaluate', 'management', 'contact']);
  for (const [id, path] of edges) assert.ok(prof.profiles.some(p => p.d === path), `the ${id} edge is not a recorded profile`);
  assert.equal(new Set(edges.map(e => e[1])).size, edges.length, 'each edge uses its own transect');
  assert.match(prof.notice, /WorldDEM-30/);
});

// owner approval T-3, 2026-11-05: the Trionn pass's extras are removed (preloader, dust, arcs, marquee, pointer ring,
// magnetic buttons), and Geologica leaves the company page (T-2)
test('the Trionn extras and Geologica are gone from the company page', () => {
  const main = readFileSync(resolve(root, 'js/main.js'), 'utf8');
  assert.doesNotMatch(html, /id="intro"|intro-on|heroDust|hero-lines|class="band"|bandRow/, 'preloader, dust, arcs or marquee markup remains');
  assert.doesNotMatch(main, /intro|heroDust|bandRow|cursor|pointermove/, 'preloader, dust, marquee, pointer ring or magnetic code remains');
  assert.doesNotMatch(css, /\.intro\b|\.cursor\b|\.band\b|\.hero-dust|Geologica/, 'their styles, or the Geologica face, remain');
  assert.doesNotMatch(html, /fonts\/geologica/, 'the Geologica font is still preloaded');
});


// audit A11Y-01 and A11Y-02 (2026-11-11): reveals change opacity and transform only. visibility:hidden (GSAP autoAlpha)
// took every block still waiting to arrive out of the tab order and the accessibility tree, so with motion on the
// keyboard skipped from the hero to the top of the page, past the licences, the team and the email.
test('nothing waiting to be revealed is hidden from the keyboard or a screen reader', () => {
  // (code only: the comments explain why autoAlpha and visibility are not used)
  const code = f => readFileSync(resolve(root, f), 'utf8').replace(/\/\*[\s\S]*?\*\//g, '').replace(/(^|\s)\/\/.*$/gm, '$1');
  const main = code('js/main.js');
  assert.doesNotMatch(main, /autoAlpha|visibility/, 'a reveal hides its block with visibility again');
  // (since 2026-12-02 no block waits at all: the identical fade-up on every block was cut, slop sweep)
  assert.doesNotMatch(main, /ScrollTrigger\.batch\(els|gsap\.set\(els,\{opacity:0/, 'a block reveal is back');
});
