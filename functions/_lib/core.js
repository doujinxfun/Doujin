// Backend mini JakowiTools — Cloudflare Pages Functions, same-domain /api/*.
// Dipilih Pages Functions (bukan Worker terpisah) supaya satu project
// Cloudflare Pages melayani situs + API di domain yang sama: tidak ada CORS,
// tidak ada subdomain API terpisah, deploy cukup dari satu repo GitHub.
//
// Semua endpoint: validasi input, timeout, batas ukuran, anti-SSRF
// (alamat privat/localhost/metadata ditolak + hasil DNS dicek), rate-limit
// best-effort per isolate, dan pesan error Bahasa Indonesia yang jujur.
// Ini BUKAN open proxy: target dan port dibatasi, body respons target
// tidak diteruskan (kecuali proxy JSON RDAP/IP/MAC yang memang tujuannya).

const ALLOWED_PORTS = [21, 22, 53, 80, 110, 143, 443, 465, 587, 993, 995, 3306, 3389, 5432, 8080, 8443];
const WEB_PORTS = [80, 443, 8080, 8443];
const UA = 'JakowiTools/1.0 (+https://jakowitools.pages.dev)';

function json(data, status = 200) {
  return new Response(JSON.stringify(data), {
    status,
    headers: { 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'no-store' },
  });
}
const err = (message, status = 400) => json({ error: message }, status);

/* ---------- rate limit best-effort (per isolate) ---------- */
const buckets = new Map();
function rateLimited(request, bucket, limit, windowMs, now) {
  const ip = request.headers.get('cf-connecting-ip') || 'local';
  const key = bucket + ':' + ip;
  const t = now();
  const hits = (buckets.get(key) || []).filter(x => t - x < windowMs);
  if (hits.length >= limit) { buckets.set(key, hits); return true; }
  hits.push(t);
  buckets.set(key, hits);
  if (buckets.size > 5000) buckets.clear();
  return false;
}

