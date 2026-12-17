# STATUS — JakowiTools hybrid

Terakhir diperbarui: 2026-12-16 (implementasi lokal, belum deploy publik)

## Kondisi

- Jalur dipilih pemilik 2026-12-16: source GitHub + Cloudflare Pages +
  Pages Functions same-domain `/api/*`.
- Registry: **117 total / 115 live / 2 Segera** (mail-catcher, tunnel).
- Repo ini siap push. Folder handoff asli tidak diubah (arsip/rollback).
- **Belum deploy publik.** Tidak ada akun dibuat, tidak ada secret disimpan.

## Sudah dikerjakan lokal

- Refactor `index.html` tunggal menjadi shell + `app.css` + `app.js`.
- URL bersih `/<slug>/` dengan tool tertanam langsung di halaman SEO;
  rute hash lama `#/<slug>` dialihkan ke URL bersih.
- Build `dist/` bersih; sitemap/canonical/robots dari env `SITE_URL`.
- `_headers` keamanan; COOP/COEP `credentialless` hanya rute video.
- CI GitHub Actions: build + tes tiap push, tanpa secret/deploy.
- Perbaikan bug E2E lama: pesan Split PDF `getPageCount()`, UUID fallback
  non-secure-context, status kurs manual PayPal, pencarian menyaring kartu
  beranda juga.
- Backend `/api/*`: mac, headers, redirect, ssl, port, rdap, ip, webhook
  (KV opsional, 503 jujur bila binding belum ada), health.
- Tool baru live: http-headers, redirect-checker, ssl-checker, port-checker,
  webhook-catcher, screenshot-to-code (BYOK Gemini, key lokal saja).
- Mail Catcher & Tunnel tetap Segera dengan halaman penjelasan jujur.

## Bukti tes (2026-12-16, lokal)

- Unit API (mock fetch): 10/10 lulus.
- Tes build/registry/sitemap: 3/3 lulus.
- E2E Chromium asli terhadap `dist/`: 15/15 lulus, termasuk smoke
  115/115 rute live URL bersih tanpa error. Detail dan batasnya ada di
  laporan implementasi di folder project induk
  (`LAPORAN-IMPLEMENTASI-HYBRID.md` di luar repo).
- Yang TIDAK terbukti: perilaku di Cloudflare sungguhan (TCP socket
  `cloudflare:sockets`, KV asli, header `_headers` di edge), Gemini asli
  (di-mock, tidak ada API key), video/MediaRecorder, browser selain
  Chromium, dan interaksi penuh 100+ tool lain di luar prioritas.

## Menunggu pemilik untuk deploy publik

1. Repo GitHub + push isi folder ini.
2. Project Cloudflare Pages terhubung ke repo itu
   (build `npm run build`, output `dist`).
3. Environment variable `SITE_URL` = URL final, lalu deploy ulang.
4. Binding KV `WEBHOOK_KV` bila Webhook Catcher mau diaktifkan.
5. Verifikasi live + submit sitemap ke Search Console.

Langkah klik persisnya ada di README.md bagian Deploy.
