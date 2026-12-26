// Yerel önizleme: node serve.mjs [port]  → dist/
import http from 'node:http'; import fs from 'node:fs'; import path from 'node:path';
const KOK = path.join(path.dirname(new URL(import.meta.url).pathname).replace(/^\/([A-Za-z]:)/, '$1'), 'dist');
const T = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript', '.css': 'text/css', '.webp': 'image/webp', '.png': 'image/png', '.jpg': 'image/jpeg', '.mp4': 'video/mp4', '.woff2': 'font/woff2', '.xml': 'application/xml', '.txt': 'text/plain', '.json': 'application/json' };
const port = +(process.argv[2] || 8098);
process.on('uncaughtException', e => console.error('hata', e.message));
http.createServer((q, r) => {
  try {
  let u = decodeURIComponent(q.url.split('?')[0]);
  let f = path.join(KOK, u);
  if (!f.startsWith(KOK)) { r.writeHead(403); return r.end(); }
  if (fs.existsSync(f) && fs.statSync(f).isDirectory()) { if (!u.endsWith('/')) { r.writeHead(308, { Location: u + '/' }); return r.end(); } f = path.join(f, 'index.html'); }
  if (!fs.existsSync(f)) { r.writeHead(404, { 'Content-Type': T['.html'] }); return fs.createReadStream(path.join(KOK, '404.html')).pipe(r); }
  const st = fs.statSync(f), tip = T[path.extname(f)] || 'application/octet-stream', rng = q.headers.range;
  if (rng && tip === 'video/mp4') { const [a, b] = rng.replace('bytes=', '').split('-'); const s = +a, e = b ? +b : st.size - 1; r.writeHead(206, { 'Content-Type': tip, 'Content-Range': `bytes ${s}-${e}/${st.size}`, 'Accept-Ranges': 'bytes', 'Content-Length': e - s + 1 }); return fs.createReadStream(f, { start: s, end: e }).pipe(r); }
  r.writeHead(200, { 'Content-Type': tip, 'Content-Length': st.size, 'Accept-Ranges': 'bytes' }); fs.createReadStream(f).on('error', () => r.destroy()).pipe(r);
  } catch (e) { try { r.writeHead(500); r.end(); } catch { } }
}).listen(port, () => console.log('http://127.0.0.1:' + port));
