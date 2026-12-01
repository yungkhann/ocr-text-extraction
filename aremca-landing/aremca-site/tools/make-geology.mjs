// Builds the rock textures and the stills of the About section's geological cross-section (js/geology.js).
//   textures  eight Poly Haven materials (CC0, https://polyhaven.com/license), 2k diffuse + OpenGL normal maps, each
//             packed into one 512 px RGB image: R the diffuse luminance stretched to its 1st-99th percentile, G and B
//             the normal's x and y (z is rebuilt in the shader). WebP q66, about 505 KB for all eight (q70 was
//             530 KB; the shader grades and dithers the rock, and the lower quality shows no difference there).
//   stills    the section at its last frame (the whole section, the hole and the skarn), rendered by js/geology.js
//             itself in headless Chromium: the picture for reduced motion, no JavaScript and no WebGL. Wide (desktop,
//             tablet) and tall (phones) crops; the labels stay HTML over them.
// Downloads are checked against the md5 that the Poly Haven API lists. One browser launch for the textures and one for
// the stills; cwebp encodes.
//
// Usage: node tools/make-geology.mjs [--cache <dir for the downloads>] [--stills | --stills-only] [--port 4317]
//        (the stills need the site served on the port: python3 -m http.server 4317 --bind 127.0.0.1)
import { createRequire } from 'node:module';
import { createHash } from 'node:crypto';
import { mkdir, readFile, writeFile, stat } from 'node:fs/promises';
import { execFileSync } from 'node:child_process';
import { tmpdir } from 'node:os';
import { join, resolve } from 'node:path';
const require = createRequire(resolve('tooling/visual-qa/package.json'));
const { chromium } = require('playwright');

const args = process.argv.slice(2);
const opt = (k, d) => args.includes(k) ? args[args.indexOf(k) + 1] : d;
const cache = resolve(opt('--cache', join(tmpdir(), 'aremca-geology')));
const port = opt('--port', '4317');
const OUT = 'assets/geology';
await mkdir(cache, { recursive: true });
await mkdir(OUT, { recursive: true });

// role in the section -> Poly Haven asset id
const MATERIALS = {
  sandstone: 'cliff_side',          // layered, eroded sedimentary rock
  siltstone: 'rock_surface',        // fine-grained, even
  limestone: 'marble_cliff_03',     // pale, blocky, fractured carbonate
  shale: 'dark_rock_02',            // dark, stratified
  intrusion: 'tiger_rock',          // coarse, speckled crystalline rock
  skarn: 'rock_face_04',            // dark rock with bright veins and clasts
  soil: 'excavated_soil_wall',      // weathered cover
  fracture: 'marble_cliff_01',      // fracture network: the veinlets above the intrusion follow its cracks
};

async function get(id, map) {
  const meta = await (await fetch(`https://api.polyhaven.com/files/${id}`)).json();
  const f = meta[map]['2k'].jpg, file = join(cache, f.url.split('/').pop());
  const md5 = b => createHash('md5').update(b).digest('hex');
  if (!(await stat(file).catch(() => null)) || md5(await readFile(file)) !== f.md5) {
    const res = await fetch(f.url);
    if (!res.ok) throw new Error(`${res.status} for ${f.url}`);
    const buf = Buffer.from(await res.arrayBuffer());
    if (md5(buf) !== f.md5) throw new Error(`md5 mismatch for ${f.url}`);
    await writeFile(file, buf);
    console.log(`downloaded ${f.url}`);
  }
  return file;
}

if (!args.includes('--stills-only')) {
  const browser = await chromium.launch();
  const page = await browser.newPage();
  for (const [role, id] of Object.entries(MATERIALS)) {
    const [dif, nor] = await Promise.all([get(id, 'Diffuse'), get(id, 'nor_gl')]);
    const data = async f => 'data:image/jpeg;base64,' + (await readFile(f)).toString('base64');
    const png = await page.evaluate(async ({ d, n, S }) => {
      const load = s => new Promise((ok, no) => { const i = new Image(); i.onload = () => ok(i); i.onerror = no; i.src = s; });
      const [di, ni] = await Promise.all([load(d), load(n)]);
      const c = document.createElement('canvas'); c.width = c.height = S; const x = c.getContext('2d', { willReadFrequently: true });
      x.imageSmoothingQuality = 'high';
      x.drawImage(di, 0, 0, S, S); const D = x.getImageData(0, 0, S, S).data;
      x.drawImage(ni, 0, 0, S, S); const N = x.getImageData(0, 0, S, S);
      const L = new Float32Array(S * S);
      for (let i = 0; i < L.length; i++) L[i] = .2126 * D[i * 4] + .7152 * D[i * 4 + 1] + .0722 * D[i * 4 + 2];
      const s = Float32Array.from(L).sort(), lo = s[Math.floor(L.length * .01)], hi = s[Math.floor(L.length * .99)];
      for (let i = 0; i < L.length; i++) {
        const v = Math.min(1, Math.max(0, (L[i] - lo) / (hi - lo)));
        N.data[i * 4 + 2] = N.data[i * 4 + 1]; N.data[i * 4 + 1] = N.data[i * 4]; N.data[i * 4] = Math.round(v * 255); N.data[i * 4 + 3] = 255;
      }
      x.putImageData(N, 0, 0); return c.toDataURL('image/png');
    }, { d: await data(dif), n: await data(nor), S: 512 });
    const tmp = join(cache, `${role}.png`);
    await writeFile(tmp, Buffer.from(png.split(',')[1], 'base64'));
    execFileSync('cwebp', ['-quiet', '-m', '6', '-q', '66', tmp, '-o', join(OUT, `${role}.webp`)]);
    console.log(`${OUT}/${role}.webp  (${id}, ${((await stat(join(OUT, `${role}.webp`))).size / 1024).toFixed(0)} KB)`);
  }
  await browser.close();
}

if (args.includes('--stills') || args.includes('--stills-only')) {
  // the page renders its own last frame at full resolution; window.AremcaGeologyOptions asks for it
  const browser = await chromium.launch({ args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader'] });
  const shots = [
    // name, CSS size, device scale, output widths (the first is the size rendered)
    ['still-wide', 1600, 900, 1.5, [2400, 1600, 1200]],
    ['still-tall', 600, 760, 2, [1200, 800]],
  ];
  for (const [name, w, h, scale, widths] of shots) {
    const page = await browser.newPage({ viewport: { width: w, height: h }, deviceScaleFactor: scale });
    await page.addInitScript(() => { window.AremcaGeologyOptions = { still: true }; });
    await page.goto(`http://127.0.0.1:${port}/tools/geology-still.html`);
    await page.waitForFunction(() => window.AremcaGeologyStill === 'ready', null, { timeout: 120000 });
    const tmp = join(cache, `${name}.png`);
    await page.locator('canvas').screenshot({ path: tmp, omitBackground: false });
    console.log(name, 'label positions (%):', JSON.stringify(await page.evaluate(() => window.AremcaGeologyLabels)));
    for (const [i, wd] of widths.entries()) {
      const out = join(OUT, `${name}-${wd}.webp`);
      execFileSync('cwebp', ['-quiet', '-m', '6', '-sharp_yuv', '-q', i ? '74' : '68', ...(i ? ['-resize', String(wd), '0'] : []), tmp, '-o', out]);
      console.log(`${out}  (${((await stat(out)).size / 1024).toFixed(0)} KB)`);
    }
    await page.close();
  }
  await browser.close();
}
