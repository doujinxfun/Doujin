# STATUS — JakowiTools hybrid

Terakhir diperbarui: 2026-12-18 (Speed Test ditambah lokal; situs live sejak 2026-12-17 di jakowi-tools.pages.dev, deploy ulang manual)

## Kondisi

- Jalur dipilih pemilik 2026-12-16: source GitHub + Cloudflare Pages +
  Pages Functions same-domain `/api/*`.
- Registry: **118 total / 116 live / 2 Segera** (mail-catcher, tunnel).
- Repo ini siap push. Folder handoff asli tidak diubah (arsip/rollback).
- Live 2026-12-17 via direct upload Cloudflare Pages (GitHub belum terhubung ke Cloudflare; update = upload ulang manual). Tidak ada secret disimpan.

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

## Speed Test (2026-12-18, lokal, belum deploy ulang)
- Tool `speed-test` (kategori Network) terinspirasi blip: ping/jitter,
  download, upload dari browser pengunjung ke speed.cloudflare.com
  (4 stream paralel, preset Hemat/Standar/Akurat, mode privasi,
  riwayat localStorage, salin hasil). Konten SEO lengkap.
- Tes: build 118/116 lulus; Chromium asli (ukuran Hemat) menghasilkan
  ping/download/upload nyata lewat proxy sandbox (angka bukan koneksi
  pengguna). `npm test` 12/13 — 1 gagal lama di tes SSL checker
  (daysLeft 44 vs 45, sensitif zona waktu, bukan dari perubahan ini).
- Paket deploy ulang siap: `../jakowitools-direct-upload.zip`
  SHA256 102b066112e52eb90d8707cedd4257c132fdd9a3cace41891b83c9c82b9853d8 (UI profesional: gauge melingkar, kartu metrik, segmented control, switch privasi).
  Source versi awal sudah ter-push ke GitHub Doujin (commit 213de465);
  deploy Cloudflare dihentikan sebelum upload atas permintaan pemilik
  untuk melihat preview UI profesional dulu. Menunggu persetujuan
  preview sebelum deploy + push UI baru.
