# JakowiTools

Hub tools online gratis berbahasa Indonesia: **118 tool terdaftar, 116 live,
2 "Segera"** (Mail Catcher dan Tunnel — alasannya di bawah).

Arsitektur hybrid yang dipilih pemilik pada 2026-12-16:

- **Source di GitHub** (repo ini).
- **Hosting di Cloudflare Pages** — hasil build statis `dist/`.
- **Backend mini Cloudflare Pages Functions** same-domain di `/api/*`
  (bukan Worker terpisah, supaya satu project, satu domain, tanpa CORS).

Hampir semua tool berjalan 100% di browser pengunjung. Tool network yang
API-nya memblokir browser (MAC vendor, RDAP, geolokasi IP) dan tool server
(headers, redirect, SSL, port, webhook) lewat `/api/*`.

## Struktur repo

```
index.html            shell aplikasi (template, di-render saat build)
app.css / app.js      gaya + seluruh logika tool; registry CATEGORIES di app.js
                      adalah satu sumber kebenaran (tambah tool = 1 baris
                      registry + 1 fungsi LIVE['slug'] + konten SEO)
content-parts/*.json  konten tentang/cara pakai/FAQ per tool
build.mjs             entry build (npm run build)
generate-seo.mjs      logika build: beranda + halaman /<slug>/ dengan tool
                      tertanam langsung + konten SEO di bawahnya, sitemap,
                      canonical, robots.txt -> dist/
_headers              header keamanan Cloudflare Pages (COOP/COEP hanya rute video)
404.html              halaman tidak ditemukan + pengalihan rute hash lama
functions/api/[[path]].js   catch-all /api/*
functions/_lib/core.js      seluruh logika endpoint (bisa diuji di Node)
tests/                unit test API, tes build, E2E Chromium asli
.github/workflows/    CI build + tes tiap push (tanpa secret, tanpa deploy)
wrangler.toml         konfigurasi Pages + petunjuk binding KV
dist/                 hasil build (tidak di-commit)
```

URL bersih adalah URL utama tool (`/paypal-converter/`). Rute hash lama
(`#/paypal-converter`) dialihkan otomatis ke URL bersih.

## Build dan tes lokal

```bash
npm install
npm test                                   # unit API + tes build
npm run build                              # dist/ tanpa sitemap (peringatan jujur)
SITE_URL=https://nama.pages.dev npm run build   # dist/ + sitemap + canonical
npm run test:e2e                           # Chromium asli; butuh Chrome/Chromium
                                           # (atau set CHROME_PATH=/path/ke/chrome)
```

`SITE_URL` adalah URL final situs. Tanpa itu build tetap jalan untuk lokal,
tapi sitemap/canonical dilewati karena sitemap wajib berisi URL absolut.

## Endpoint /api/*

| Endpoint | Fungsi | Catatan |
|---|---|---|
| `GET /api/health` | cek hidup | |
| `GET /api/mac?oui=AA:BB:CC` | vendor MAC | proxy api.macvendors.com (API aslinya memblokir browser/CORS) |
| `GET /api/headers?url=` | header respons | ikuti redirect maks 5, hanya alamat publik |
| `GET /api/redirect?url=` | rantai redirect | maks 10 lompatan |
| `GET /api/ssl?domain=` | sertifikat | data log CT crt.sh + cek HTTPS; bukan pemindaian TLS penuh |
| `GET /api/port?host=&ports=` | port TCP | hanya port umum, maks 8, port 25 diblokir platform |
| `GET /api/rdap?kind=domain\|ip&name=` | RDAP/WHOIS | proxy rdap.org |
| `GET /api/ip?ip=` | geolokasi IP | kosong = IP pengunjung (header Cloudflare) |
| `POST /api/webhook/create` | buat URL penangkap | butuh binding KV `WEBHOOK_KV` |
| `* /api/webhook/<id>` | tangkap webhook | body maks 64 KB, simpan 50 terakhir, TTL 24 jam |
| `GET /api/webhook/<id>/requests` | daftar request masuk | |

