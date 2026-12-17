// E2E JakowiTools di Chromium asli terhadap hasil build dist/.
// Origin uji https://jakowitools.test disajikan lewat route interception:
// file statis dari dist/ dan /api/* dijalankan oleh kode Pages Functions
// yang sama (functions/_lib/core.js) dengan upstream API di-mock lokal
// (MAC vendor, crt.sh, target headers/redirect, TCP port, KV webhook).
// Request eksternal lain (CDN library, dns.google, kurs PayPal) asli
// lewat internet. Jalankan: npm run build && npm run test:e2e
import { launchBrowser } from './browser.mjs';
import { handleApi } from '../functions/_lib/core.js';
import { buildSite } from '../generate-seo.mjs';
import { PDFDocument, StandardFonts } from 'pdf-lib';
import { execFileSync } from 'node:child_process';
import { readFileSync, writeFileSync, statSync, existsSync, mkdirSync } from 'node:fs';
import { extname, join, dirname, normalize } from 'node:path';
import { fileURLToPath } from 'node:url';
import { deflateSync } from 'node:zlib';

const HERE = dirname(fileURLToPath(import.meta.url));
const ROOT = join(HERE, '..');
const DIST = join(ROOT, 'dist');
const FIX = join(HERE, 'fixtures');
const DL = join(HERE, 'downloads');
mkdirSync(FIX, { recursive: true });
mkdirSync(DL, { recursive: true });
buildSite({ siteUrl: 'https://jakowitools.test', outDir: DIST, log: () => {} });

/* ---------- fixtures nyata ---------- */
async function makePdf(path, pages, label) {
  const doc = await PDFDocument.create();
  const font = await doc.embedFont(StandardFonts.Helvetica);
  for (let i = 0; i < pages; i++) {
    const page = doc.addPage([300, 200]);
    page.drawText(`${label} halaman ${i + 1}`, { x: 30, y: 150, size: 14, font });
  }
  writeFileSync(path, await doc.save());
}
await makePdf(join(FIX, 'contoh-a.pdf'), 2, 'Contoh A');
await makePdf(join(FIX, 'contoh-b.pdf'), 1, 'Contoh B');
// PNG 64x48 merah polos (encoder minimal)
{
  const w = 64, h = 48, raw = Buffer.alloc(h * (1 + w * 3));
  for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
    const i = y * (1 + w * 3) + 1 + x * 3;
    raw[i] = 220; raw[i + 1] = 60; raw[i + 2] = 60;
  }
  const crcTable = [...Array(256)].map((_, n) => {
    let c = n; for (let k = 0; k < 8; k++) c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1; return c >>> 0;
  });
  const crc = buf => { let c = 0xffffffff; for (const b of buf) c = crcTable[(c ^ b) & 255] ^ (c >>> 8); return (c ^ 0xffffffff) >>> 0; };
  const chunk = (type, data) => {
    const len = Buffer.alloc(4); len.writeUInt32BE(data.length);
    const body = Buffer.concat([Buffer.from(type), data]);
    const sum = Buffer.alloc(4); sum.writeUInt32BE(crc(body));
    return Buffer.concat([len, body, sum]);
  };
  const ihdr = Buffer.alloc(13);
  ihdr.writeUInt32BE(w, 0); ihdr.writeUInt32BE(h, 4); ihdr[8] = 8; ihdr[9] = 2;
  writeFileSync(join(FIX, 'contoh.png'), Buffer.concat([
    Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]),
    chunk('IHDR', ihdr), chunk('IDAT', deflateSync(raw)), chunk('IEND', Buffer.alloc(0)),
  ]));
}
// WAV nada 440 Hz, 1 detik, 44,1 kHz mono 16-bit
{
  const rate = 44100, n = rate, data = Buffer.alloc(44 + n * 2);
  data.write('RIFF', 0); data.writeUInt32LE(36 + n * 2, 4); data.write('WAVEfmt ', 8);
  data.writeUInt32LE(16, 16); data.writeUInt16LE(1, 20); data.writeUInt16LE(1, 22);
  data.writeUInt32LE(rate, 24); data.writeUInt32LE(rate * 2, 28);
  data.writeUInt16LE(2, 32); data.writeUInt16LE(16, 34);
  data.write('data', 36); data.writeUInt32LE(n * 2, 40);
  for (let i = 0; i < n; i++) {
    data.writeInt16LE(Math.round(Math.sin(2 * Math.PI * 440 * i / rate) * 12000), 44 + i * 2);
  }
  writeFileSync(join(FIX, 'nada.wav'), data);
}

