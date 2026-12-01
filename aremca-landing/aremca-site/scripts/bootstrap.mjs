import { fileURLToPath } from 'node:url';
import { resolve, dirname, relative, sep, join, parse } from 'node:path';
import { lstat, readdir, readFile, mkdir, writeFile } from 'node:fs/promises';

export const studioRoot = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const roots = ['AGENTS.md', 'CLAUDE.md', '.gitignore', 'prevent-slop.md', 'studio.config.json', '.agents/skills/site-studio', '.claude/skills/site-studio', 'studio/WORKFLOW.md', 'studio/QUALITY_GATES.md', 'studio/INTEGRATIONS.md', 'studio/STATE.md', 'studio/input', 'studio/design', 'studio/workflows', 'scripts', 'tooling/visual-qa/package.json', 'tooling/visual-qa/package-lock.json', 'tooling/visual-qa/review.example.json', 'templates', 'examples/fixture', 'tests'];
export async function templateFiles() {
  const files = [{ from: 'templates/PROJECT_README.md', to: 'README.md' }];
  async function walk(path) {
    const s = await lstat(resolve(studioRoot, path));
    if (s.isSymbolicLink()) throw new Error(`Template symlink rejected: ${path}`);
    if (s.isDirectory()) { for (const name of (await readdir(resolve(studioRoot, path))).sort()) await walk(join(path, name)); }
    else files.push({ from: path, to: path });
  }
  for (const root of roots) await walk(root);
  for (const path of ['studio/plans/.gitkeep', 'studio/reviews/.gitkeep', 'studio/evidence/.gitkeep']) files.push({ from: path, to: path });
  return files;
}
async function stat(path) { try { return await lstat(path); } catch (e) { if (e.code === 'ENOENT') return null; throw e; } }
async function noSymlinks(path) {
  let current = parse(path).root;
  for (const part of path.slice(current.length).split(sep).filter(Boolean)) {
    current = join(current, part);
    const s = await stat(current);
    // macOS /tmp is a system alias; resolve user paths explicitly instead of following arbitrary links.
    if (s?.isSymbolicLink()) throw new Error(`Symlink destination rejected: ${current}. Use its real path.`);
  }
}
export async function bootstrap(destination, { dryRun = false } = {}) {
  const dest = resolve(destination);
  const rel = relative(studioRoot, dest);
  if (!rel || !rel.startsWith(`..${sep}`) && rel !== '..' || !relative(dest, studioRoot).startsWith(`..${sep}`)) throw new Error('Destination must not overlap the studio template');
  await noSymlinks(dest);
  const entries = [];
  const conflicts = [];
  for (const entry of await templateFiles()) {
    const path = resolve(dest, entry.to);
    await noSymlinks(dirname(path));
    const data = await readFile(resolve(studioRoot, entry.from));
    const s = await stat(path);
    if (s && (!s.isFile() || s.isSymbolicLink() || !(await readFile(path)).equals(data))) conflicts.push(entry.to);
    entries.push({ ...entry, path, data, exists: Boolean(s) });
  }
  if (conflicts.length) throw new Error(`No files written. Existing files differ: ${conflicts.join(', ')}. Initialize an empty directory and merge reviewed files manually.`);
  const pending = entries.filter(e => !e.exists);
  if (!dryRun) for (const entry of pending) {
    await mkdir(dirname(entry.path), { recursive: true });
    await noSymlinks(dirname(entry.path));
    await writeFile(entry.path, entry.data, { flag: 'wx' });
  }
  return { destination: dest, dryRun, created: pending.map(e => e.to), unchanged: entries.length - pending.length };
}
if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  try {
    const argv = process.argv.slice(2);
    if (!argv.length || argv.includes('--help')) { console.log('Usage: node scripts/bootstrap.mjs DESTINATION [--dry-run]\nCreates project files only. No overwrite, install, git, hooks or deployment.'); }
    else {
      if (argv.length > 2 || argv.slice(1).some(x => x !== '--dry-run') || argv[0].startsWith('--')) throw new Error('Expected DESTINATION [--dry-run]');
      const result = await bootstrap(argv[0], { dryRun: argv.includes('--dry-run') });
      console.log(`${result.dryRun ? 'Would create' : 'Created'} ${result.created.length} files; ${result.unchanged} identical files preserved.\n${result.destination}`);
    }
  } catch (e) { console.error(e.message); process.exitCode = 1; }
}