/* ---------- validasi alamat publik (anti-SSRF) ---------- */
export function isPrivateIPv4(ip) {
  const p = ip.split('.').map(Number);
  if (p.length !== 4 || p.some(x => !Number.isInteger(x) || x < 0 || x > 255)) return true;
  const [a, b] = p;
  return a === 0 || a === 10 || a === 127 || a >= 224
    || (a === 169 && b === 254) || (a === 172 && b >= 16 && b <= 31)
    || (a === 192 && b === 168) || (a === 192 && b === 0)
    || (a === 198 && (b === 18 || b === 51)) || (a === 203 && b === 0)
    || (a === 100 && b >= 64 && b <= 127);
}
export function isPrivateIP(ip) {
  const s = String(ip).toLowerCase().replace(/^\[|\]$/g, '');
  if (/^\d+\.\d+\.\d+\.\d+$/.test(s)) return isPrivateIPv4(s);
  if (s.includes(':')) {
    if (s === '::1' || s === '::') return true;
    if (/^fe[89ab]/.test(s) || /^f[cd]/.test(s) || s.startsWith('ff')) return true;
    if (s.startsWith('2001:db8')) return true;
    const v4 = s.match(/(\d+\.\d+\.\d+\.\d+)$/);
    if (v4) return isPrivateIPv4(v4[1]);
    return false;
  }
  return true;
}
const DOMAIN_RE = /^(?=.{1,253}$)([a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?\.)+[a-z]{2,}$/;
export function assertPublicHost(host) {
  const h = String(host || '').trim().toLowerCase().replace(/\.$/, '');
  if (!h) throw new Error('Host kosong.');
  if (h === 'localhost' || h.endsWith('.localhost') || h.endsWith('.local') || h.endsWith('.internal')) {
    throw new Error('Alamat lokal/internal tidak boleh dicek.');
  }
  if (/^\d+\.\d+\.\d+\.\d+$/.test(h) || h.includes(':')) {
    if (isPrivateIP(h)) throw new Error('Alamat IP privat/reserved tidak boleh dicek.');
    return h;
  }
  if (!DOMAIN_RE.test(h)) throw new Error('Format host/domain tidak valid, contoh: example.com');
  return h;
}
export function parseTargetUrl(raw) {
  let s = String(raw || '').trim();
  if (!s) throw new Error('Isi alamat website dulu.');
  if (s.length > 2048) throw new Error('Alamat terlalu panjang.');
  if (!/^https?:\/\//i.test(s)) s = 'https://' + s;
  let u;
  try { u = new URL(s); } catch { throw new Error('Alamat tidak valid, contoh: example.com'); }
  if (u.protocol !== 'http:' && u.protocol !== 'https:') throw new Error('Hanya http/https yang boleh dicek.');
  if (u.username || u.password) throw new Error('Alamat dengan username/password tidak boleh dicek.');
  assertPublicHost(u.hostname);
  if (u.port && !WEB_PORTS.includes(Number(u.port))) {
    throw new Error('Port pada URL hanya boleh 80, 443, 8080, atau 8443.');
  }
  return u;
}

async function fetchWithTimeout(fetchFn, url, opts = {}, ms = 10000) {
  const ctrl = new AbortController();
  const timer = setTimeout(() => ctrl.abort(), ms);
  try {
    return await fetchFn(url, { ...opts, signal: ctrl.signal });
  } catch (e) {
    if (e && e.name === 'AbortError') throw new Error('Permintaan ke target timeout. Coba lagi sebentar lagi.');
    throw e;
  } finally { clearTimeout(timer); }
}

// Cek hasil DNS target supaya domain publik yang menunjuk ke IP privat
// (DNS rebinding / SSRF) ikut tertolak. Gagal DNS = gagal tertutup.
async function assertResolvesPublic(fetchFn, host) {
  if (/^\d+\.\d+\.\d+\.\d+$/.test(host) || host.includes(':')) return;
  const ips = [];
  for (const type of ['A', 'AAAA']) {
    try {
      const r = await fetchWithTimeout(fetchFn,
        'https://dns.google/resolve?name=' + encodeURIComponent(host) + '&type=' + type,
        { headers: { Accept: 'application/dns-json' } }, 6000);
      const d = await r.json().catch(() => null);
      for (const a of (d && d.Answer) || []) if (a.type === 1 || a.type === 28) ips.push(a.data);
    } catch { /* ditangani di bawah bila tidak ada IP sama sekali */ }
  }
  if (!ips.length) throw new Error('Domain tidak ter-resolve ke alamat publik (DNS kosong/gagal).');
  if (ips.some(isPrivateIP)) throw new Error('Domain menunjuk ke alamat IP privat/reserved, ditolak demi keamanan.');
}

async function fetchTarget(fetchFn, url, maxRedirects) {
  const chain = [];
  let current = url;
  for (let i = 0; i <= maxRedirects; i++) {
    assertPublicHost(current.hostname);
    await assertResolvesPublic(fetchFn, current.hostname);
    const r = await fetchWithTimeout(fetchFn, current.toString(), {
      method: 'GET', redirect: 'manual',
      headers: { 'User-Agent': UA, Accept: '*/*' },
    }, 10000);
    const location = r.headers.get('location');
    chain.push({ url: current.toString(), status: r.status, location: location || null, headers: r.headers });
    try { if (r.body) await r.body.cancel(); } catch { /* abaikan */ }
    if (r.status >= 300 && r.status < 400 && location) {
      if (i === maxRedirects) break;
      current = parseTargetUrl(new URL(location, current).toString());
      continue;
    }
    break;
  }
  return chain;
}
const headersToObject = h => {
  const out = {};
  h.forEach((v, k) => { out[k] = String(v).slice(0, 1000); });
  return out;
};

/* ---------- endpoint ---------- */
async function macEndpoint(url, fetchFn) {
  const oui = (url.searchParams.get('oui') || '').toUpperCase();
  if (!/^[0-9A-F]{2}:[0-9A-F]{2}:[0-9A-F]{2}$/.test(oui)) {
    return err('Prefix MAC tidak valid, contoh: 00:1B:44.');
  }
  const r = await fetchWithTimeout(fetchFn, 'https://api.macvendors.com/' + encodeURIComponent(oui),
    { headers: { 'User-Agent': UA } }, 10000);
  const text = (await r.text()).trim().slice(0, 200);
  if (r.status === 404) return err('Prefix tidak ditemukan di database vendor.', 404);
  if (r.status === 429) return err('API vendor sedang membatasi permintaan, tunggu sebentar.', 429);
  if (!r.ok || !text) return err('API vendor menjawab status ' + r.status + '.', 502);
  return json({ oui, vendor: text });
}

async function headersEndpoint(url, fetchFn) {
  const target = parseTargetUrl(url.searchParams.get('url'));
  const chain = await fetchTarget(fetchFn, target, 5);
  const last = chain[chain.length - 1];
  return json({
    url: last.url, status: last.status, redirects: chain.length - 1,
    headers: headersToObject(last.headers),
  });
}

async function redirectEndpoint(url, fetchFn) {
  const target = parseTargetUrl(url.searchParams.get('url'));
  const chain = await fetchTarget(fetchFn, target, 10);
  return json({ chain: chain.map(({ url: u, status, location }) => ({ url: u, status, location })) });
}

async function sslEndpoint(url, fetchFn, now) {
  const domain = assertPublicHost((url.searchParams.get('domain') || '').replace(/^www\./, ''));
  if (/^\d+\.\d+\.\d+\.\d+$/.test(domain) || domain.includes(':')) {
    return err('SSL checker butuh nama domain, bukan alamat IP.');
  }
  let httpsOk = false, httpsStatus = null;
  try {
    const chain = await fetchTarget(fetchFn, new URL('https://' + domain + '/'), 3);
    httpsStatus = chain[chain.length - 1].status;
    httpsOk = httpsStatus > 0;
  } catch { /* httpsOk tetap false, dilaporkan jujur */ }

  let cert = null, certError = null;
  try {
    const r = await fetchWithTimeout(fetchFn,
      'https://crt.sh/?q=' + encodeURIComponent(domain) + '&output=json',
      { headers: { 'User-Agent': UA, Accept: 'application/json' } }, 15000);
    if (!r.ok) throw new Error('crt.sh menjawab ' + r.status);
    const rows = await r.json();
    if (Array.isArray(rows) && rows.length) {
      cert = rows.slice().sort((a, b) =>
        String(b.not_before).localeCompare(String(a.not_before)))[0];
    }
  } catch (e) { certError = e.message; }

  if (!cert && !httpsOk) {
    return err('Tidak ada data sertifikat untuk domain itu di log CT, dan HTTPS-nya tidak menjawab.'
      + (certError ? ' (' + certError + ')' : ''), 404);
  }
  const notAfter = cert ? cert.not_after : null;
  const daysLeft = notAfter
    ? Math.floor((new Date(notAfter).getTime() - now()) / 86400000) : null;
  return json({
    domain, httpsOk, httpsStatus,
    issuer: cert ? cert.issuer_name : null,
    notBefore: cert ? cert.not_before : null,
    notAfter, daysLeft,
    names: cert && cert.name_value ? [...new Set(cert.name_value.split('\n'))].slice(0, 20) : [],
    source: 'Log Certificate Transparency via crt.sh + cek HTTPS langsung (bukan pemindaian TLS penuh).'
      + (certError ? ' Data CT gagal diambil: ' + certError : ''),
  });
}

async function portEndpoint(url, fetchFn, deps) {
  const host = assertPublicHost(url.searchParams.get('host'));
  const rawPorts = (url.searchParams.get('ports') || '').split(',')
    .map(x => Number(x.trim())).filter(Boolean);
  const ports = [...new Set(rawPorts)];
  if (!ports.length) return err('Isi minimal satu port.');
  if (ports.length > 8) return err('Maksimal 8 port sekali cek.');
  const bad = ports.filter(p => !ALLOWED_PORTS.includes(p));
  if (bad.length) {
    return err('Port tidak diizinkan: ' + bad.join(', ')
      + '. Port yang boleh: ' + ALLOWED_PORTS.join(', ') + ' (port 25 diblokir platform).');
  }
  await assertResolvesPublic(fetchFn, host);
  let connect = deps.connect;
  if (!connect) {
    try {
      ({ connect } = await import('cloudflare:sockets'));
    } catch {
      return err('Port checker hanya jalan di Cloudflare (butuh TCP socket platform). '
        + 'Di lingkungan lokal endpoint ini memang tidak tersedia.', 501);
    }
  }
  const results = [];
  for (const port of ports) {
    const t0 = Date.now();
    let socket = null;
    try {
      socket = connect({ hostname: host, port });
      await Promise.race([
        socket.opened,
        new Promise((_, rej) => setTimeout(() => rej(new Error('timeout')), 4000)),
      ]);
      results.push({ port, open: true, ms: Date.now() - t0 });
    } catch {
      results.push({ port, open: false, ms: null });
    } finally {
      try { if (socket) await socket.close(); } catch { /* abaikan */ }
    }
  }
  return json({ host, results });
}

async function rdapEndpoint(url, fetchFn) {
  const kind = url.searchParams.get('kind');
  const name = (url.searchParams.get('name') || '').trim().toLowerCase();
  if (kind !== 'domain' && kind !== 'ip') return err('Parameter kind harus domain atau ip.');
  if (kind === 'domain') assertPublicHost(name);
  else if (!/^[0-9a-f:.]+$/i.test(name)) return err('Alamat IP tidak valid.');
  const r = await fetchWithTimeout(fetchFn,
    'https://rdap.org/' + kind + '/' + encodeURIComponent(name),
    { headers: { Accept: 'application/rdap+json', 'User-Agent': UA } }, 15000);
  const data = await r.json().catch(() => null);
  if (!data) return err('Registry RDAP tidak mengembalikan data (status ' + r.status + ').', 502);
  return json(data, r.status === 404 ? 404 : 200);
}

async function ipEndpoint(request, url, fetchFn) {
  let ip = (url.searchParams.get('ip') || '').trim();
  if (!ip) {
    // Tanpa parameter: IP pengunjung dari header Cloudflare, bukan IP server.
    ip = request.headers.get('cf-connecting-ip')
      || (request.headers.get('x-forwarded-for') || '').split(',')[0].trim();
  }
  if (ip && !/^[0-9a-f:.]+$/i.test(ip)) return err('Format IP tidak valid.');
  const r = await fetchWithTimeout(fetchFn, 'https://ipwho.is/' + encodeURIComponent(ip),
    { headers: { 'User-Agent': UA } }, 10000);
  const data = await r.json().catch(() => null);
  if (!data) return err('Layanan geolokasi IP tidak menjawab.', 502);
  return json(data, r.status === 429 ? 429 : 200);
}

/* ---------- webhook catcher (butuh KV binding WEBHOOK_KV) ---------- */
const WEBHOOK_TTL = 86400;
async function webhookEndpoint(request, url, env, deps) {
  const kv = env && env.WEBHOOK_KV;
  if (!kv) {
    return err('Webhook Catcher belum diaktifkan pemilik situs: binding KV '
      + 'WEBHOOK_KV belum dipasang di Cloudflare Pages. Tool lain tetap jalan.', 503);
  }
  const parts = url.pathname.split('/').filter(Boolean); // api, webhook, [id], [requests]
  if (parts[2] === 'create') {
    if (request.method !== 'POST') return err('Buat URL penangkap memakai POST.', 405);
    const id = deps.randomId();
    await kv.put('wh:' + id + ':meta',
      JSON.stringify({ createdAt: new Date(deps.now()).toISOString() }),
      { expirationTtl: WEBHOOK_TTL });
    await kv.put('wh:' + id + ':reqs', '[]', { expirationTtl: WEBHOOK_TTL });
    return json({ id, url: url.origin + '/api/webhook/' + id, ttlHours: 24 });
  }
  const id = parts[2] || '';
  if (!/^[a-f0-9]{16,64}$/.test(id)) return err('URL penangkap tidak valid.', 404);
  const meta = await kv.get('wh:' + id + ':meta');
  if (!meta) return err('URL penangkap tidak ditemukan atau sudah kedaluwarsa (maks 24 jam).', 404);

  if (parts[3] === 'requests') {
    if (request.method !== 'GET') return err('Daftar request memakai GET.', 405);
    const reqs = JSON.parse((await kv.get('wh:' + id + ':reqs')) || '[]');
    return json({ id, requests: reqs });
  }
  if (parts.length !== 3) return err('Endpoint webhook tidak dikenal.', 404);

  // Tangkap request masuk (method apa pun selain GET daftar di atas).
  const rawBody = await request.text().catch(() => '');
  const truncated = rawBody.length > 65536;
  const headers = {};
  request.headers.forEach((v, k) => { headers[k] = String(v).slice(0, 1000); });
  const entry = {
    method: request.method,
    at: new Date(deps.now()).toISOString(),
    path: url.pathname + url.search,
    headers,
    body: rawBody.slice(0, 65536),
    ...(truncated ? { truncated: true } : {}),
  };
  const reqs = JSON.parse((await kv.get('wh:' + id + ':reqs')) || '[]');
  reqs.unshift(entry);
  const kept = reqs.slice(0, 50);
  await kv.put('wh:' + id + ':reqs', JSON.stringify(kept), { expirationTtl: WEBHOOK_TTL });
  await kv.put('wh:' + id + ':meta', meta, { expirationTtl: WEBHOOK_TTL });
  return json({ ok: true, stored: kept.length });
}

/* ---------- router ---------- */
export async function handleApi(request, env = {}, deps = {}) {
  const fetchFn = deps.fetch || fetch;
  const now = deps.now || Date.now;
  const fullDeps = {
    ...deps, now,
    randomId: deps.randomId || (() => {
      const b = new Uint8Array(16);
      crypto.getRandomValues(b);
      return [...b].map(x => x.toString(16).padStart(2, '0')).join('');
    }),
  };
  const url = new URL(request.url);
  const route = url.pathname.replace(/^\/api\/?/, '').split('/')[0];
  try {
    if (route === 'health') return json({ ok: true, service: 'jakowitools-api' });
    if (route === 'webhook') {
      const isCreate = url.pathname.endsWith('/webhook/create');
      if (rateLimited(request, isCreate ? 'wh-create' : 'webhook',
        isCreate ? 10 : 120, isCreate ? 3600000 : 60000, now)) {
        return err('Terlalu banyak permintaan, tunggu sebentar.', 429);
      }
      return await webhookEndpoint(request, url, env, fullDeps);
    }
    const limit = route === 'port' ? 10 : 60;
    if (rateLimited(request, route || 'api', limit, 60000, now)) {
      return err('Terlalu banyak permintaan dari alamatmu, tunggu sebentar lalu coba lagi.', 429);
    }
    switch (route) {
      case 'mac': return await macEndpoint(url, fetchFn);
      case 'headers': return await headersEndpoint(url, fetchFn);
      case 'redirect': return await redirectEndpoint(url, fetchFn);
      case 'ssl': return await sslEndpoint(url, fetchFn, now);
      case 'port': return await portEndpoint(url, fetchFn, fullDeps);
      case 'rdap': return await rdapEndpoint(url, fetchFn);
      case 'ip': return await ipEndpoint(request, url, fetchFn);
      default: return err('Endpoint API tidak dikenal.', 404);
    }
  } catch (e) {
    const msg = e && e.message ? e.message : 'Terjadi kesalahan di server.';
    const status = /tidak valid|tidak boleh|kosong|hanya|maksimal|terlalu panjang|privat|ditolak|lokal|tidak ter-resolve/i.test(msg) ? 400 : 502;
    return err(msg, status);
  }
}