/* ---------- API lokal: kode Functions asli, upstream mock ---------- */
const kvStore = new Map();
const env = { WEBHOOK_KV: {
  async get(k) { return kvStore.has(k) ? kvStore.get(k) : null; },
  async put(k, v) { kvStore.set(k, v); },
} };
async function mockUpstream(url) {
  const u = new URL(url);
  if (u.hostname === 'dns.google') {
    return Response.json({ Answer: u.searchParams.get('type') === 'A'
      ? [{ type: 1, data: '93.184.216.34' }] : [] });
  }
  if (u.hostname === 'api.macvendors.com') return new Response('Cisco Systems, Inc');
  if (u.hostname === 'crt.sh') return Response.json([{
    issuer_name: "C=US, O=Let's Encrypt, CN=R3",
    not_before: '2026-11-01T00:00:00', not_after: '2027-01-30T00:00:00',
    name_value: 'example.com\nwww.example.com',
  }]);
  if (u.hostname === 'example.com' && u.protocol === 'http:') {
    return new Response(null, { status: 301, headers: { location: 'https://example.com/' } });
  }
  if (u.hostname === 'example.com') {
    return new Response('ok', { status: 200, headers: { 'x-test': 'halo', 'content-type': 'text/html' } });
  }
  throw new Error('upstream mock tidak dikenal: ' + url);
}
const apiDeps = {
  fetch: mockUpstream,
  connect: ({ port }) => ({
    opened: port === 443 ? Promise.resolve({}) : Promise.reject(new Error('refused')),
    close: async () => {},
  }),
};

/* ---------- sajikan dist + /api di origin uji ---------- */
const MIME = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript',
  '.css': 'text/css', '.json': 'application/json', '.txt': 'text/plain',
  '.png': 'image/png', '.xml': 'application/xml' };
const BASE = 'https://jakowitools.test';
async function serve(route) {
  const request = route.request();
  const url = new URL(request.url());
  if (url.pathname.startsWith('/api/')) {
    const init = { method: request.method(), headers: request.headers() };
    if (!['GET', 'HEAD'].includes(init.method)) init.body = request.postData() || '';
    const resp = await handleApi(new Request(url.toString(), init), env, apiDeps);
    await route.fulfill({
      status: resp.status,
      headers: Object.fromEntries(resp.headers.entries()),
      body: await resp.text(),
    });
    return;
  }
  let p = decodeURIComponent(url.pathname);
  if (p.endsWith('/')) p += 'index.html';
  const file = normalize(join(DIST, p));
  if (!file.startsWith(normalize(DIST)) || !existsSync(file) || !statSync(file).isFile()) {
    await route.fulfill({ status: 404, contentType: MIME['.html'],
      body: readFileSync(join(DIST, '404.html')) });
    return;
  }
  await route.fulfill({ status: 200, contentType: MIME[extname(file)] || 'application/octet-stream',
    body: readFileSync(file) });
}

