import { resolve } from 'node:path';
import { readFile } from 'node:fs/promises';
import { args, config, fingerprint, json, hash, within } from './lib.mjs';
import { validateAssets } from './assets.mjs';

const a = args(process.argv.slice(2), ['--root', '--report', '--review', '--checks']);
const root = resolve(a.root ?? '.');
const problems = [];
try {
  const c = await config(root);
  const current = await fingerprint(root, c);
  if (!c.qa.reducedMotion || ![1440, 768, 390].every(w => c.qa.viewports.some(v => v.width === w))) problems.push('Required viewports/reduced motion missing from config');
  const report = await json(await within(root, a.report ?? 'studio/evidence/latest/report.json'));
  const review = await json(await within(root, a.review ?? 'studio/reviews/visual-review.json'));
  const checks = await json(await within(root, a.checks ?? 'studio/evidence/checks.json'));
  if (report.version !== 1 || review.version !== 1 || checks.version !== 1) problems.push('Unsupported evidence version');
  if (report.source.digest !== current.digest || checks.source.digest !== current.digest) problems.push('Evidence is stale: source/config/inputs changed; rerun checks and QA');
  if (report.qaHash !== hash(JSON.stringify(c.qa))) problems.push('QA config differs from project config');
  if (!report.automatedPassed || report.issues.length) problems.push('Browser QA failed');
  if (!checks.passed || !checks.results.length || checks.results.some(r => r.exitCode !== 0) || checks.results.length !== c.checks.length || checks.results.some((r, i) => JSON.stringify(r.command) !== JSON.stringify(c.checks[i].command))) problems.push('Engineering checks failed or incomplete');
  if (review.runId !== report.runId || !['independent-agent', 'human', 'self-review'].includes(review.method) || !review.reviewer || !review.summary || review.verdict !== 'pass') problems.push('Visual review is missing, incomplete, or did not pass');
  if (review.method === 'self-review' && !review.limitation) problems.push('Self-review must disclose the missing independent reviewer');
  if (!Array.isArray(review.findings) || review.findings.some(f => f.status !== 'resolved' && f.type !== 'preference')) problems.push('Unresolved visual defects');
  for (const key of ['keyboard', 'focus', 'zoom', 'reducedMotion', 'motion']) {
    if (review.manualChecks?.[key]?.status !== 'pass' || !review.manualChecks[key].observation) problems.push(`Manual review missing or failed: ${key}`);
  }
  for (const path of ['studio/plans/IMPLEMENTATION.md', 'studio/design/DESIGN.md', 'studio/design/REFERENCE_ANALYSIS.md']) {
    const artifact = review.artifacts?.find(x => x.path === path);
    const contents = await readFile(await within(root, path));
    if (!contents.length || artifact?.status !== 'complete' || artifact.sha256 !== hash(contents) || !artifact.observation) problems.push(`Project artifact not reviewed or stale: ${path}`);
  }
  if (!(await readFile(await within(root, 'studio/reviews/FINAL.md'), 'utf8')).trim()) problems.push('Draft the final handoff before final verification');
  const captureIds = new Set();
  for (const capture of report.captures) {
    if (captureIds.has(capture.id)) problems.push(`Duplicate capture: ${capture.id}`);
    captureIds.add(capture.id);
    const png = await readFile(await within(root, capture.path));
    if (hash(png) !== capture.sha256) problems.push(`Screenshot changed: ${capture.id}`);
    const browserCase = report.cases.find(x => x.caseId === capture.caseId);
    if (png.length < 24 || !png.subarray(0, 8).equals(Buffer.from('89504e470d0a1a0a', 'hex')) || png.readUInt32BE(16) !== browserCase?.viewport.width) problems.push(`Invalid PNG or viewport width: ${capture.id}`);
    const r = review.captures?.find(r => r.id === capture.id && r.sha256 === capture.sha256);
    if (!r?.observation) problems.push(`Screenshot has no recorded inspection: ${capture.id}`);
  }
  const expected = new Set();
  for (const route of c.qa.routes) for (const viewport of c.qa.viewports) for (const motion of ['no-preference', 'reduce']) {
    const id = `${route.name}-${viewport.width}-${motion}`;
    expected.add(id);
    const cases = report.cases.filter(x => x.caseId === id && x.route === route.path && x.viewport.width === viewport.width && x.viewport.height === viewport.height && x.motion === motion);
    if (cases.length !== 1 || !report.captures.some(x => x.caseId === id && x.label === 'initial')) problems.push(`Missing or duplicated browser case: ${id}`);
    const steps = route.steps.filter(s => !(s.minWidth && viewport.width < s.minWidth || s.maxWidth && viewport.width > s.maxWidth));
    if (cases[0]?.assertions.length !== steps.length || cases[0]?.assertions.some((x, i) => !x.passed || x.action !== steps[i].action || x.selector !== steps[i].selector)) problems.push(`Incomplete smoke journey: ${id}`);
    for (const step of steps.filter(s => s.action === 'screenshot')) if (!report.captures.some(x => x.caseId === id && x.label === step.name)) problems.push(`Missing interaction capture: ${id}/${step.name}`);
  }
  if (report.cases.length !== expected.size || report.cases.some(x => !expected.has(x.caseId)) || report.captures.some(x => !expected.has(x.caseId))) problems.push('Unexpected browser coverage');
  const assets = await validateAssets(root);
  problems.push(...assets);
} catch (e) { problems.push(e.message); }
console.log(problems.length ? `NOT VERIFIED\n${problems.map(p => '- ' + p).join('\n')}` : 'VERIFIED: engineering checks, browser QA, assets and recorded visual review pass for this source fingerprint.');
process.exitCode = problems.length ? 1 : 0;
