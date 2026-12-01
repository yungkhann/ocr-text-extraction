import { spawn } from 'node:child_process';
import { resolve } from 'node:path';
import { args, config, fingerprint, save, within } from './lib.mjs';

const a = args(process.argv.slice(2), ['--root', '--out']);
const root = resolve(a.root ?? '.');
const c = await config(root);
const out = await within(root, a.out ?? 'studio/evidence/checks.json');
if (!Array.isArray(c.checks) || !c.checks.length) throw new Error('Configure checks first. Use real build/lint/typecheck/tests commands; document non-applicable checks in the plan.');
const source = await fingerprint(root, c);
const results = [];
for (const [i, check] of c.checks.entries()) {
  if (!check.name || !Array.isArray(check.command) || !check.command.length || check.command.some(x => typeof x !== 'string')) throw new Error('Each check needs name and command string array');
  const cwd = await within(root, check.cwd ?? '.');
  const timeout = check.timeoutMs ?? 120000;
  let log = '';
  const started = Date.now();
  const result = await new Promise(done => {
    const child = spawn(check.command[0], check.command.slice(1), { cwd, shell: false, stdio: ['ignore', 'pipe', 'pipe'], timeout });
    child.stdout.on('data', d => { log += d; process.stdout.write(d); });
    child.stderr.on('data', d => { log += d; process.stderr.write(d); });
    child.on('error', e => done({ exitCode: null, error: e.message }));
    child.on('close', (exitCode, signal) => done({ exitCode, signal }));
  });
  const logPath = out.replace(/\.json$/, '') + `-${i}.log`;
  await save(logPath, log, root);
  results.push({ name: check.name, command: check.command, ...result, durationMs: Date.now() - started, log: logPath.slice(root.length + 1) });
}
const end = await fingerprint(root, c);
const passed = source.digest === end.digest && results.every(r => r.exitCode === 0);
await save(out, { version: 1, generatedAt: new Date().toISOString(), source, passed, results }, root);
console.log(`Checks: ${passed ? 'PASS' : 'FAIL'}; ${out}`);
process.exitCode = passed ? 0 : 1;