/* ---------- kerangka hasil ---------- */
const results = [];
const notes = {};
let collector = { consoleErrors: [], pageErrors: [], requestFailed: [] };
function attach(page) {
  page.on('console', m => { if (m.type() === 'error') collector.consoleErrors.push(m.text()); });
  page.on('pageerror', e => collector.pageErrors.push(String(e && e.message || e)));
  page.on('requestfailed', r => collector.requestFailed.push(
    r.url() + ' :: ' + (r.failure() && r.failure().errorText || '')));
}
async function test(id, name, fn) {
  collector = { consoleErrors: [], pageErrors: [], requestFailed: [] };
  const t0 = Date.now();
  try {
    const detail = await fn();
    results.push({ id, name, status: 'LULUS', ms: Date.now() - t0, detail,
      consoleErrors: collector.consoleErrors, pageErrors: collector.pageErrors,
      requestFailed: collector.requestFailed });
    console.log(`[LULUS] ${id} ${name}`);
  } catch (e) {
    results.push({ id, name, status: 'GAGAL', ms: Date.now() - t0,
      detail: String(e && e.message || e),
      consoleErrors: collector.consoleErrors, pageErrors: collector.pageErrors,
      requestFailed: collector.requestFailed });
    console.log(`[GAGAL] ${id} ${name}: ${e && e.message || e}`);
  }
}
const assert = (cond, msg) => { if (!cond) throw new Error(msg); };
const sleep = ms => new Promise(r => setTimeout(r, ms));

const EGRESS_CA = '/run/hatch/egress-tls/hatch-egress-ca.pem';
if (existsSync(EGRESS_CA) && !process.env.BROWSER_HOME) {
  try {
    const home = join(HERE, '.browser-home');
    const db = join(home, '.pki', 'nssdb');
    mkdirSync(db, { recursive: true });
    if (!existsSync(join(db, 'cert9.db'))) {
      execFileSync('certutil', ['-d', 'sql:' + db, '-N', '--empty-password']);
      execFileSync('certutil', ['-d', 'sql:' + db, '-A', '-t', 'C,,',
        '-n', 'hatch-egress-ca', '-i', EGRESS_CA]);
    }
    process.env.BROWSER_HOME = home;
    notes.egressCa = 'CA egress sandbox dipasang ke NSS DB profil sementara';
  } catch (e) { notes.egressCa = 'gagal pasang CA egress: ' + e.message; }
}
const { browser, relay, proxied } = await launchBrowser();
notes.browserVersion = browser.version();
notes.proxied = proxied;
const ctx = await browser.newContext({ viewport: { width: 1280, height: 900 },
  acceptDownloads: true, locale: 'id-ID', timezoneId: 'Asia/Jakarta' });
await ctx.route(BASE + '/**', serve);
// Gemini BYOK di-mock: tidak ada API key sungguhan di pengujian ini.
await ctx.route('https://generativelanguage.googleapis.com/**', async route => {
  notes.geminiRequest = {
    hasKeyHeader: !!route.request().headers()['x-goog-api-key'],
    bodyHasImage: (route.request().postData() || '').includes('inlineData'),
  };
  await route.fulfill({ status: 200, contentType: 'application/json', body: JSON.stringify({
    candidates: [{ content: { parts: [{ text: '```html\n<!DOCTYPE html><html><body><h1>Halo</h1></body></html>\n```' }] } }],
  }) });
});
const page = await ctx.newPage();
attach(page);
page.setDefaultTimeout(30000);
const gotoTool = async slug => {
  await page.goto(BASE + '/' + slug + '/', { waitUntil: 'load' });
  await page.waitForSelector('#app h1');
  await sleep(250);
};
async function waitOut(text, timeout = 30000) {
  await page.waitForFunction(t => {
    const el = document.getElementById('out');
    return el && el.textContent.includes(t);
  }, text, { timeout });
  return (await page.textContent('#out')).trim();
}
async function clickDownload(selector, saveAs, timeout = 60000) {
  const [dl] = await Promise.all([page.waitForEvent('download', { timeout }), page.click(selector)]);
  const path = join(DL, saveAs);
  await dl.saveAs(path);
  const buf = readFileSync(path);
  return { path, suggested: dl.suggestedFilename(), size: buf.length,
    headHex: buf.subarray(0, 8).toString('hex'), headAscii: buf.subarray(0, 4).toString('latin1') };
}
let liveSlugs = [];
let mergedPath = null;

