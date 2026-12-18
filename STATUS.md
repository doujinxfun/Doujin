# STATUS — JakowiTools hybrid

Terakhir diperbarui: 2026-12-18 (ikon Keyline two-tone+sharp untuk semua tool, pilihan pemilik setelah preview stroke vs two-tone; situs live sejak 2026-12-17 di jakowi-tools.pages.dev, deploy ulang manual)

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
- Ikon Keyline (MIT, keylineicons.com) gaya two-tone + sharp tertanam
  inline di `app.js`/`index.html`: 118 tool terpetakan, 90 gambar unik,
  warna per kategori; muncul di kartu, sidebar, judul kategori, statistik,
  pencarian, menu HP, dan judul halaman tool. Tanpa dependensi paket.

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

## Speed Test (2026-12-18, LIVE)
- Tool `speed-test` (kategori Network) terinspirasi blip: ping/jitter,
  download, upload dari browser pengunjung ke speed.cloudflare.com
  (4 stream paralel, preset Hemat/Standar/Akurat, mode privasi,
  riwayat localStorage, salin hasil). Konten SEO lengkap.
- Tes: build 118/116 lulus; Chromium asli (ukuran Hemat) menghasilkan
  ping/download/upload nyata lewat proxy sandbox (angka bukan koneksi
  pengguna). `npm test` 12/13 — 1 gagal lama di tes SSL checker
  (daysLeft 44 vs 45, sensitif zona waktu, bukan dari perubahan ini).
- Paket deploy ulang siap: `../jakowitools-direct-upload.zip`
  SHA256 6ec5210696e0b2932e17ccf2e0c9691ae7d3364d2ad6d0aa4c35ae9b7ca993b4
  (UI terminal cyberpunk ala blip atas permintaan pemilik sesudah melihat
  visual blip: panel gelap neon, CONNECTION PROFILE, SPEED TRENDS, tabel
  TEST HISTORY, shortcut keyboard R/S/P/C/Esc, 4 tema Cyber/Catppuccin/
  Dracula/Tokyo Night; menggantikan UI gauge).
  Source ter-push ke GitHub Doujin (213de465 versi awal, c62cb891 UI
  gauge, lalu UI cyberpunk). Deploy Cloudflare disetujui pemilik sesudah preview:
  live 2026-12-18 04:34 WIB, 126/126 file, deployment
  9b6ea764.jakowi-tools.pages.dev, binding WEBHOOK_KV utuh.
  Verifikasi live: /speed-test/ terbuka, gauge ada di app.js live,
  /api/health ok, MAC Lookup menjawab SanDisk, sitemap memuat
  speed-test.
- UI cyberpunk live 2026-12-18 04:50 WIB sesudah preview disetujui:
  commit GitHub 302713fa, deploy 126/126 file, deployment
  d83e081b.jakowi-tools.pages.dev, binding WEBHOOK_KV utuh.
  Verifikasi live: /speed-test/ 200, app.js live memuat RUN_TEST/spTerm
  (ukuran sama dengan dist), /api/health ok, MAC Lookup SanDisk.
- Paritas blip + tema cyberpunk seluruh situs (permintaan pemilik
  2026-12-18, preview disetujui): Speed Test v1.1 — nama ISP (ipwho.is),
  jenis koneksi browser, 8 tema seperti blip, preset TURBO 100/25,
  waveform live, tren ping, riwayat klik-detail/hapus per baris/export
  JSON, copy JSON/CSV, konfigurasi tersimpan, tombol Q. Batas browser:
  nama WiFi, IP LAN, deteksi VPN tidak bisa. Seluruh JakowiTools kini
  tema terminal cyberpunk (gelap neon selalu, grid+scanline, mono untuk
  chrome UI). Paket SHA256
  f03df8150ef9e43fb13ddbf08a65396c979e6b9ab9857c7038454d019feca398.
- Live 2026-12-18 05:05 WIB: tema cyberpunk bersih seluruh situs +
  Speed Test v1.1 paritas blip. Pemilik menolak animasi isometric/glitch
  ("jangan jelek", memilih versi bersih), jadi animasi itu dibuang
  sebelum deploy. Commit GitHub 4911586, deployment Cloudflare
  5a819a6a.jakowi-tools.pages.dev, 126/126 file, WEBHOOK_KV utuh,
  paket SHA256 e1455d0889e50e50e0243fff53d7d72139dbde20f0f69439a3b8c7c2203a1369.
  Verifikasi live: beranda 200, app.css/app.js sama ukuran dist,
  RUN_TEST+COPY_JSON ada, isoCanvas tidak ada, /api/health ok,
  MAC Lookup SanDisk.
