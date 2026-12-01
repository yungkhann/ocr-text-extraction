import test from 'node:test';
import assert from 'node:assert/strict';
import { mkdtemp, realpath, readFile, writeFile, copyFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join, resolve } from 'node:path';
import { spawn } from 'node:child_process';
import { once } from 'node:events';
import { bootstrap, studioRoot } from '../scripts/bootstrap.mjs';

test('real browser QA catches injected defects and passes the repaired fixture', { timeout: 120000 }, async () => {
  const dir = await mkdtemp(join(await realpath(tmpdir()), 'studio-browser-test-'));
  await bootstrap(dir);
  await copyFile(resolve(studioRoot, 'examples/fixture/index.html'), resolve(dir, 'index.html'));
  const c = JSON.parse(await readFile(resolve(dir, 'studio.config.json'), 'utf8'));
  c.qa = JSON.parse(await readFile(resolve(studioRoot, 'examples/fixture/qa.json'), 'utf8'));
  const server = spawn(process.execPath, [resolve(studioRoot, 'scripts/fixture-server.mjs'), '--root', dir, '--port', '0'], { stdio: ['ignore', 'pipe', 'pipe'] });
  async function audit(cycle) {
    const child = spawn(process.execPath, [resolve(studioRoot, 'scripts/visual-audit.mjs'), '--root', dir, '--out', `studio/evidence/${cycle}`], { stdio: ['ignore', 'pipe', 'pipe'] });
    let output = ''; child.stdout.on('data', d => output += d); child.stderr.on('data', d => output += d);
    const [code] = await once(child, 'close');
    const report = JSON.parse(await readFile(resolve(dir, `studio/evidence/${cycle}/report.json`), 'utf8'));
    return { code, report, output };
  }
  try {
    const [line] = await Promise.race([once(server.stdout, 'data'), once(server, 'exit').then(([code]) => { throw new Error(`Server exited ${code}`); })]);
    c.qa.baseURL = line.toString().match(/http:\/\/127\.0\.0\.1:\d+/)[0];
    c.qa.routes[0].path = '/?broken=1';
    c.qa.routes[0].steps.find(s => s.action === 'url').value = '/?broken=1#services';
    await writeFile(resolve(dir, 'studio.config.json'), JSON.stringify(c, null, 2));
    const broken = await audit('broken');
    assert.equal(broken.code, 1, broken.output);
    for (const kind of ['console', 'http', 'overflow', 'broken-image', 'accessibility']) assert.ok(broken.report.issues.some(x => x.kind === kind), `Missing detected defect: ${kind}`);
    c.qa.routes[0].path = '/';
    c.qa.routes[0].steps.find(s => s.action === 'url').value = '/#services';
    await writeFile(resolve(dir, 'studio.config.json'), JSON.stringify(c, null, 2));
    const repaired = await audit('repaired');
    assert.equal(repaired.code, 0, repaired.output);
    assert.equal(repaired.report.cases.length, 6);
    assert.equal(repaired.report.captures.length, 12);
    assert.equal(repaired.report.visualStatus, 'pending');
    assert.deepEqual(repaired.report.issues, []);
    console.log(`Browser regression evidence: ${dir}`);
  } finally { server.kill('SIGTERM'); }
});