await test('1', 'Beranda + pencarian menyaring sidebar dan kartu', async () => {
  await page.goto(BASE + '/', { waitUntil: 'load' });
  await page.waitForSelector('#app h1');
  const stats = await page.$$eval('.stat b', els => els.map(e => e.textContent.trim()));
  const navAll = await page.$$eval('#nav a', els => els.map(a => ({
    slug: a.dataset.slug, href: a.getAttribute('href'), live: !!a.querySelector('.badge.live') })));
  liveSlugs = navAll.filter(x => x.live).map(x => x.slug);
  notes.registry = { total: navAll.length, live: liveSlugs.length,
    segera: navAll.filter(x => !x.live).map(x => x.slug) };
  assert(stats[0] === '117' && stats[1] === '115', 'statistik: ' + stats.join('/'));
  assert(navAll.length === 117 && liveSlugs.length === 115, `nav ${navAll.length}/${liveSlugs.length}`);
  assert(navAll.every(x => x.href === '/' + x.slug + '/'), 'link nav harus URL bersih');
  await page.fill('#search', 'paypal');
  await sleep(300);
  const navHits = await page.$$eval('#nav a', els => els.map(a => a.dataset.slug));
  const cardHits = await page.$$eval('#app .card h3', els => els.map(e => e.textContent.trim()));
  assert(navHits.length === 1 && navHits[0] === 'paypal-converter', 'nav: ' + navHits);
  assert(cardHits.length === 1 && cardHits[0] === 'PayPal Converter', 'kartu: ' + cardHits);
  await page.fill('#search', '');
  await sleep(300);
  const cardsBack = await page.$$eval('#app .card', els => els.length);
  assert(cardsBack === 117, 'kartu setelah kosong: ' + cardsBack);
  return `statistik ${stats.join('/')}; nav 117 (115 Live, Segera: ${notes.registry.segera.join(', ')}); `
    + `cari "paypal" -> nav [${navHits}], kartu [${cardHits}]; kosongkan -> ${cardsBack} kartu lagi.`;
});

await test('2', 'Rute hash lama dialihkan + PayPal tertanam + status kurs manual', async () => {
  await page.goto(BASE + '/#/paypal-converter', { waitUntil: 'load' });
  await page.waitForSelector('#amt');
  assert(page.url() === BASE + '/paypal-converter/', 'URL: ' + page.url());
  try {
    await page.waitForFunction(() => {
      const s = document.getElementById('status');
      return s && s.textContent.trim() !== 'Mengambil kurs terbaru…';
    }, null, { timeout: 25000 });
  } catch { /* kurs live boleh gagal; manual tetap diuji */ }
  await page.fill('#amt', '100');
  await page.fill('#rate', '16000');
  await sleep(400);
  const big = (await page.textContent('#big')).trim();
  const status = (await page.textContent('#status')).trim();
  assert(big === 'Rp1.523.360', 'hasil: ' + big);
  assert(status.includes('kurs manual'), 'status: ' + status);
  return `#/paypal-converter -> ${page.url()} dengan tool langsung terbuka; `
    + `100 USD @16000 -> ${big}; status "${status}".`;
});

await test('3', 'Merge PDF 2+1 jadi 3 halaman', async () => {
  await gotoTool('merge-pdf');
  await page.setInputFiles('#file', [join(FIX, 'contoh-a.pdf'), join(FIX, 'contoh-b.pdf')]);
  await page.waitForFunction(() => !document.getElementById('go').disabled);
  const dl = await clickDownload('#go', 'gabungan.pdf');
  mergedPath = dl.path;
  const doc = await PDFDocument.load(readFileSync(dl.path));
  assert(dl.headAscii === '%PDF' && doc.getPageCount() === 3, `halaman ${doc.getPageCount()}`);
  return `download ${dl.suggested} ${dl.size} byte, ${doc.getPageCount()} halaman.`;
});

