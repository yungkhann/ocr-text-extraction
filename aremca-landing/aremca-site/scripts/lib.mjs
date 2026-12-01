import { readFile, readdir, lstat, realpath, mkdir, writeFile } from 'node:fs/promises';
import { constants } from 'node:fs';
import { resolve, relative, isAbsolute, sep, dirname } from 'node:path';
import { createHash } from 'node:crypto';

export const hash = data => createHash('sha256').update(data).digest('hex');
export const json = async path => JSON.parse(await readFile(path, 'utf8'));
export async function within(root, path) {
  const base = await realpath(root);
  const target = resolve(base, path);
  const rel = relative(base, target);
  if (rel.startsWith(`..${sep}`) || rel === '..' || isAbsolute(rel)) throw new Error(`Path escapes project: ${path}`);
  let current = target;
  while (true) {
    try {
      const actual = await realpath(current);
      const r = relative(base, actual);
      if (r.startsWith(`..${sep}`) || r === '..' || isAbsolute(r)) throw new Error(`Symlink escapes project: ${path}`);
      break;
    } catch (error) { if (error.code !== 'ENOENT') throw error; current = dirname(current); }
  }
  return target;
}
export async function save(path, value, root) {
  if (!root) throw new Error('A project root is required for output writes');
  path = await within(root, path);
  await mkdir(dirname(path), { recursive: true });
  await within(root, path);
  await writeFile(path, typeof value === 'string' ? value : JSON.stringify(value, null, 2) + '\n', { flag: constants.O_WRONLY | constants.O_CREAT | constants.O_TRUNC | constants.O_NOFOLLOW });
}
export async function config(root) {
  const c = await json(await within(root, 'studio.config.json'));
  if (c.version !== 1 || !Array.isArray(c.sourcePaths) || !c.sourcePaths.length) throw new Error('Unsupported or incomplete studio.config.json');
  return c;
}
export async function fingerprint(root, c) {
  const files = new Set();
  const generated = new Set(['dist', '.next', '.astro', 'coverage', 'studio/evidence', 'studio/reviews']);
  async function walk(path) {
    const rel = relative(root, path).split(sep).join('/');
    if (generated.has(rel) || rel.split('/').some(part => part === 'node_modules' || part === '.git' || part.startsWith('.env'))) return;
    let s; try { s = await lstat(path); } catch (e) { if (e.code === 'ENOENT') return; throw e; }
    if (s.isSymbolicLink()) throw new Error(`Source symlink is not fingerprinted: ${relative(root, path)}. Use real project-local files.`);
    if (s.isDirectory()) {
      for (const entry of await readdir(path)) await walk(resolve(path, entry));
    } else if (s.isFile()) files.add(relative(root, path));
  }
  for (const path of c.sourcePaths) await walk(await within(root, path));
  const entries = [];
  for (const path of [...files].sort()) entries.push([path, hash(await readFile(await within(root, path)))]);
  return { digest: hash(JSON.stringify(entries)), fileCount: entries.length };
}
export function args(argv, allowed) {
  const out = {};
  for (let i = 0; i < argv.length; i++) {
    if (!allowed.includes(argv[i])) throw new Error(`Unknown option: ${argv[i]}`);
    const key = argv[i].slice(2);
    if (['dry-run', 'help'].includes(key)) out[key] = true;
    else { if (!argv[i + 1] || argv[i + 1].startsWith('--')) throw new Error(`Value required: ${argv[i]}`); out[key] = argv[++i]; }
  }
  return out;
}
