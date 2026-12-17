// Tes build: registry konsisten, halaman tertanam, sitemap/canonical.
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, existsSync, mkdtempSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { buildSite, loadRegistry, loadContent } from '../generate-seo.mjs';

test('registry: 117 total, 115 live, 2 Segera, fungsi cocok', () => {
  const { tools, liveFns } = loadRegistry();
  assert.equal(tools.length, 117);
  assert.equal(tools.filter(t => t.live).length, 115);
  assert.deepEqual(tools.filter(t => !t.live).map(t => t.slug).sort(),
    ['mail-catcher', 'tunnel']);
  assert.equal(new Set(liveFns).size, 115);
  const content = loadContent();
  for (const t of tools.filter(x => x.live)) {
    assert.ok(content[t.slug], 'konten SEO hilang: ' + t.slug);
  }
});

test('build dengan SITE_URL: halaman tertanam + sitemap + canonical', () => {
  const out = mkdtempSync(join(tmpdir(), 'jakowi-dist-'));
  const logs = [];
  const s = buildSite({ siteUrl: 'https://jakowitools.pages.dev', outDir: out, log: m => logs.push(m) });
  assert.equal(s.sitemapUrls, 116); // beranda + 115 live
  const page = readFileSync(join(out, 'paypal-converter/index.html'), 'utf8');
  assert.match(page, /data-tool="paypal-converter"/);
  assert.match(page, /rel="canonical" href="https:\/\/jakowitools\.pages\.dev\/paypal-converter\/"/);
  assert.match(page, /src="\/app\.js"/);
  assert.match(page, /Tentang PayPal Converter/);
  assert.doesNotMatch(page, /#\/paypal-converter/); // bukan landing klik-lagi
  assert.doesNotMatch(page, /<iframe/);
  const sitemap = readFileSync(join(out, 'sitemap.xml'), 'utf8');
  assert.equal((sitemap.match(/<loc>/g) || []).length, 116);
  assert.doesNotMatch(sitemap, /mail-catcher|tunnel/);
  assert.match(readFileSync(join(out, 'robots.txt'), 'utf8'),
    /Sitemap: https:\/\/jakowitools\.pages\.dev\/sitemap\.xml/);
  const segera = readFileSync(join(out, 'mail-catcher/index.html'), 'utf8');
  assert.match(segera, /noindex/);
  assert.ok(existsSync(join(out, '_headers')));
  assert.ok(existsSync(join(out, 'http-headers/index.html')));
});

test('build tanpa SITE_URL tetap jalan, sitemap dilewati dengan peringatan', () => {
  const out = mkdtempSync(join(tmpdir(), 'jakowi-dist-'));
  const logs = [];
  const s = buildSite({ siteUrl: '', outDir: out, log: m => logs.push(m) });
  assert.equal(s.sitemapUrls, 0);
  assert.equal(existsSync(join(out, 'sitemap.xml')), false);
  assert.ok(logs.some(m => m.includes('SITE_URL kosong')));
  assert.ok(existsSync(join(out, 'index.html')));
});