await test('4', 'Split PDF + pesan sukses benar', async () => {
  await gotoTool('split-pdf');
  await page.setInputFiles('#file', mergedPath);
  await page.waitForFunction(() => !document.getElementById('go').disabled);
  await page.fill('#range', '1-2');
  const dl = await clickDownload('#go', 'gabungan-pilihan.pdf');
  const out = (await page.textContent('#out')).trim();
  const doc = await PDFDocument.load(readFileSync(dl.path));
  assert(doc.getPageCount() === 2, `halaman ${doc.getPageCount()}`);
  assert(out.includes('dari 3 halaman'), 'pesan: ' + out);
  assert(!out.includes('function'), 'pesan masih berisi kode fungsi: ' + out);
  return `download ${dl.suggested} ${doc.getPageCount()} halaman; pesan "${out}".`;
});

await test('5', 'Image Converter PNG ke JPEG', async () => {
  await gotoTool('image-converter');
  await page.setInputFiles('#file', join(FIX, 'contoh.png'));
  await page.waitForFunction(() => !document.getElementById('go').disabled);
  await page.selectOption('#fmt', 'image/jpeg');
  const dl = await clickDownload('#go', 'contoh.jpg');
  assert(dl.headHex.startsWith('ffd8ff'), 'magic: ' + dl.headHex);
  return `download ${dl.suggested} ${dl.size} byte, JPEG valid.`;
});

await test('6', 'QR Generator', async () => {
  await gotoTool('qr-generator');
  await page.waitForFunction(() => !document.getElementById('go').disabled, null, { timeout: 30000 });
  await page.fill('#txt', 'https://example.com/jakowitools');
  await sleep(600);
  const dl = await clickDownload('#go', 'qr-code.png');
  assert(dl.headHex.startsWith('89504e47'), 'magic: ' + dl.headHex);
  return `download ${dl.suggested} ${dl.size} byte, PNG valid (qrcodejs CDN).`;
});

await test('7', 'DNS Lookup live via dns.google', async () => {
  await gotoTool('dns-lookup');
  await page.fill('#q', 'example.com');
  await page.selectOption('#type', 'A');
  await page.click('#go');
  const out = await waitOut('TTL');
  assert(/\b\d{1,3}(\.\d{1,3}){3}\b/.test(out), 'hasil: ' + out);
  return 'hasil: ' + JSON.stringify(out.slice(0, 200));
});

await test('8', 'MAC Lookup lewat /api lokal (upstream mock)', async () => {
  await gotoTool('mac-lookup');
  await page.fill('#q', '00:00:0C');
  await page.click('#go');
  const out = await waitOut('Cisco');
  return 'vendor tampil: ' + JSON.stringify(out.slice(0, 160))
    + ' (browser -> /api/mac -> upstream mock; jalur CORS lama sudah tidak dipakai).';
});

await test('9', 'Audio Converter WAV ke MP3', async () => {
  await gotoTool('audio-converter');
  await page.setInputFiles('#file', join(FIX, 'nada.wav'));
  await page.waitForFunction(() => !document.getElementById('go').disabled);
  const dl = await clickDownload('#go', 'nada.mp3', 90000);
  const isMp3 = dl.headAscii.startsWith('ID3')
    || (parseInt(dl.headHex.slice(0, 2), 16) === 0xff && (parseInt(dl.headHex.slice(2, 4), 16) & 0xe0) === 0xe0);
  assert(isMp3 && dl.size > 0, 'header: ' + dl.headHex);
  return `download ${dl.suggested} ${dl.size} byte, MP3 valid (Web Audio + lamejs CDN).`;
});

