import { createServer } from 'node:http';
import { readFile } from 'node:fs/promises';
import { resolve } from 'node:path';
import { args, within } from './lib.mjs';

const a = args(process.argv.slice(2), ['--root', '--port']);
const root = resolve(a.root ?? 'examples/fixture');
const port = Number(a.port ?? 4173);
const server = createServer(async (req, res) => {
  try {
    const url = new URL(req.url, `http://127.0.0.1:${port}`);
    // This fixture intentionally serves one known file; never expose arbitrary local files.
    if (req.method !== 'GET' || !['/', '/index.html'].includes(url.pathname)) { res.writeHead(404); return res.end('Not found'); }
    let body = await readFile(await within(root, 'index.html'), 'utf8');
    if (url.searchParams.has('broken')) body = body.replace('</body>', '<div style="width:2400px">Overflow defect</div><img src="/missing.png"><script>console.error("intentional fixture error")</script></body>');
    res.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8', 'Cache-Control': 'no-store' });
    res.end(body);
  } catch { res.writeHead(500); res.end('Fixture error'); }
});
server.listen(port, '127.0.0.1', () => console.log(`Fixture: http://127.0.0.1:${server.address().port}`));
for (const signal of ['SIGINT', 'SIGTERM']) process.on(signal, () => server.close(() => process.exit(0)));
