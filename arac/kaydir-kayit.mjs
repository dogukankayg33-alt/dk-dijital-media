// Siteyi telefon boyutunda kaydırırken kare kare JPEG kaydeder: node --experimental-websocket kaydir-kayit.mjs <url> <klasor> <kare> <bitisY_vh>
import { spawn } from 'child_process'; import fs from 'fs';
const [url, out, N = '150', son = '4'] = process.argv.slice(2);
fs.mkdirSync(out, { recursive: true });
const port = 9300 + Math.floor(Math.random() * 500), prof = `${process.env.TEMP}/dk-reels-edge${port}`;
const p = spawn('C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe', ['--headless=new', '--remote-debugging-port=' + port, '--user-data-dir=' + prof, '--no-first-run', '--enable-gpu', '--window-size=' + (process.env.W||405) + ',' + (process.env.H||720) + '', 'about:blank'], { stdio: 'ignore' });
const S = x => new Promise(r => setTimeout(r, x)); let t;
for (let i = 0; i < 40; i++) { try { t = (await (await fetch(`http://127.0.0.1:${port}/json`)).json()).find(x => x.type === 'page'); if (t) break; } catch { } await S(250); }
const ws = new WebSocket(t.webSocketDebuggerUrl); await new Promise(r => ws.onopen = r);
let n = 0; const b = new Map(); ws.onmessage = e => { const m = JSON.parse(e.data); if (m.id) { b.get(m.id)?.(m.result || m); b.delete(m.id); } };
const s = (method, params = {}) => new Promise(r => { const id = ++n; b.set(id, r); ws.send(JSON.stringify({ id, method, params })); });
await s('Page.enable'); await s('Emulation.setDeviceMetricsOverride', { width: +(process.env.W||405), height: +(process.env.H||720), deviceScaleFactor: +(process.env.DSF||1.3334), mobile: !process.env.W });
await s('Page.navigate', { url }); await S(4000);
const ev = e => s('Runtime.evaluate', { expression: e, returnByValue: true });
const vh = (await ev('innerHeight')).result.value, bit = vh * +son;
const ease = x => x < .5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2;
for (let i = 0; i < +N; i++) {
  const y = Math.round((process.env.DUZ ? i / (+N - 1) : ease(i / (+N - 1))) * bit);
  await ev(`window.scrollTo(0,${y})`); await S(+(process.env.BEKLE||70));
  const g = await s('Page.captureScreenshot', { format: 'jpeg', quality: 88 });
  fs.writeFileSync(`${out}/f${String(i).padStart(3, '0')}.jpg`, Buffer.from(g.data, 'base64'));
}
console.log('tamam', N, 'kare, bitis', bit); await s('Browser.close').catch(() => { }); p.kill(); setTimeout(() => { try { fs.rmSync(prof, { recursive: true, force: true }) } catch { }; process.exit() }, 1200);
