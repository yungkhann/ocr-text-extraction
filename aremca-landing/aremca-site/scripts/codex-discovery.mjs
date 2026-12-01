import { spawn } from 'node:child_process';
import { createInterface } from 'node:readline';
import { resolve } from 'node:path';

// Read-only app-server protocol. No thread/model session is created.
const cwd = resolve(process.argv[2] ?? '.');
const child = spawn('codex', ['--no-daemon', 'app-server', '--listen', 'stdio://'], { cwd, stdio: ['pipe', 'pipe', 'pipe'] });
const pending = new Map();
let serial = 0;
let stderr = '';
child.stderr.on('data', data => { stderr = (stderr + data).slice(-2000); });
const lines = createInterface({ input: child.stdout });
lines.on('line', line => {
  try {
    const message = JSON.parse(line);
    if (pending.has(message.id)) {
      const { done, fail } = pending.get(message.id);
      pending.delete(message.id);
      if (message.error) fail(new Error(JSON.stringify(message.error))); else done(message.result);
    }
  } catch { /* Non-protocol startup output is not evidence. */ }
});
child.on('error', error => { for (const p of pending.values()) p.fail(error); });
child.on('exit', code => { for (const p of pending.values()) p.fail(new Error(`Codex app-server exited ${code}: ${stderr}`)); });
function request(method, params) {
  return new Promise((done, fail) => {
    const id = ++serial;
    pending.set(id, { done, fail });
    child.stdin.write(JSON.stringify({ id, method, params }) + '\n');
  });
}
const timeout = setTimeout(() => { for (const p of pending.values()) p.fail(new Error('Codex discovery timed out')); child.kill(); }, 20000);
try {
  await request('initialize', { clientInfo: { name: 'website_studio_discovery', version: '1.0' } });
  child.stdin.write(JSON.stringify({ method: 'initialized' }) + '\n');
  const result = await request('skills/list', { cwds: [cwd], forceReload: true });
  const found = [];
  function walk(value) {
    if (Array.isArray(value)) value.forEach(walk);
    else if (value && typeof value === 'object') {
      if (value.name === 'site-studio') found.push({ name: value.name, path: value.path, enabled: value.enabled });
      Object.values(value).forEach(walk);
    }
  }
  walk(result);
  console.log(JSON.stringify({ cwd, discovered: found }, null, 2));
  if (!found.length) process.exitCode = 1;
} catch (e) { console.error(e.message); process.exitCode = 1; }
finally { clearTimeout(timeout); child.kill(); lines.close(); }
