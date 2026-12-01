// Rebuilds the generated copies of the site from the working source, or with --check fails if they are out of date.
//   aremca-public/                         the deploy copy: byte-identical copies of the files the two pages load (both
//                                          pages, the stylesheet, page scripts, every shipped file in the asset register,
//                                          the vendor licence texts). Anything else in the folder is removed.
//   dist/aremca-website-standalone.html    the company page as one file: styles, fonts, scripts, images and the terrain
//                                          and rock textures inlined, so it opens from disk with no server and no network. Images
//                                          use one size each (about 1600px wide; the map stills drop their tablet and phone
//                                          variants). The Metal Explorer link still points to metal-explorer/index.html,
//                                          which a single file cannot carry.
// dist/kazakhstan-globe-standalone.html is the previous design's globe viewer; it is not generated (see dist/README.md).
// The build is deterministic (no dates), so --check compares bytes. It also scans the copied pages for local
// references and fails on any that would be missing from the deploy copy.
//
// Usage: node tools/build-dist.mjs [--check]
import { readFile, writeFile, readdir, mkdir, rm } from 'node:fs/promises';
import { createHash } from 'node:crypto';
import { dirname, join, posix, resolve } from 'node:path';

const root = resolve('.');
const check = process.argv.includes('--check');
const PUBLIC = 'aremca-public', STANDALONE = 'dist/aremca-website-standalone.html';
const problems = [];
const sha = b => createHash('sha256').update(b).digest('hex');
const read = p => readFile(join(root, p));
async function walk(dir) {
  const out = [];
  for (const e of await readdir(join(root, dir), { withFileTypes: true }).catch(() => [])) {
    const p = posix.join(dir, e.name);
    if (e.isDirectory()) out.push(...await walk(p)); else out.push(p);
  }
  return out;
}

/* ---------- the deploy copy ---------- */
const register = JSON.parse(await read('studio/input/asset-register.json'));
const files = new Set(['index.html', 'css/style.css', 'js/main.js', 'js/terrain.js', 'js/licences.js', 'js/funnel.js', 'metal-explorer/index.html',
  ...register.assets.filter(a => a.status === 'approved').map(a => a.path),
  ...(await walk('js/vendor/licenses'))]);

