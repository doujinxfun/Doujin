// Build JakowiTools -> dist/ siap Cloudflare Pages.
//
// - Registry dibaca dari app.js (satu sumber kebenaran).
// - Beranda + satu halaman per tool: shell aplikasi yang sama, tool langsung
//   terbuka di URL bersih /<slug>/, konten SEO (tentang/cara pakai/FAQ/tool
//   terkait) di bawah tool. Bukan landing page klik-lagi, bukan iframe.
// - SITE_URL (env atau argumen) menentukan canonical/og:url/sitemap/robots.
//   Tanpa SITE_URL build tetap jalan untuk lokal, tapi sitemap dilewati
//   dengan peringatan jujur (sitemap wajib URL absolut).
//
// Pakai:
//   npm run build
//   SITE_URL=https://jakowitools.pages.dev npm run build
import { readFileSync, writeFileSync, mkdirSync, readdirSync, existsSync, rmSync, copyFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = dirname(fileURLToPath(import.meta.url));
const esc = s => String(s).replace(/[&<>"]/g, c =>
  ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const truncate = (s, n) => s.length <= n ? s : s.slice(0, n - 1).replace(/\s+\S*$/, '') + '…';

export function loadRegistry() {
  const js = readFileSync(join(root, 'app.js'), 'utf8');
  const match = js.match(/const CATEGORIES = (\[[\s\S]*?\n\]);/);
  if (!match) throw new Error('Registry CATEGORIES tidak ditemukan di app.js');
  const CATEGORIES = eval(match[1]); // literal array murni (string + angka)
  const tools = CATEGORIES.flatMap(([cat, list]) =>
    list.map(([slug, name, desc, live]) => ({ slug, name, desc, cat, live: !!live })));
  const liveFns = [...js.matchAll(/LIVE\['([^']+)'\]/g)].map(m => m[1]);
  return { tools, liveFns };
}

export function loadContent() {
  const content = {};
  const dir = join(root, 'content-parts');
  for (const file of readdirSync(dir).filter(f => f.endsWith('.json')).sort()) {
    Object.assign(content, JSON.parse(readFileSync(join(dir, file), 'utf8')));
  }
  return content;
}

export function buildSite({ siteUrl = '', outDir = join(root, 'dist'), log = console.log } = {}) {
  const base = siteUrl.replace(/\/+$/, '');
  if (base && !/^https?:\/\/[^/]+/.test(base)) throw new Error('SITE_URL tidak valid: ' + siteUrl);
  const { tools, liveFns } = loadRegistry();
  const live = tools.filter(t => t.live);
  const segera = tools.filter(t => !t.live);
  const dup = tools.map(t => t.slug).filter((s, i, a) => a.indexOf(s) !== i);
  if (dup.length) throw new Error('Slug dobel di registry: ' + dup.join(', '));
  const missingFn = live.filter(t => !liveFns.includes(t.slug)).map(t => t.slug);
  if (missingFn.length) throw new Error('Tool live tanpa fungsi LIVE: ' + missingFn.join(', '));
  const orphanFn = [...new Set(liveFns)].filter(s => !live.some(t => t.slug === s));
  if (orphanFn.length) throw new Error('Fungsi LIVE tanpa registry live: ' + orphanFn.join(', '));

  const content = loadContent();
  const missingContent = live.filter(t => !content[t.slug]).map(t => t.slug);
  if (missingContent.length) log('PERINGATAN: tool live tanpa konten SEO: ' + missingContent.join(', '));

  const shell = readFileSync(join(root, 'index.html'), 'utf8');
  const render = ({ title, desc, slug = '', url = '', noindex = false, jsonLd = '', seo = '' }) =>
    shell
      .replaceAll('{{TITLE}}', esc(title))
      .replaceAll('{{DESCRIPTION}}', esc(desc))
      .replace('{{ROBOTS}}', noindex ? '<meta name="robots" content="noindex">\n' : '')
      .replace('{{CANONICAL}}', url ? `<link rel="canonical" href="${esc(url)}">\n` : '')
      .replace('{{OG_URL}}', url ? `<meta property="og:url" content="${esc(url)}">\n` : '')
      .replace('{{JSON_LD}}', jsonLd)
      .replace('{{TOOL_SLUG}}', esc(slug))
      .replace('{{SEO}}', seo);

  rmSync(outDir, { recursive: true, force: true });
  mkdirSync(outDir, { recursive: true });
  for (const f of ['app.js', 'app.css', '404.html', '_headers']) {
    copyFileSync(join(root, f), join(outDir, f));
  }

  writeFileSync(join(outDir, 'index.html'), render({
    title: 'JakowiTools — Tools Online Gratis dalam Satu Web',
    desc: 'Kumpulan tools online gratis: PayPal converter, JSON formatter, password generator, word counter, dan banyak lagi. Semua jalan di browser.',
    url: base ? base + '/' : '',
  }));

  for (const t of tools) {
    const c = content[t.slug] || { about: t.desc, steps: [], faq: [] };
    const title = `${t.name} — JakowiTools`;
    const desc = truncate(`${t.desc}. ${c.about}`, 158);
    const url = base ? `${base}/${t.slug}/` : '';
    const appLd = {
      '@context': 'https://schema.org', '@type': 'WebApplication', name: t.name,
      description: desc, applicationCategory: t.cat, operatingSystem: 'Web browser',
      offers: { '@type': 'Offer', price: '0', priceCurrency: 'IDR' },
      ...(url ? { url } : {}),
    };
    const faqLd = c.faq && c.faq.length ? {
      '@context': 'https://schema.org', '@type': 'FAQPage',
      mainEntity: c.faq.map(([q, a]) => ({
        '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a },
      })),
    } : null;
    const related = live.filter(x => x.cat === t.cat && x.slug !== t.slug).slice(0, 6);
    const seo = `<section class="seo" aria-label="Tentang ${esc(t.name)}">
<h2>Tentang ${esc(t.name)}</h2>
<p>${esc(c.about)}</p>
${c.steps && c.steps.length ? `<h2>Cara pakai</h2>\n<ol>\n${c.steps.map(s => `<li>${esc(s)}</li>`).join('\n')}\n</ol>` : ''}
${c.faq && c.faq.length ? `<h2>Pertanyaan umum</h2>\n${c.faq.map(([q, a]) => `<details><summary>${esc(q)}</summary><p>${esc(a)}</p></details>`).join('\n')}` : ''}
${related.length ? `<h2>Tool terkait</h2>\n<ul class="related">\n${related.map(r => `<li><a href="/${r.slug}/">${esc(r.name)}</a> — ${esc(r.desc)}</li>`).join('\n')}\n</ul>` : ''}
</section>`;
    mkdirSync(join(outDir, t.slug), { recursive: true });
    writeFileSync(join(outDir, t.slug, 'index.html'), render({
      title, desc, slug: t.slug, url, noindex: !t.live, seo,
      jsonLd: `<script type="application/ld+json">${JSON.stringify(appLd)}</script>\n`
        + (faqLd ? `<script type="application/ld+json">${JSON.stringify(faqLd)}</script>\n` : ''),
    }));
  }

  let sitemapUrls = 0;
  if (base) {
    const urls = [`${base}/`, ...live.map(t => `${base}/${t.slug}/`)];
    sitemapUrls = urls.length;
    writeFileSync(join(outDir, 'sitemap.xml'),
      `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n`
      + urls.map(u => `  <url><loc>${esc(u)}</loc></url>`).join('\n') + '\n</urlset>\n');
    writeFileSync(join(outDir, 'robots.txt'),
      `User-agent: *\nAllow: /\nSitemap: ${base}/sitemap.xml\n`);
  } else {
    writeFileSync(join(outDir, 'robots.txt'), 'User-agent: *\nAllow: /\n');
    log('PERINGATAN: SITE_URL kosong — sitemap.xml dan canonical dilewati. '
      + 'Untuk deploy set SITE_URL ke URL final (mis. https://nama.pages.dev).');
  }
  const summary = {
    total: tools.length, live: live.length, segera: segera.map(t => t.slug),
    pages: tools.length + 1, sitemapUrls, siteUrl: base || null,
  };
  log(`Build selesai: ${summary.total} tool (${summary.live} live, ${segera.length} Segera: ${summary.segera.join(', ')}), `
    + `${summary.pages} halaman, sitemap ${sitemapUrls} URL${base ? ' untuk ' + base : ' (dilewati)'}.`);
  return summary;
}

if (import.meta.url === `file://${process.argv[1]}`) {
  buildSite({ siteUrl: process.argv[2] || process.env.SITE_URL || '' });
}
