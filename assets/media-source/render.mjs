// Renders RancoTech interface artwork and diagrams to WebP with headless Chrome (no extra dependencies).
// Usage: node assets/media-source/render.mjs [filter]
// Writes the HTML source of every composition to assets/media-source/html/ and the WebP to public/media/.
import { spawn } from 'node:child_process';
import { mkdirSync, writeFileSync, statSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { tmpdir } from 'node:os';
import { jobs } from './jobs.mjs';

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), '../..');
const CHROME = process.env.CHROME || '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome';
const PORT = 9611;
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const filter = process.argv[2];

const proc = spawn(CHROME, ['--headless=new', `--remote-debugging-port=${PORT}`, `--user-data-dir=${join(tmpdir(), 'ranco-render')}`, '--no-first-run', '--hide-scrollbars', '--force-color-profile=srgb', 'about:blank'], { stdio: 'ignore' });
for (let i = 0; i < 100; i++) { try { if ((await fetch(`http://127.0.0.1:${PORT}/json/version`)).ok) break; } catch {} await sleep(150); }
const tab = await (await fetch(`http://127.0.0.1:${PORT}/json/new?about:blank`, { method: 'PUT' })).json();
const ws = new WebSocket(tab.webSocketDebuggerUrl);
await new Promise((r) => ws.addEventListener('open', r, { once: true }));
let id = 0; const pending = new Map();
ws.addEventListener('message', (e) => { const m = JSON.parse(e.data); if (m.id && pending.has(m.id)) { const p = pending.get(m.id); pending.delete(m.id); m.error ? p.rej(new Error(m.error.message)) : p.res(m.result); } });
const send = (method, params = {}) => new Promise((res, rej) => { const i = ++id; pending.set(i, { res, rej }); ws.send(JSON.stringify({ id: i, method, params })); });
const evaluate = async (expression) => (await send('Runtime.evaluate', { expression, awaitPromise: true, returnByValue: true })).result.value;

await send('Page.enable');
const results = [];
for (const job of jobs.filter((j) => !filter || j.name.includes(filter))) {
  const html = job.html();
  const htmlPath = join(ROOT, 'assets/media-source/html', `${job.name}.html`);
  mkdirSync(dirname(htmlPath), { recursive: true });
  writeFileSync(htmlPath, html);
  if (job.svg) { const svgPath = join(ROOT, 'assets/media-source/diagrams', `${job.name}.svg`); mkdirSync(dirname(svgPath), { recursive: true }); writeFileSync(svgPath, job.svg()); }
  const dpr = job.dpr || 2;
  await send('Emulation.setDeviceMetricsOverride', { width: job.w, height: job.h, deviceScaleFactor: dpr, mobile: false });
  await send('Page.navigate', { url: pathToFileURL(htmlPath).href });
  await sleep(300);
  await evaluate(`new Promise(r=>{const go=()=>document.fonts.ready.then(()=>setTimeout(r,250));document.readyState==='complete'?go():addEventListener('load',go)})`);
  const fonts = await evaluate(`Promise.all(['600 12px "Instrument Sans"','700 12px "Bricolage Grotesque"','500 12px "DM Mono"'].map(f=>document.fonts.load(f).then(l=>l.length>0)))`);
  if (fonts.includes(false)) throw new Error(`${job.name}: web fonts not loaded ${fonts}`);
  const shot = await send('Page.captureScreenshot', { format: 'webp', quality: job.quality || 90, clip: { x: 0, y: 0, width: job.w, height: job.h, scale: 1 }, captureBeyondViewport: false });
  const out = join(ROOT, 'public', job.out);
  mkdirSync(dirname(out), { recursive: true });
  writeFileSync(out, Buffer.from(shot.data, 'base64'));
  const kb = (statSync(out).size / 1024).toFixed(0);
  results.push(`${job.out}  ${job.w * dpr}×${job.h * dpr}  ${kb} kB`);
  console.log(`✓ ${results.at(-1)}`);
}
ws.close(); proc.kill();
