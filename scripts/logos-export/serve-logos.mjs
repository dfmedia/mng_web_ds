// Lets Figma's Desktop Bridge plugin read the logo files in the zips downloaded from Drive.
// Read-only: it writes nothing, serves only logo images from those zips, and only to this computer.
// Run:  node ~/Downloads/serve-logos.mjs      Stop: Control-C
import fs from 'node:fs'; import os from 'node:os'; import path from 'node:path'; import http from 'node:http'; import zlib from 'node:zlib';
const dir = process.argv[2] || path.join(os.homedir(), 'Downloads');
const TOP = /^(Master Logos SVG|App Logos|BlueConic Logos|Email Ops Logos|ex-co Video Logos|PageSuite Logos|Paid Media Logos|Paywall Logos|Social Logos|Web Logos|Fake Newspaper Logos)\//;
const TYPE = { svg: 'image/svg+xml', png: 'image/png', jpg: 'image/jpeg', jpeg: 'image/jpeg' };
const zips = fs.readdirSync(dir).filter(f => /^(Master Logos SVG|Fake Newspaper Logos|drive-download-).*\.zip$/.test(f)).map(f => path.join(dir, f)).sort((a, b) => fs.statSync(a).mtimeMs - fs.statSync(b).mtimeMs);
const files = new Map();
for (const zip of zips) {
  const b = fs.readFileSync(zip); let e = b.length - 22; while (e >= 0 && b.readUInt32LE(e) !== 0x06054b50) e--;
  if (e < 0) { console.error('Skipped (not a complete zip):', path.basename(zip)); continue; }
  let p = b.readUInt32LE(e + 16), n0 = files.size;
  for (let i = b.readUInt16LE(e + 10); i > 0; i--) {
    const method = b.readUInt16LE(p + 10), size = b.readUInt32LE(p + 20), n = b.readUInt16LE(p + 28), x = b.readUInt16LE(p + 30), c = b.readUInt16LE(p + 32), off = b.readUInt32LE(p + 42);
    const name = b.toString('utf8', p + 46, p + 46 + n).normalize('NFC'); p += 46 + n + x + c;
    if (!TOP.test(name) || !TYPE[name.split('.').pop().toLowerCase()]) continue;
    const start = off + 30 + b.readUInt16LE(off + 26) + b.readUInt16LE(off + 28), raw = b.subarray(start, start + size);
    files.set(name, method === 8 ? zlib.inflateRawSync(raw) : raw);
  }
  console.log(`${files.size - n0} logos from ${path.basename(zip)}`);
}
if (!files.size) { console.error('No logo zips found in ' + dir); process.exit(1); }
const h = { 'Access-Control-Allow-Origin': '*', 'Access-Control-Allow-Private-Network': 'true', 'Cache-Control': 'no-store' };
const srv = http.createServer((q, r) => {
  if (q.method === 'OPTIONS') return r.writeHead(204, h).end();
  if (q.method !== 'GET') return r.writeHead(405, h).end();
  const u = new URL(q.url, 'http://localhost');
  if (u.pathname === '/list') return r.writeHead(200, { ...h, 'Content-Type': 'application/json' }).end(JSON.stringify([...files.keys()]));
  const k = u.searchParams.get('f') || '', f = files.get(k);
  f ? r.writeHead(200, { ...h, 'Content-Type': TYPE[k.split('.').pop().toLowerCase()] }).end(f) : r.writeHead(404, h).end();
});
srv.on('error', err => { console.error(err.code === 'EADDRINUSE' ? 'Port 9232 is in use. Stop the other copy (Control-C) and try again.' : err); process.exit(1); });
srv.listen(9232, '127.0.0.1', () => console.log(`Ready: ${files.size} logos. Leave this window open until Claude says it's done.`));
