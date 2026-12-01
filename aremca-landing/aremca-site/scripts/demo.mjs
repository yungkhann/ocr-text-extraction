import { mkdtemp, copyFile, readFile, writeFile, realpath } from 'node:fs/promises';
import { resolve, join } from 'node:path';
import { tmpdir } from 'node:os';
import { spawn } from 'node:child_process';
import { once } from 'node:events';
import { bootstrap, studioRoot } from './bootstrap.mjs';

// A disposable project is initialized and tested without installing a framework or touching user projects.
const target = await mkdtemp(join(await realpath(tmpdir()), 'website-studio-demo-'));
await bootstrap(target);
await copyFile(resolve(studioRoot, 'examples/fixture/index.html'), resolve(target, 'index.html'));
const c = JSON.parse(await readFile(resolve(target, 'studio.config.json'), 'utf8'));
c.qa = JSON.parse(await readFile(resolve(studioRoot, 'examples/fixture/qa.json'), 'utf8'));
c.checks = [{ name: 'fixture server syntax (HTML fixture has no compilation or TypeScript step)', command: [process.execPath, '--check', 'scripts/fixture-server.mjs'] }];
await writeFile(resolve(target, 'studio/plans/IMPLEMENTATION.md'), '# Fixture plan\n\nFictional static repair workshop; supplied sample copy, no external assets/references. Core journey: navigation and local demo form feedback. No framework build or TypeScript check applies to this single HTML fixture. QA checks rendered behavior and accessibility. This demo is a pipeline test, not a completed client website.\n');
await writeFile(resolve(target, 'studio/input/BRIEF.md'), '# Fixture brief\n\nCreate a fictional outdoor-equipment repair page. Audience: people considering a repair. Main action: ask about a repair. A demo form gives local feedback without sending email. Static HTML; no backend, external facts, assets or reference websites.\n');
await writeFile(resolve(target, 'studio/design/DESIGN.md'), '# Fixture design\n\nQuiet workshop identity, green ink (#183f31) on pale green (#edf3ee), restrained rust focus accent (#a3331a). System sans typography, responsive 3-7rem heading, content max-width 1320px, fluid 1.25-4rem spacing. Two-column hero becomes one column below 700px; repair service row follows. A typographic workshop panel supplies the signature without image assets. Visible focus and one 450ms entrance animation; reduced motion has no animation.\n');
await writeFile(resolve(target, 'studio/design/REFERENCE_ANALYSIS.md'), '# Fixture references\n\nNone supplied. Direction derives from the fictional workshop subject. No external site was inspected or copied.\n');
const server = spawn(process.execPath, [resolve(studioRoot, 'scripts/fixture-server.mjs'), '--root', target, '--port', '0'], { stdio: ['ignore', 'pipe', 'inherit'] });
async function run(script, args) {
  const child = spawn(process.execPath, [resolve(studioRoot, 'scripts', script), ...args], { cwd: target, stdio: 'inherit' });
  const [code] = await once(child, 'close');
  if (code !== 0) throw new Error(`${script} failed (${code})`);
}
try {
  const [line] = await Promise.race([once(server.stdout, 'data'), once(server, 'exit').then(([code]) => { throw new Error(`Fixture server exited: ${code}`); }), new Promise((_, reject) => { const t = setTimeout(() => reject(new Error('Fixture start timeout')), 10000); t.unref(); })]);
  c.qa.baseURL = line.toString().match(/http:\/\/127\.0\.0\.1:\d+/)?.[0];
  if (!c.qa.baseURL) throw new Error('Fixture did not report its local URL');
  await writeFile(resolve(target, 'studio.config.json'), JSON.stringify(c, null, 2) + '\n');
  await run('checks.mjs', ['--root', target]);
  await run('visual-audit.mjs', ['--root', target, '--out', 'studio/evidence/cycle-1']);
  console.log(`\nDisposable project: ${target}\nBrowser evidence is ready for actual image inspection. No visual verdict was generated.\nRun the gate after writing a real visual-review.json.\nThe browser QA module was reused from the studio; the new project's tooling dependencies remain uninstalled.`);
} finally { server.kill('SIGTERM'); }