await test('10', 'Halaman statis tertanam: tool langsung bisa dipakai + konten SEO', async () => {
  await page.goto(BASE + '/http-headers/', { waitUntil: 'load' });
  await page.waitForSelector('#q');
  const title = await page.title();
  const seo = await page.textContent('.seo');
  assert(seo.includes('Tentang HTTP Headers') && seo.includes('Pertanyaan umum'), 'konten SEO kurang');
  await page.fill('#q', 'http://example.com/');
  await page.click('#go');
  const out = await waitOut('x-test');
  assert(out.includes('200'), 'hasil: ' + out.slice(0, 200));
  return `title "${title}"; tool langsung terbuka tanpa klik perantara; `
    + `header dari API lokal tampil (${JSON.stringify(out.slice(0, 140))}); konten SEO ada di bawah tool.`;
});

await test('11', 'Tool baru: redirect, SSL, port (API lokal)', async () => {
  await gotoTool('redirect-checker');
  await page.fill('#q', 'http://example.com/');
  await page.click('#go');
  let out = await waitOut('redirect');
  assert(out.includes('301') && out.includes('200'), 'redirect: ' + out.slice(0, 200));
  await gotoTool('ssl-checker');
  await page.fill('#q', 'example.com');
  await page.click('#go');
  out = await waitOut("Let's Encrypt");
  assert(out.includes('crt.sh'), 'ssl: ' + out.slice(0, 200));
  await gotoTool('port-checker');
  await page.fill('#q', 'example.com');
  await page.fill('#ports', '80,443');
  await page.click('#go');
  out = await waitOut('Port 443');
  assert(out.includes('Terbuka'), 'port: ' + out.slice(0, 200));
  return 'redirect 301->200 tampil; SSL menampilkan issuer crt.sh; port 443 terbuka, 80 tertutup (TCP mock).';
});

await test('12', 'Webhook Catcher: buat URL, kirim, lihat request', async () => {
  await gotoTool('webhook-catcher');
  await page.click('#create');
  await page.waitForFunction(() => document.getElementById('hookUrl').value.includes('/api/webhook/'));
  const hookUrl = await page.inputValue('#hookUrl');
  const sent = await page.evaluate(async u => {
    const r = await fetch(u, { method: 'POST', headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ halo: 'webhook' }) });
    return r.json();
  }, hookUrl);
  assert(sent.ok && sent.stored === 1, 'kirim webhook: ' + JSON.stringify(sent));
  await page.click('#refresh');
  const out = await waitOut('halo');
  assert(out.includes('POST'), 'daftar: ' + out.slice(0, 200));
  return `URL ${hookUrl}; POST tersimpan; daftar menampilkan method + body. KV lokal in-memory.`;
});

await test('13', 'Screenshot to Code BYOK (Gemini mock, key lokal)', async () => {
  await gotoTool('screenshot-to-code');
  await page.fill('#apiKey', 'kunci-tes-bukan-asli');
  await page.setInputFiles('#file', join(FIX, 'contoh.png'));
  await page.click('#go');
  const out = await waitOut('<!DOCTYPE html>');
  const stored = await page.evaluate(() => localStorage.getItem('jakowi-gemini-key'));
  assert(stored === 'kunci-tes-bukan-asli', 'key tidak tersimpan lokal');
  assert(notes.geminiRequest && notes.geminiRequest.hasKeyHeader
    && notes.geminiRequest.bodyHasImage, 'request Gemini mock tidak sesuai');
  await page.click('#forget');
  const after = await page.evaluate(() => localStorage.getItem('jakowi-gemini-key'));
  assert(after === null, 'key tidak terhapus');
  return `kode hasil mock tampil (${out.slice(0, 60)}…); key terkirim sebagai header ke Gemini mock `
    + 'dan tersimpan hanya di localStorage, lalu terhapus oleh tombol Lupakan.';
});

