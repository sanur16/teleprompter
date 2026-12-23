// Optional: serves the teleprompter and saves finished clips straight to a folder on this computer.
//   node server.mjs [folder]        Settings: PORT (default 8787), HOST (default 127.0.0.1)
import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import { pipeline } from 'node:stream/promises';
import { fileURLToPath } from 'node:url';

const here = path.dirname(fileURLToPath(import.meta.url));
const folder = path.resolve(process.argv[2] || path.join(here, 'recordings'));
const port = Number(process.env.PORT || 8787);
const host = process.env.HOST || '127.0.0.1';
fs.mkdirSync(folder, { recursive: true });

function freeName(requested) {
  const clean = path.basename(requested).replace(/[\\/:*?"<>|\x00-\x1f]/g, '-').replace(/^\.+/, '').slice(-180);
  if (!/.\.(mp4|webm)$/.test(clean)) return null;
  const { name, ext } = path.parse(clean);
  let file = clean;
  for (let n = 2; fs.existsSync(path.join(folder, file)); n += 1) file = `${name} (${n})${ext}`;
  return file;
}

const server = http.createServer(async (req, res) => {
  const url = new URL(req.url, 'http://localhost');
  const json = (status, value) => { res.writeHead(status, { 'Content-Type': 'application/json' }); res.end(JSON.stringify(value)); };

  if (req.method === 'GET' && url.pathname === '/') {
    res.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8', 'Cache-Control': 'no-store' });
    return res.end(fs.readFileSync(path.join(here, 'index.html')));
  }
  if (req.method === 'GET' && url.pathname === '/api/status') return json(200, { app: 'teleprompter' });
  if (req.method === 'POST' && url.pathname === '/api/clips') {
    // Only accept clips from this page, never from another website open in the same browser
    if ((req.headers['sec-fetch-site'] || 'same-origin') !== 'same-origin') return json(403, { error: 'Not allowed' });
    const file = freeName(url.searchParams.get('name') || '');
    if (!file) return json(400, { error: 'Unsupported file name' });
    const part = path.join(folder, `.${file}.${Date.now()}.part`);
    try {
      await pipeline(req, fs.createWriteStream(part));
      fs.renameSync(part, path.join(folder, file));
      console.log(`Saved ${file}`);
      return json(200, { file });
    } catch (error) {
      fs.rmSync(part, { force: true });
      console.error(`Could not save ${file}: ${error.message}`);
      return res.destroyed ? undefined : json(500, { error: 'Could not save the clip' });
    }
  }
  json(404, { error: 'Not found' });
});
server.requestTimeout = 0; // long clips on slow Wi-Fi
server.listen(port, host, () => console.log(`Teleprompter: http://localhost:${port}\nClips save to: ${folder}`));
