// Unit/integration test endpoint /api/* dengan mock fetch (tanpa internet).
// Jalankan: npm test
import test from 'node:test';
import assert from 'node:assert/strict';
import { handleApi, isPrivateIP, parseTargetUrl } from '../functions/_lib/core.js';

const req = (path, opts = {}) => new Request('https://jakowitools.test' + path, opts);
const dnsOk = async url => {
  const u = new URL(url);
  if (u.hostname === 'dns.google') {
    const type = u.searchParams.get('type');
    return Response.json({ Answer: type === 'A' ? [{ type: 1, data: '93.184.216.34' }] : [] });
  }
  return null;
};
function mockFetch(routes) {
  return async (url, opts) => {
    const dns = await dnsOk(url);
    if (dns) return dns;
    for (const [match, handler] of routes) {
      if (String(url).includes(match)) return handler(url, opts);
    }
    throw new Error('mock fetch tidak dikenal: ' + url);
  };
}

test('validasi IP privat & URL target', () => {
  for (const ip of ['127.0.0.1', '10.0.0.5', '192.168.1.1', '169.254.169.254', '172.16.0.1', '::1', 'fe80::1', 'fd00::1']) {
    assert.equal(isPrivateIP(ip), true, ip);
  }
  assert.equal(isPrivateIP('8.8.8.8'), false);
  assert.throws(() => parseTargetUrl('http://localhost/admin'), /lokal/);
  assert.throws(() => parseTargetUrl('http://169.254.169.254/latest/meta-data'), /privat/);
  assert.throws(() => parseTargetUrl('https://user:pass@example.com/'), /username/);
  assert.throws(() => parseTargetUrl('https://example.com:22/'), /Port/);
  assert.equal(parseTargetUrl('example.com').hostname, 'example.com');
});

test('MAC proxy mengembalikan vendor, 404, dan validasi', async () => {
  const fetchFn = mockFetch([['api.macvendors.com', url =>
    String(url).includes('00%3A00%3A0C') || String(url).includes('00:00:0C')
      ? new Response('Cisco Systems, Inc')
      : new Response('Not Found', { status: 404 })]]);
  let r = await handleApi(req('/api/mac?oui=00:00:0C'), {}, { fetch: fetchFn });
  assert.equal(r.status, 200);
  assert.equal((await r.json()).vendor, 'Cisco Systems, Inc');
  r = await handleApi(req('/api/mac?oui=FF:FF:FF'), {}, { fetch: fetchFn });
  assert.equal(r.status, 404);
  r = await handleApi(req('/api/mac?oui=xyz'), {}, { fetch: fetchFn });
  assert.equal(r.status, 400);
});

test('headers mengikuti redirect dan menolak target privat', async () => {
  const fetchFn = mockFetch([
    ['http://example.com/', () => new Response(null, { status: 301, headers: { location: 'https://example.com/' } })],
    ['https://example.com/', () => new Response('ok', { status: 200, headers: { 'x-test': 'halo', 'content-type': 'text/html' } })],
  ]);
  let r = await handleApi(req('/api/headers?url=http://example.com/'), {}, { fetch: fetchFn });
  const d = await r.json();
  assert.equal(r.status, 200);
  assert.equal(d.status, 200);
  assert.equal(d.redirects, 1);
  assert.equal(d.headers['x-test'], 'halo');
  r = await handleApi(req('/api/headers?url=http://127.0.0.1/'), {}, { fetch: fetchFn });
  assert.equal(r.status, 400);
});

test('domain yang resolve ke IP privat ditolak (anti DNS-rebinding)', async () => {
  const fetchFn = async url => {
    if (String(url).includes('dns.google')) {
      return Response.json({ Answer: [{ type: 1, data: '192.168.1.10' }] });
    }
    return new Response('seharusnya tidak dipanggil');
  };
  const r = await handleApi(req('/api/headers?url=https://jahat.example.com/'), {}, { fetch: fetchFn });
  assert.equal(r.status, 400);
  assert.match((await r.json()).error, /privat/);
});

test('redirect checker melaporkan rantai', async () => {
  const fetchFn = mockFetch([
    ['http://example.com/', () => new Response(null, { status: 302, headers: { location: 'https://example.com/baru' } })],
    ['https://example.com/baru', () => new Response('ok', { status: 200 })],
  ]);
  const r = await handleApi(req('/api/redirect?url=http://example.com/'), {}, { fetch: fetchFn });
  const d = await r.json();
  assert.equal(d.chain.length, 2);
  assert.equal(d.chain[0].status, 302);
  assert.equal(d.chain[1].status, 200);
});

