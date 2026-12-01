import test from 'node:test';
import assert from 'node:assert/strict';
import { mkdtemp, readFile, writeFile, mkdir, symlink, access, realpath } from 'node:fs/promises';
import { resolve, join } from 'node:path';
import { tmpdir } from 'node:os';
import { spawnSync } from 'node:child_process';
import { bootstrap, studioRoot } from '../scripts/bootstrap.mjs';
import { fingerprint, config, within, hash, save } from '../scripts/lib.mjs';
import { validateAssets } from '../scripts/assets.mjs';
const temp = await realpath(tmpdir());
const fresh = prefix => mkdtemp(join(temp, prefix));

test('bootstrap is repeatable and omits host data, dependencies and evidence', async () => {
  const dir = await fresh('studio-test-');
  const first = await bootstrap(dir);
  assert.ok(first.created.length > 30);
  const second = await bootstrap(dir);
  assert.equal(second.created.length, 0);
  for (const file of ['frontend-slides', 'tooling/visual-qa/node_modules', 'studio/ENVIRONMENT_AUDIT.md', 'studio/evidence/checks.json']) await assert.rejects(access(resolve(dir, file)));
  assert.match(await readFile(resolve(dir, 'README.md'), 'utf8'), /Website project/);
});
test('dry-run writes nothing; conflicts abort before creating any file', async () => {
  const dir = await fresh('studio-test-');
  const target = resolve(dir, 'project');
  await bootstrap(target, { dryRun: true });
  await assert.rejects(access(target));
  await mkdir(target);
  await writeFile(resolve(target, 'README.md'), 'Preserve this');
  await assert.rejects(bootstrap(target), /No files written/);
  assert.equal(await readFile(resolve(target, 'README.md'), 'utf8'), 'Preserve this');
  await assert.rejects(access(resolve(target, 'AGENTS.md')));
});
test('bootstrap rejects destination symlinks and overlapping template', async () => {
  const dir = await fresh('studio-test-');
  const outside = await fresh('studio-outside-');
  await symlink(outside, resolve(dir, 'link'));
  await assert.rejects(bootstrap(resolve(dir, 'link/project')), /Symlink/);
  await assert.rejects(bootstrap(resolve(studioRoot, 'child')), /overlap/);
});
test('fingerprints invalidate source edits but ignore evidence; escaping paths rejected', async () => {
  const dir = await fresh('studio-test-');
  await bootstrap(dir);
  await writeFile(resolve(dir, 'index.html'), '<main>First</main>');
  const c = await config(dir);
  const before = await fingerprint(dir, c);
  await writeFile(resolve(dir, 'studio/evidence/result.json'), '{}');
  assert.equal((await fingerprint(dir, c)).digest, before.digest);
  await writeFile(resolve(dir, 'index.html'), '<main>Changed</main>');
  assert.notEqual((await fingerprint(dir, c)).digest, before.digest);
  await assert.rejects(within(dir, '../outside'), /escapes/);
  await symlink(temp, resolve(dir, 'outside'));
  await assert.rejects(within(dir, 'outside/file'), /escapes/);
});
test('empty checks and absent visual evidence fail closed', async () => {
  const dir = await fresh('studio-test-');
  await bootstrap(dir);
  let result = spawnSync(process.execPath, [resolve(studioRoot, 'scripts/checks.mjs'), '--root', dir], { encoding: 'utf8' });
  assert.notEqual(result.status, 0);
  assert.match(result.stderr, /Configure checks/);
  result = spawnSync(process.execPath, [resolve(studioRoot, 'scripts/verify.mjs'), '--root', dir], { encoding: 'utf8' });
  assert.equal(result.status, 1);
  assert.match(result.stdout, /NOT VERIFIED/);
});
test('asset gate rejects unknown permission, missing files and placeholders', async () => {
  const dir = await fresh('studio-test-');
  await bootstrap(dir);
  await writeFile(resolve(dir, 'studio/input/asset-register.json'), JSON.stringify({ version: 1, assets: [{ id: 'photo', path: 'public/missing.jpg', origin: 'licensed-external', status: 'pending', placeholder: true }] }));
  const issues = await validateAssets(dir);
  assert.ok(issues.some(i => i.includes('permission')));
  assert.ok(issues.some(i => i.includes('licensing')));
  assert.ok(issues.some(i => i.includes('placeholder')));
  assert.ok(issues.some(i => i.includes('missing')));
});
test('normal application reviews/evidence directories are fingerprinted', async () => {
  const dir = await fresh('studio-test-');
  await bootstrap(dir);
  await mkdir(resolve(dir, 'app/reviews'), { recursive: true });
  await writeFile(resolve(dir, 'app/reviews/page.tsx'), 'first');
  const c = await config(dir);
  const before = await fingerprint(dir, c);
  await writeFile(resolve(dir, 'app/reviews/page.tsx'), 'second');
  assert.notEqual((await fingerprint(dir, c)).digest, before.digest);
});
test('derived evidence/log paths cannot follow symlinks outside the project', async () => {
  const dir = await fresh('studio-test-');
  const outside = resolve(await fresh('studio-outside-'), 'keep.txt');
  await bootstrap(dir);
  await writeFile(outside, 'Keep this');
  const c = await config(dir);
  c.checks = [{ name: 'test check', command: [process.execPath, '-e', 'process.stdout.write("check output")'] }];
  await writeFile(resolve(dir, 'studio.config.json'), JSON.stringify(c));
  await symlink(outside, resolve(dir, 'studio/evidence/checks-0.log'));
  const result = spawnSync(process.execPath, [resolve(studioRoot, 'scripts/checks.mjs'), '--root', dir], { encoding: 'utf8' });
  assert.notEqual(result.status, 0);
  assert.equal(await readFile(outside, 'utf8'), 'Keep this');
  await assert.rejects(save(resolve(dir, 'studio/evidence/checks-0.log'), 'overwrite', dir), /escapes/);
});
test('final gate rejects repeated desktop evidence masquerading as full coverage', async () => {
  const dir = await fresh('studio-test-');
  await bootstrap(dir);
  const c = await config(dir);
  c.checks = [{ name: 'syntax', command: ['node', '--check', 'index.js'] }];
  await writeFile(resolve(dir, 'studio.config.json'), JSON.stringify(c));
  await writeFile(resolve(dir, 'studio/plans/IMPLEMENTATION.md'), 'Synthetic gate regression fixture');
  await writeFile(resolve(dir, 'studio/reviews/FINAL.md'), 'Synthetic gate regression fixture');
  const source = await fingerprint(dir, c);
  const png = Buffer.alloc(24); Buffer.from('89504e470d0a1a0a', 'hex').copy(png); png.writeUInt32BE(1440, 16);
  await writeFile(resolve(dir, 'studio/evidence/fake.png'), png);
  const entry = { caseId: 'home-1440-no-preference', route: '/', viewport: { width: 1440, height: 1000 }, motion: 'no-preference', assertions: [] };
  const capture = { id: 'duplicate', caseId: entry.caseId, label: 'initial', path: 'studio/evidence/fake.png', sha256: hash(png) };
  const report = { version: 1, runId: 'test', source, qaHash: hash(JSON.stringify(c.qa)), automatedPassed: true, issues: [], cases: Array(6).fill(entry), captures: Array(6).fill(capture) };
  const review = { version: 1, runId: 'test', method: 'human', reviewer: 'synthetic regression test', verdict: 'pass', summary: 'Synthetic data; never real visual evidence', findings: [], captures: [{ ...capture, observation: 'synthetic' }], manualChecks: Object.fromEntries(['keyboard', 'focus', 'zoom', 'reducedMotion', 'motion'].map(k => [k, { status: 'pass', observation: 'synthetic' }])), artifacts: [] };
  for (const path of ['studio/plans/IMPLEMENTATION.md', 'studio/design/DESIGN.md', 'studio/design/REFERENCE_ANALYSIS.md']) review.artifacts.push({ path, sha256: hash(await readFile(resolve(dir, path))), status: 'complete', observation: 'synthetic' });
  await save(resolve(dir, 'studio/evidence/report.json'), report, dir);
  await save(resolve(dir, 'studio/reviews/visual-review.json'), review, dir);
  await save(resolve(dir, 'studio/evidence/checks.json'), { version: 1, source, passed: true, results: [{ name: 'syntax', command: c.checks[0].command, exitCode: 0 }] }, dir);
  const result = spawnSync(process.execPath, [resolve(studioRoot, 'scripts/verify.mjs'), '--root', dir, '--report', 'studio/evidence/report.json'], { encoding: 'utf8' });
  assert.equal(result.status, 1);
  assert.match(result.stdout, /Missing or duplicated browser case/);
  assert.match(result.stdout, /Incomplete smoke journey/);
});
test('skill references resolve within the template and entrypoints have metadata', async () => {
  for (const file of ['.agents/skills/site-studio/SKILL.md', '.claude/skills/site-studio/SKILL.md']) {
    const body = await readFile(resolve(studioRoot, file), 'utf8');
    assert.match(body, /^---\nname: site-studio\ndescription: .+/);
    for (const match of body.matchAll(/\]\(([^)]+)\)/g)) {
      const target = resolve(studioRoot, file, '..', match[1]);
      assert.ok(target.startsWith(studioRoot));
      await access(target);
    }
  }
});