Keamanan endpoint: validasi input, timeout, alamat privat/localhost/metadata
ditolak, hasil DNS target dicek (anti DNS-rebinding), port dan URL dibatasi,
rate-limit best-effort per isolate. Ini bukan open proxy. Untuk skala lebih
besar, tambahkan aturan rate-limit/Turnstile di dashboard Cloudflare.

Screenshot to Code memakai mode **BYOK**: API key Gemini milik pengguna,
tersimpan hanya di localStorage browsernya, gambar dikirim langsung dari
browser ke Google. Server JakowiTools tidak pernah melihat key atau gambarnya.

## Deploy (langkah pemilik, sekali saja)

Belum ada yang ter-deploy dari repo ini. Langkah persisnya:

1. **GitHub**: buat repo baru (nama bebas, mis. `jakowi-tools`), lalu push
   isi folder ini sebagai root repo:
   ```bash
   git init && git add . && git commit -m "JakowiTools hybrid: Cloudflare Pages + Functions"
   git branch -M main
   git remote add origin https://github.com/<username>/<repo>.git
   git push -u origin main
   ```
2. **Cloudflare**: dashboard → **Workers & Pages → Create → Pages →
   Connect to Git** → pilih repo itu.
   - Production branch: `main`
   - Build command: `npm run build`
   - Build output directory: `dist`
   - Root directory: kosong (root repo)
3. Setelah deploy pertama, catat URL-nya (`https://<nama-project>.pages.dev`),
   lalu di project Pages → **Settings → Environment variables** tambah
   `SITE_URL` = URL itu (Production), lalu **Retry deployment** supaya
   sitemap + canonical ikut benar.
4. **Webhook Catcher (opsional tapi disarankan)**: Workers & Pages → **KV →
   Create namespace** (nama bebas), lalu project Pages → **Settings →
   Bindings → Add → KV namespace**, variable name persis `WEBHOOK_KV`,
   pilih namespace tadi, deploy ulang. Tanpa ini webhook menjawab 503 jujur.
5. Verifikasi live: beranda, satu tool (mis. `/paypal-converter/` langsung
   bisa dipakai), `/sitemap.xml`, `/api/health`, MAC Lookup, dan satu tool
   server (mis. HTTP Headers).
6. Submit `https://<nama-project>.pages.dev/sitemap.xml` di Google Search
   Console (dan Bing Webmaster Tools bila mau).

Tidak ada password/token yang perlu diberikan ke siapa pun untuk langkah di
atas; semua klik dilakukan pemilik di akunnya sendiri. CI GitHub Actions di
repo ini hanya build + tes, tidak men-deploy dan tidak menyimpan secret.

## Batas jujur

- **Mail Catcher tetap "Segera"**: butuh domain sendiri + Cloudflare Email
  Routing supaya alamat tes benar-benar bisa menerima email.
- **Tunnel tetap "Segera"**: butuh program kecil di komputer pengguna
  (model cloudflared/ngrok); website saja tidak bisa membuka localhost.
- PDF/DOCX berbasis teks: layout persis tidak dipertahankan, PDF scan tanpa
  OCR tidak menghasilkan teks.
- Background Remover versi flood-fill: bagus untuk background polos saja.
- Video konversi realtime (tab harus terbuka); container yang tidak bisa
  di-decode browser ditolak dengan pesan jelas.
- SSL Checker dari log CT, bukan pemindaian TLS penuh.
- Port Checker TCP saja, dari sudut pandang server, port umum saja.
- Webhook: jangan kirim rahasia sungguhan; siapa pun yang tahu URL penangkap
  bisa melihat request-nya. Data hilang maksimal 24 jam.
- Kuota gratis Cloudflare (Workers/Pages Functions, KV) ada batas hariannya;
  rate-limit di kode membantu, tapi trafik besar tetap bisa kena batas.
- Ranking SEO bergantung backlink, usia domain, dan kompetisi kata kunci.