await test('14', 'UUID + halaman Segera jujur (mail/tunnel)', async () => {
  await gotoTool('uuid-generator');
  const out = (await page.textContent('#out')).trim();
  assert(/^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}/.test(out),
    'UUID: ' + out.slice(0, 80));
  await gotoTool('mail-catcher');
  let text = await page.textContent('#app');
  assert(text.includes('domain sendiri'), 'mail: ' + text.slice(0, 200));
  await gotoTool('tunnel');
  text = await page.textContent('#app');
  assert(text.includes('program kecil'), 'tunnel: ' + text.slice(0, 200));
  return 'UUID v4 tampil; Mail Catcher menjelaskan butuh domain, Tunnel menjelaskan butuh agent lokal.';
});

const smoke = { total: 0, ok: [], pageError: [], consoleError: [], networkOnly: [], noH1: [] };
await test('15', 'Smoke semua rute live URL bersih', async () => {
  assert(liveSlugs.length === 115, 'slug live: ' + liveSlugs.length);
  smoke.total = liveSlugs.length;
  for (const slug of liveSlugs) {
    const p = await ctx.newPage();
    const errs = { console: [], page: [], req: [] };
    p.on('console', m => { if (m.type() === 'error') errs.console.push(m.text()); });
    p.on('pageerror', e => errs.page.push(String(e && e.message || e)));
    p.on('requestfailed', r => errs.req.push(r.url() + ' :: ' + (r.failure() && r.failure().errorText || '')));
    try {
      await p.goto(BASE + '/' + slug + '/', { waitUntil: 'load', timeout: 20000 });
      await p.waitForTimeout(500);
      await p.waitForLoadState('networkidle', { timeout: 2000 }).catch(() => {});
      const h1 = await p.evaluate(() => {
        const el = document.querySelector('#app h1');
        return el ? el.textContent.trim() : '';
      });
      const netConsole = errs.console.filter(t => /CORS|Failed to load resource|net::ERR/i.test(t));
      const otherConsole = errs.console.filter(t => !netConsole.includes(t));
      if (!h1) smoke.noH1.push({ slug, errs });
      else if (errs.page.length) smoke.pageError.push({ slug, h1, errs });
      else if (otherConsole.length) smoke.consoleError.push({ slug, h1, errs });
      else if (netConsole.length || errs.req.length) smoke.networkOnly.push({ slug, h1, errs });
      else smoke.ok.push(slug);
    } catch (e) {
      smoke.pageError.push({ slug, h1: '', errs, gotoError: String(e && e.message || e) });
    } finally { await p.close().catch(() => {}); }
  }
  notes.smoke = smoke;
  const bad = smoke.pageError.length + smoke.consoleError.length + smoke.noH1.length;
  const detail = `${smoke.ok.length}/${smoke.total} rute bersih; networkOnly `
    + `[${smoke.networkOnly.map(x => x.slug).join(', ') || '-'}]; pageerror `
    + `[${smoke.pageError.map(x => x.slug).join(', ') || '-'}]; console `
    + `[${smoke.consoleError.map(x => x.slug).join(', ') || '-'}]; tanpa h1 `
    + `[${smoke.noH1.map(x => x.slug).join(', ') || '-'}].`;
  if (bad > 0) throw new Error(detail);
  return detail;
});

await browser.close();
if (relay) await relay.close();
const summary = { waktu: new Date().toISOString(), base: BASE,
  browserVersion: notes.browserVersion, proxied: notes.proxied,
  egressCa: notes.egressCa || null, registry: notes.registry,
  smoke: notes.smoke || null, results };
writeFileSync(join(HERE, 'e2e-results.json'), JSON.stringify(summary, null, 2));
const pass = results.filter(r => r.status === 'LULUS').length;
console.log(`\n=== RINGKASAN E2E: ${pass}/${results.length} LULUS ===`);
for (const r of results) console.log(`${r.status.padEnd(5)} ${r.id}. ${r.name}`);
process.exit(pass === results.length ? 0 : 1);
