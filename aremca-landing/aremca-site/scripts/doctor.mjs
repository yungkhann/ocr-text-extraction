import { homedir } from 'node:os';
import { resolve, join } from 'node:path';
import { readdir, readFile, access } from 'node:fs/promises';
import { createRequire } from 'node:module';

const root = resolve('.');
const home = homedir();
const skillRoots = ['.agents/skills', '.claude/skills'].map(p => resolve(root, p)).concat(['.agents/skills', '.codex/skills', '.claude/skills', '.claude/plugins/cache'].map(p => join(home, p)));
const matches = [];
async function scan(dir, depth = 0) {
  if (depth > 6) return;
  let entries; try { entries = await readdir(dir, { withFileTypes: true }); } catch { return; }
  for (const e of entries) {
    const path = join(dir, e.name);
    if (e.name === 'SKILL.md' && e.isFile()) {
      const body = await readFile(path, 'utf8');
      const name = body.match(/^name:\s*["']?([^\n"']+)/m)?.[1]?.trim();
      if (name && /site-studio|frontend-design|critique|audit|polish|adapt|normalize|typeset|layout|animate|verification-loop|strategic-compact|security-review|frontend-patterns|prototype|code-review|grilling|tdd|diagnosing-bugs|research/.test(name)) matches.push({ name, path });
    } else if (e.isDirectory() || e.isSymbolicLink()) await scan(path, depth + 1);
  }
}
for (const path of skillRoots) await scan(path);
const tools = {};
const require = createRequire(resolve(root, 'tooling/visual-qa/package.json'));
for (const name of ['playwright', '@axe-core/playwright']) {
  try { const mod = require(name); tools[name] = { available: true, ...(name === 'playwright' ? { browserPath: mod.chromium.executablePath(), browserPresent: await access(mod.chromium.executablePath()).then(() => true, () => false) } : {}) }; }
  catch { tools[name] = { available: false }; }
}
console.log(JSON.stringify({ node: process.version, project: root, skills: matches, tools, notes: ['Inventory only; no installs, secret/config reads or browser launch.', 'Installed files do not prove runtime activation; select site-studio in a fresh agent session.', 'A frontend-design name alone does not establish Anthropic provenance.'] }, null, 2));