test('SSL checker dari crt.sh + HTTPS hidup', async () => {
  const fetchFn = mockFetch([
    ['crt.sh', () => Response.json([{
      issuer_name: 'C=US, O=Let\'s Encrypt, CN=R3',
      not_before: '2026-11-01T00:00:00', not_after: '2027-01-30T00:00:00',
      name_value: 'example.com\nwww.example.com',
    }])],
    ['https://example.com/', () => new Response('ok', { status: 200 })],
  ]);
  const r = await handleApi(req('/api/ssl?domain=example.com'), {},
    { fetch: fetchFn, now: () => new Date('2026-12-16T00:00:00Z').getTime() });
  const d = await r.json();
  assert.equal(r.status, 200);
  assert.equal(d.httpsOk, true);
  assert.match(d.issuer, /Let's Encrypt/);
  assert.equal(d.daysLeft, 45);
  assert.deepEqual(d.names, ['example.com', 'www.example.com']);
});

test('port checker: allowlist, hasil buka/tutup, tolak privat', async () => {
  const connect = ({ port }) => ({
    opened: port === 443 ? Promise.resolve({}) : Promise.reject(new Error('refused')),
    close: async () => {},
  });
  const fetchFn = mockFetch([]);
  let r = await handleApi(req('/api/port?host=example.com&ports=80,443'), {},
    { fetch: fetchFn, connect });
  const d = await r.json();
  assert.deepEqual(d.results.map(x => [x.port, x.open]), [[80, false], [443, true]]);
  r = await handleApi(req('/api/port?host=example.com&ports=25'), {}, { fetch: fetchFn, connect });
  assert.equal(r.status, 400);
  r = await handleApi(req('/api/port?host=192.168.1.1&ports=80'), {}, { fetch: fetchFn, connect });
  assert.equal(r.status, 400);
});

test('RDAP & IP proxy meneruskan JSON dan status', async () => {
  const fetchFn = mockFetch([
    ['rdap.org/domain/example.com', () => Response.json({ ldhName: 'EXAMPLE.COM' })],
    ['ipwho.is/8.8.8.8', () => Response.json({ ip: '8.8.8.8', success: true, country: 'United States' })],
  ]);
  let r = await handleApi(req('/api/rdap?kind=domain&name=example.com'), {}, { fetch: fetchFn });
  assert.equal((await r.json()).ldhName, 'EXAMPLE.COM');
  r = await handleApi(req('/api/ip?ip=8.8.8.8'), {}, { fetch: fetchFn });
  assert.equal((await r.json()).country, 'United States');
  r = await handleApi(req('/api/rdap?kind=jahat&name=x'), {}, { fetch: fetchFn });
  assert.equal(r.status, 400);
});

function fakeKV() {
  const store = new Map();
  return {
    store,
    async get(k) { return store.has(k) ? store.get(k) : null; },
    async put(k, v) { store.set(k, v); },
  };
}

test('webhook: tanpa KV jujur 503; dengan KV tangkap + daftar', async () => {
  let r = await handleApi(req('/api/webhook/create', { method: 'POST' }), {}, {});
  assert.equal(r.status, 503);
  assert.match((await r.json()).error, /WEBHOOK_KV/);

  const env = { WEBHOOK_KV: fakeKV() };
  const deps = { randomId: () => 'abcdef0123456789abcdef0123456789', now: () => 1765843200000 };
  r = await handleApi(req('/api/webhook/create', { method: 'POST' }), env, deps);
  const created = await r.json();
  assert.equal(r.status, 200);
  assert.match(created.url, /\/api\/webhook\/abcdef/);

  r = await handleApi(req('/api/webhook/' + created.id + '?sumber=tes', {
    method: 'POST', headers: { 'Content-Type': 'application/json', 'X-Tes': '1' },
    body: JSON.stringify({ halo: 'dunia' }),
  }), env, deps);
  assert.equal((await r.json()).stored, 1);

  r = await handleApi(req('/api/webhook/' + created.id + '/requests'), env, deps);
  const list = await r.json();
  assert.equal(list.requests.length, 1);
  assert.equal(list.requests[0].method, 'POST');
  assert.match(list.requests[0].body, /halo/);
  assert.equal(list.requests[0].headers['x-tes'], '1');

  r = await handleApi(req('/api/webhook/0000000000000000/requests'), env, deps);
  assert.equal(r.status, 404);
});

test('endpoint tidak dikenal 404, health ok', async () => {
  let r = await handleApi(req('/api/health'), {}, {});
  assert.equal((await r.json()).ok, true);
  r = await handleApi(req('/api/ngawur'), {}, {});
  assert.equal(r.status, 404);
});
