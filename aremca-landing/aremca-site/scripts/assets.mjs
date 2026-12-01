import { access } from 'node:fs/promises';
import { resolve } from 'node:path';
import { pathToFileURL } from 'node:url';
import { json, within } from './lib.mjs';

export async function validateAssets(root) {
  const register = await json(await within(root, 'studio/input/asset-register.json'));
  const issues = [];
  if (register.version !== 1 || !Array.isArray(register.assets)) return ['Invalid asset register'];
  const ids = new Set();
  for (const asset of register.assets) {
    if (!asset.id || ids.has(asset.id)) issues.push(`Missing or duplicate asset id: ${asset.id}`);
    ids.add(asset.id);
    if (!['user-provided', 'original', 'licensed-external'].includes(asset.origin)) issues.push(`${asset.id}: unknown origin`);
    if (asset.status !== 'approved' || !asset.permissionEvidence) issues.push(`${asset.id}: permission not documented`);
    if (asset.origin === 'licensed-external' && (!asset.sourceURL || !asset.license || !asset.licenseURL || !asset.restrictions)) issues.push(`${asset.id}: external licensing fields incomplete`);
    if (asset.attributionRequired && !asset.attributionLocation) issues.push(`${asset.id}: attribution location missing`);
    if (asset.placeholder) issues.push(`${asset.id}: final placeholder remains`);
    try { await access(await within(root, asset.path)); } catch (e) { issues.push(`${asset.id}: invalid/missing local file (${e.message})`); }
  }
  return issues;
}
if (process.argv[1] && import.meta.url === pathToFileURL(resolve(process.argv[1])).href) {
  const issues = await validateAssets(resolve(process.argv[2] ?? '.'));
  console.log(issues.length ? issues.join('\n') : 'Asset register: PASS (documentary checks only; rights require source evidence)');
  process.exitCode = issues.length ? 1 : 0;
}