// every local URL the copied pages ask for must be in the copy
const refs = new Set();
const local = (from, url) => {
  if (!url || /^(data:|https?:|mailto:|tel:|#|javascript:)/.test(url)) return;
  refs.add(posix.normalize(posix.join(posix.dirname(from), url.split('#')[0].split('?')[0])));
};
for (const f of files) {
  if (!/\.(html|css|js)$/.test(f) || f.startsWith('js/vendor/')) continue;
  const text = (await read(f)).toString().replace(/data:[^"')\s]+/g, 'data:');
  for (const m of text.matchAll(/\b(?:src|href|data-fallback|data-colour|data-src-[\w-]+)="([^"]+)"/g)) local(f, m[1]);
  for (const m of text.matchAll(/\b(?:srcset|imagesrcset)="([^"]+)"/g)) for (const c of m[1].split(',')) local(f, c.trim().split(/\s+/)[0]);
  for (const m of text.matchAll(/url\(\s*["']?([^"')]+)["']?\s*\)/g)) local(f, m[1]);
  // the terrain's lazily loaded library and textures
  if (f === 'js/terrain.js') {
    for (const m of text.matchAll(/\bT\+'([^']+)'/g)) refs.add('assets/terrain/' + m[1]);
    for (const m of text.matchAll(/\bscript\('([^']+)'\)/g)) refs.add(m[1]);
  }
}
for (const r of refs) if (!files.has(r)) problems.push(`referenced but not shipped: ${r}`);
for (const f of files) if (!refs.has(f) && !f.startsWith('js/vendor/licenses/') && f !== 'index.html') problems.push(`shipped but not referenced: ${f}`);

const existing = new Set(await walk(PUBLIC));
for (const f of [...files].sort()) {
  const src = await read(f), dest = posix.join(PUBLIC, f);
  const cur = existing.has(dest) ? await read(dest) : null;
  existing.delete(dest);
  if (cur && sha(cur) === sha(src)) continue;
  if (check) { problems.push(`${dest} is ${cur ? 'out of date' : 'missing'}`); continue; }
  await mkdir(dirname(join(root, dest)), { recursive: true });
  await writeFile(join(root, dest), src);
  console.log(`${cur ? 'updated' : 'added'} ${dest}`);
}
for (const f of [...existing].sort()) {
  if (check) { problems.push(`${f} is not part of the site any more`); continue; }
  await rm(join(root, f)); console.log(`removed ${f}`);
}
// folders left empty by removals go too
async function prune(dir) {
  const entries = await readdir(join(root, dir), { withFileTypes: true }).catch(() => []);
  for (const e of entries) if (e.isDirectory()) await prune(posix.join(dir, e.name));
  if (dir !== PUBLIC && !(await readdir(join(root, dir))).length) { await rm(join(root, dir), { recursive: true }); console.log(`removed ${dir}/`); }
}
if (!check) await prune(PUBLIC);

/* ---------- the single-file build of the company page ---------- */
const TYPES = { webp: 'image/webp', png: 'image/png', jpg: 'image/jpeg', woff2: 'font/woff2', json: 'application/json', js: 'text/javascript' };
const dataURI = async p => `data:${TYPES[p.split('.').pop()]};base64,${(await read(p)).toString('base64')}`;
const once = (s, a, b) => { const n = s.split(a).length - 1; if (n !== 1) throw new Error(`standalone: expected one "${a.slice(0, 60)}", found ${n}`); return s.replace(a, () => b); };
const near = (set, want) => set.split(',').map(c => c.trim().split(/\s+/)).map(([u, w]) => [u, parseInt(w)]).sort((x, y) => Math.abs(x[1] - want) - Math.abs(y[1] - want))[0][0];

let html = (await read('index.html')).toString();
// styles, with the fonts inlined
let css = (await read('css/style.css')).toString();
for (const m of [...css.matchAll(/url\((\.\.\/assets\/[^)]+)\)/g)]) css = css.replace(m[0], `url(${await dataURI(posix.join('css', m[1]))})`);
html = html.replace(/<link rel="preload"[^>]*>\n/g, '');
html = once(html, '<link rel="stylesheet" href="css/style.css">', `<style>\n${css}</style>`);
html = once(html, '<link rel="icon" href="assets/img/favicon-64.png">', `<link rel="icon" href="${await dataURI('assets/img/favicon-64.png')}">`);
// responsive images become one ~1600px source each; the art-directed map stills for tablets and phones (<source>) are
// dropped.
html = html.replace(/\n\s*<source [^>]*>/g, '');
// (other attributes may sit between src and srcset, as a portrait's data-colour does)
for (const m of [...html.matchAll(/<img ([^>]*?)src="([^"]+)"([^>]*?) srcset="([^"]+)" sizes="[^"]+"/g)])
  html = html.replace(m[0], `<img ${m[1]}src="${near(m[4], 1600)}"${m[3]}`);
for (const m of [...new Set([...html.matchAll(/"(assets\/[^"]+)"/g)].map(m => m[1]))]) html = html.split(`"${m}"`).join(`"${await dataURI(m)}"`);
// page scripts inline; the terrain's lazily loaded library and textures, and the cross-section's rock textures, come
// from a table of data: URLs
const inline = async p => `<script>\n${(await read(p)).toString().replace(/<\/script/gi, '<\\/script')}\n</script>`;
let terrain = (await read('js/terrain.js')).toString();
terrain = once(terrain, "s.src=src;", "s.src=INLINE[src]||src;");
terrain = once(terrain, "i.src=src;", "i.src=INLINE[src]||src;");
terrain = once(terrain, "const T='assets/terrain/';", "const T='assets/terrain/', INLINE=window.AREMCA_INLINE||{};");
const table = {};
for (const m of terrain.matchAll(/\bT\+'([^']+)'/g)) table['assets/terrain/' + m[1]] = await dataURI('assets/terrain/' + m[1]);
for (const m of terrain.matchAll(/\bscript\('([^']+)'\)/g)) table[m[1]] = await dataURI(m[1]);
for (const name of ['gsap.min.js', 'ScrollTrigger.min.js', 'SplitText.min.js', 'lenis.min.js']) html = once(html, `<script src="js/vendor/${name}" defer></script>`, await inline(`js/vendor/${name}`));
html = once(html, '<script src="js/main.js" defer></script>', await inline('js/main.js'));
html = once(html, '<script src="js/terrain.js" defer></script>', `<script>window.AREMCA_INLINE=${JSON.stringify(table)};</script>\n<script>\n${terrain.replace(/<\/script/gi, '<\\/script')}\n</script>`);
html = once(html, '<script src="js/licences.js" defer></script>', await inline('js/licences.js'));
html = once(html, '<script src="js/funnel.js" defer></script>', await inline('js/funnel.js'));
if (/(?:src|href)="(?:assets|css|js)\//.test(html)) problems.push('standalone: a local asset reference was left un-inlined');
// stamp the source it was built from (the digest covers every input above)
const inputs = [...files].filter(f => !f.startsWith('metal-explorer/') && !f.startsWith('js/vendor/licenses/')).sort();
const digest = sha(Buffer.concat(await Promise.all(inputs.map(async f => Buffer.concat([Buffer.from(f + '\0'), await read(f)])))));
html = once(html, '<html lang="en" class="no-js">', `<html lang="en" class="no-js">\n<!-- Generated by tools/build-dist.mjs from the working source (inputs sha256 ${digest}). Do not edit; rebuild instead. -->`);
const cur = await read(STANDALONE).catch(() => null);
if (!cur || sha(cur) !== sha(Buffer.from(html))) {
  if (check) problems.push(`${STANDALONE} is ${cur ? 'out of date' : 'missing'}`);
  else { await writeFile(join(root, STANDALONE), html); console.log(`wrote ${STANDALONE} (${(Buffer.byteLength(html) / 1048576).toFixed(2)} MB)`); }
}

if (problems.length) { console.error((check ? 'OUT OF DATE or INCOMPLETE:\n  ' : 'PROBLEMS:\n  ') + problems.join('\n  ')); process.exitCode = 1; }
else console.log(check ? `generated copies are current (${files.size} files in ${PUBLIC}/, ${STANDALONE})` : 'done');
