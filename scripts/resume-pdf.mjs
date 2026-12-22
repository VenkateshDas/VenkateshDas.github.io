// Prints dist/#resume to public/Venkatesh-Murugadas-Resume.pdf. Run: npm run resume:pdf
// ponytail: needs a local Chromium browser; set BROWSER=/path/to/chrome if it is not Brave.
import { spawn } from 'node:child_process';
import { mkdtempSync, writeFileSync } from 'node:fs';
import { readFile } from 'node:fs/promises';
import http from 'node:http';
import { tmpdir } from 'node:os';
import path from 'node:path';

const out = 'public/Venkatesh-Murugadas-Resume.pdf';
const browser = process.env.BROWSER ?? '/Applications/Brave Browser.app/Contents/MacOS/Brave Browser';
const types = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css' };
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

const server = http
  .createServer(async (req, res) => {
    const name = path.normalize(new URL(req.url, 'http://x').pathname);
    try {
      const body = await readFile(path.join('dist', name === '/' ? 'index.html' : name));
      res.writeHead(200, { 'content-type': types[path.extname(name === '/' ? '.html' : name)] ?? (name === '/' ? 'text/html' : 'application/octet-stream') });
      res.end(body);
    } catch {
      res.writeHead(404).end();
    }
  })
  .listen(5199, '127.0.0.1');

const child = spawn(
  browser,
  ['--headless=new', '--disable-gpu', '--no-first-run', '--remote-debugging-port=9333', `--user-data-dir=${mkdtempSync(path.join(tmpdir(), 'resume-'))}`, 'about:blank'],
  { stdio: 'ignore' },
);
const finish = (code, message) => {
  console.log(message);
  child.kill();
  server.close();
  process.exit(code);
};
child.on('error', (e) => finish(1, `Could not start the browser: ${e.message}`));
setTimeout(() => finish(1, 'Timed out'), 40000);

let page;
while (!page) {
  await sleep(400);
  page = await fetch('http://127.0.0.1:9333/json').then((r) => r.json()).then((t) => t.find((x) => x.type === 'page')).catch(() => undefined);
}
const socket = new WebSocket(page.webSocketDebuggerUrl);
await new Promise((r) => (socket.onopen = r));
const pending = {};
let id = 0;
socket.onmessage = (e) => {
  const m = JSON.parse(e.data);
  pending[m.id]?.(m.result);
};
const send = (method, params = {}) =>
  new Promise((r) => {
    pending[++id] = r;
    socket.send(JSON.stringify({ id, method, params }));
  });

await send('Page.navigate', { url: 'http://127.0.0.1:5199/#resume' });
await sleep(2500);
const ready = await send('Runtime.evaluate', {
  awaitPromise: true,
  returnByValue: true,
  expression: "document.fonts.ready.then(() => { document.title = 'Venkatesh Murugadas, Resume'; return !!document.querySelector('.resume-sheet') })",
});
if (!ready.result.value) finish(1, 'Resume did not render');
const { data } = await send('Page.printToPDF', { preferCSSPageSize: true, printBackground: true, generateTaggedPDF: true });
const pdf = Buffer.from(data, 'base64');
const pages = (pdf.toString('latin1').match(/\/Type\s*\/Page\b/g) ?? []).length;
if (pages !== 1) finish(1, `Resume is ${pages} pages, expected 1. PDF not saved.`);
writeFileSync(out, pdf);
finish(0, `Saved ${out}, 1 page`);
