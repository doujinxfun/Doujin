/* ============ REGISTRY: tambah tool baru cukup tambah 1 baris di sini ============ */
/* live:true = sudah berfungsi. Tanpa live = masuk daftar rencana (tampil "Segera"). */
const CATEGORIES = [
["Keuangan",[
  ["paypal-converter","PayPal Converter","Hasil bersih USD ke Rupiah setelah fee",1],
  ["coordinate-converter","Coordinate Converter","Konversi format koordinat GPS",1],
]],
["Developer",[
  ["html-viewer","HTML Viewer","Preview kode HTML langsung",1],
  ["json-formatter","JSON Formatter","Rapikan & validasi JSON",1],
  ["json-minifier","JSON Minifier","Perkecil ukuran JSON",1],
  ["javascript-formatter","JavaScript Formatter","Rapikan kode JavaScript",1],
  ["javascript-minifier","JavaScript Minifier","Perkecil kode JavaScript",1],
  ["css-formatter","CSS Formatter","Rapikan kode CSS",1],
  ["css-minifier","CSS Minifier","Perkecil kode CSS",1],
  ["uuid-generator","UUID Generator","Buat UUID v4 acak",1],
  ["base64-encode","Base64 Encode / Decode","Encode & decode Base64",1],
  ["url-encode","URL Encode / Decode","Encode & decode URL",1],
  ["timestamp","Timestamp Converter","Unix timestamp ↔ tanggal",1],
  ["json-to-csv","JSON to CSV","Konversi JSON menjadi CSV",1],
  ["csv-to-json","CSV to JSON","Konversi CSV menjadi JSON",1],
  ["json-to-yaml","JSON to YAML","Konversi JSON menjadi YAML",1],
  ["yaml-to-json","YAML to JSON","Konversi YAML menjadi JSON",1],
  ["json-to-xml","JSON to XML","Konversi JSON menjadi XML",1],
  ["xml-to-json","XML to JSON","Konversi XML menjadi JSON",1],
  ["html-to-markdown","HTML to Markdown","Konversi HTML menjadi Markdown",1],
  ["markdown-to-html","Markdown to HTML","Konversi Markdown menjadi HTML",1],
  ["webhook-catcher","Webhook Catcher","Tangkap & inspect webhook masuk",1],
  ["mail-catcher","Mail Catcher","Email tes sekali pakai (butuh server)"],
]],
["PDF & Dokumen",[
  ["markdown-to-pdf","Markdown to PDF","Markdown menjadi PDF",1],
  ["pdf-to-markdown","PDF to Markdown","PDF menjadi Markdown",1],
  ["pdf-to-text","PDF to Text","Ambil teks dari PDF",1],
  ["pdf-to-html","PDF to HTML","PDF menjadi HTML",1],
  ["pdf-to-docx","PDF to DOCX","PDF menjadi Word",1],
  ["pdf-to-image","PDF to Image","Halaman PDF menjadi gambar",1],
  ["image-to-pdf","Image to PDF","Gambar menjadi PDF",1],
  ["split-pdf","Split PDF","Pisah halaman PDF",1],
  ["merge-pdf","Merge PDF","Gabung beberapa PDF",1],
  ["compress-pdf","Compress PDF","Perkecil ukuran PDF",1],
  ["docx-to-pdf","DOCX to PDF","Word menjadi PDF",1],
  ["docx-to-html","DOCX to HTML","Word menjadi HTML",1],
  ["docx-to-markdown","DOCX to Markdown","Word menjadi Markdown",1],
  ["docx-to-text","DOCX to Text","Ambil teks dari Word",1],
  ["excel-to-csv","Excel to CSV","Excel menjadi CSV",1],
  ["csv-to-excel","CSV to Excel","CSV menjadi Excel",1],
  ["excel-to-json","Excel to JSON","Excel menjadi JSON",1],
  ["json-to-excel","JSON to Excel","JSON menjadi Excel",1],
  ["excel-to-html","Excel to HTML","Excel menjadi tabel HTML",1],
  ["csv-to-markdown-table","CSV to Markdown Table","CSV menjadi tabel Markdown",1],
  ["markdown-table-to-csv","Markdown Table to CSV","Tabel Markdown menjadi CSV",1],
  ["sample-files","Sample Files","File contoh untuk testing",1],
]],
["Gambar",[
  ["image-converter","Image Converter","PNG/JPG/WebP dan lainnya",1],
  ["qr-generator","QR Generator","Buat QR code",1],
  ["image-to-base64","Image to Base64","Gambar menjadi teks Base64",1],
  ["base64-to-image","Base64 to Image","Base64 menjadi gambar",1],
  ["color-picker","Color Picker","Pilih warna: HEX, RGB, HSL",1],
  ["image-resizer","Image Resizer","Ubah ukuran gambar",1],
  ["image-compressor","Image Compressor","Perkecil ukuran file gambar",1],
  ["image-cropper","Image Cropper","Potong gambar",1],
  ["svg-to-png","SVG to PNG","SVG menjadi PNG",1],
  ["favicon-generator","Favicon Generator","Buat favicon dari gambar/teks",1],
  ["placeholder-image","Placeholder Image","Gambar placeholder ukuran custom",1],
  ["image-filters","Image Filters","Filter & efek gambar",1],
  ["screenshot-to-code","Screenshot to Code","Screenshot menjadi kode HTML/CSS (API key sendiri)",1],
  ["background-remover","Background Remover","Hapus background gambar",1],
]],
["Video & Audio",[
  ["video-to-gif","Video to GIF","Video menjadi GIF",1],
  ["video-converter","Video Converter","Konversi format video",1],
  ["video-compressor","Video Compressor","Perkecil ukuran video",1],
  ["audio-extractor","Audio Extractor","Ambil audio dari video",1],
  ["audio-converter","Audio Converter","Konversi format audio",1],
]],
["Network",[
  ["tunnel","Tunnel","Buka localhost ke internet (butuh server)"],
  ["domain-checker","Domain Checker","Cek ketersediaan domain",1],
  ["my-ip","What Is My IP","Lihat IP publik kamu",1],
  ["ip-lookup","IP Geolocation","Lokasi dari alamat IP",1],
  ["dns-lookup","DNS Lookup","Cek record DNS domain",1],
  ["whois-lookup","WHOIS Lookup","Info pemilik domain",1],
  ["http-headers","HTTP Headers","Lihat header respons website",1],
  ["ping-test","Ping Test","Ping server dari browser",1],
  ["speed-test","Speed Test","Tes kecepatan internet: ping, download, upload",1],
  ["port-checker","Port Checker","Cek port TCP terbuka",1],
  ["ssl-checker","SSL Checker","Cek sertifikat SSL",1],
  ["website-status","Website Status","Website up atau down?",1],
  ["redirect-checker","Redirect Checker","Lacak rantai redirect",1],
  ["subnet-calculator","Subnet Calculator","Hitung subnet IPv4",1],
  ["mac-lookup","MAC Lookup","Vendor dari MAC address",1],
  ["user-agent-parser","User Agent Parser","Bedah string user agent",1],
]],
["Schema & SEO",[
  ["schema-generator","Schema Generator","JSON-LD schema umum",1],
  ["product-schema","Product Schema","Schema produk",1],
  ["faq-schema","FAQ Schema","Schema tanya-jawab",1],
  ["article-schema","Article Schema","Schema artikel",1],
  ["local-business-schema","Local Business Schema","Schema bisnis lokal",1],
  ["breadcrumb-schema","Breadcrumb Schema","Schema breadcrumb",1],
  ["review-schema","Review Schema","Schema ulasan",1],
  ["video-schema","Video Schema","Schema video",1],
  ["event-schema","Event Schema","Schema acara",1],
  ["recipe-schema","Recipe Schema","Schema resep",1],
  ["course-schema","Course Schema","Schema kursus",1],
  ["howto-schema","HowTo Schema","Schema panduan",1],
  ["job-posting-schema","Job Posting Schema","Schema lowongan kerja",1],
  ["meta-tag-generator","Meta Tag Generator","Buat meta tags",1],
  ["robots-txt-generator","Robots.txt Generator","Buat robots.txt",1],
  ["sitemap-generator","Sitemap Generator","Buat sitemap.xml",1],
  ["keyword-density","Keyword Density","Kepadatan kata kunci",1],
  ["title-checker","Title Checker","Cek panjang title SEO",1],
  ["meta-description-checker","Meta Description Checker","Cek meta description",1],
  ["og-tag-generator","OG Tag Generator","Open Graph tags",1],
  ["twitter-card-generator","Twitter Card Generator","Twitter/X card tags",1],
  ["htaccess-generator",".htaccess Generator","Buat file .htaccess",1],
  ["google-serp-preview","Google SERP Preview","Preview hasil Google",1],
  ["page-speed-tips","Page Speed Tips","Tips kecepatan halaman",1],
]],
["Keamanan",[
  ["hash-generator","Hash Generator","SHA-1/256/384/512",1],
  ["password-generator","Password Generator","Password kuat acak",1],
  ["jwt-decoder","JWT Decoder","Bedah token JWT",1],
  ["csp-generator","CSP Generator","Content Security Policy",1],
  ["encryption","Encryption","Enkripsi/dekripsi teks",1],
  ["hmac-generator","HMAC Generator","Buat HMAC",1],
  ["bcrypt-generator","Bcrypt Generator","Hash bcrypt",1],
  ["cert-decoder","Cert Decoder","Bedah sertifikat SSL",1],
  ["security-headers","Security Headers","Cek header keamanan",1],
]],
["Teks",[
  ["word-counter","Word Counter","Hitung kata & karakter",1],
  ["case-converter","Case Converter","UPPER, lower, Title, dll",1],
  ["lorem-ipsum","Lorem Ipsum Generator","Teks dummy",1],
  ["slug-generator","Slug Generator","Judul menjadi slug URL",1],
  ["ascii-art","ASCII Art","Teks menjadi ASCII art",1],
]],
];
const TOOLS = [];
CATEGORIES.forEach(([cat,tools])=>tools.forEach(([slug,name,desc,live])=>TOOLS.push({slug,name,desc,cat,live:!!live})));
const $=id=>document.getElementById(id);
const esc=s=>s.replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));

/* KEYLINE ICONS START (two-tone, sharp, MIT, keylineicons.com) */
const KL_ICONS={"activity":"<svg viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"butt\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path d=\"M1 12L5 12L8 4L16 20L19 12L23 12\" fill=\"none\"/></svg>","app-window":"<svg viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"butt\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path d=\"M3 2L21 2C21.5523 2 22 2.4477 22 3L22 21C22 21.5523 21.5523 22 21 22L3 22C2.4477 22 2 21.5523 2 21L2 3C2 2.4477 2.4477 2 3 2Z\" fill=\"currentColor\" fill-opacity=\"0.4\" stroke=\"none\"/><path d=\"M3 3L21 3L21 21L3 21L3 3Z\"/><path d=\"M8 7C8 7.5523 7.5523 8 7 8C6.4477 8 6 7.5523 6 7C6 6.4477 6.4477 6 7 6C7.5523 6 8 6.4477 8 7ZM12 7C12 7.5523 11.5523 8 11 8C10.4477 8 10 7.5523 10 7C10 6.4477 10.4477 6 11 6C11.5523 6 12 6.4477 12 7ZM16 7C16 7.5523 15.5523 8 15 8C14.4477 8 14 7.5523 14 7C14 6.4477 14.4477 6 15 6C15.5523 6 16 6.4477 16 7Z\" fill=\"currentColor\" stroke=\"none\"/></svg>","arrow-left":"<svg viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"butt\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path d=\"M20 12L5.2698 12M12.1711 4.7008L5 12L12.1711 19.2992\"/></svg>","audio-lines":"<svg viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"butt\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path d=\"M8 5L8 19M16 6L16 18\" stroke-opacity=\"0.4\"/><path d=\"M4 9L4 15M12 2L12 22M20 9L20 15\"/></svg>","binary":"<svg viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"butt\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path d=\"M17 10L17 3L15 3L14 3M14 10L15 10L19 10L20 10M7 21L7 14L5 14L4 14M4 21L5 21L9 21L10 21M4 6C4 4.3431 5.3431 3 7 3C8.6569 3 10 4.3431 10 6L10 7C10 8.6569 8.6569 10 7 10C5.3431 10 4 8.6569 4 7ZM14 17C14 15.3431 15.3431 14 17 14C18.6569 14 20 15.3431 20 17L20 18C20 19.6569 18.6569 21 17 21C15.3431 21 14 19.6569 14 18Z\"/></svg>","book-open":"<svg viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"butt\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path d=\"M2 3L8 3C9.5738 3 11.0557 3.741 12 5C12.9443 3.741 14.4262 3 16 3L22 3C22.5523 3 23 3.4477 23 4L23 17C23 17.5523 22.5523 18 22 18L15 18C13.8954 18 13 18.8954 13 20C13 20.5523 12.5523 21 12 21C11.4477 21 11 20.5523 11 20C11 18.8954 10.1046 18 9 18L2 18C1.4477 18 1 17.5523 1 17L1 4C1 3.4477 1.4477 3 2 3Z\" fill=\"currentColor\" fill-opacity=\"0.4\" stroke=\"none\"/><path d=\"M2 4L8 4C10.2091 4 12 5.7909 12 8C12 5.7909 13.7909 4 16 4L22 4L22 17L15 17C13.3431 17 12 18.3431 12 20C12 18.3431 10.6569 17 9 17L2 17L2 4ZM12 8L12 20\" fill=\"none\"/></svg>","bot":"<svg viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"butt\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path d=\"M4 7L20 7C20.5523 7 21 7.4477 21 8L21 21C21 21.5523 20.5523 22 20 22L4 22C3.4477 22 3 21.5523 3 21L3 8C3 7.4477 3.4477 7 4 7Z\" fill=\"currentColor\" fill-opacity=\"0.4\" stroke=\"none\"/><path d=\"M4 8L20 8L20 21L4 21L4 8ZM12 8L12 3.5M1 14.5L4 14.5M23 14.5L20 14.5M9 11L9 14M15 11L15 14M8 17L16 17\" fill=\"none\"/><path d=\"M13.5 3.5C13.5 4.3284 12.8284 5 12 5C11.1716 5 10.5 4.3284 10.5 3.5C10.5 2.6716 11.1716 2 12 2C12.8284 2 13.5 2.6716 13.5 3.5Z\" fill=\"currentColor\" stroke=\"none\"/></svg>","braces":"<svg viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"butt\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path d=\"M9 2L6 2L6 10L4 12L6 14L6 22L9 22M15 2L18 2L18 10L20 12L18 14L18 22L15 22\" fill=\"none\"/></svg>","briefcase":"<svg viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"butt\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path d=\"M2 5.5L22 5.5C22.5523 5.5 23 5.9477 23 6.5L23 21C23 21.5523 22.5523 22 22 22L2 22C1.4477 22 1 21.5523 1 21L1 6.5C1 5.9477 1.4477 5.5 2 5.5Z\" fill=\"currentColor\" fill-opacity=\"0.4\" stroke=\"none\"/><path d=\"M8.25 6.5L8.25 3L15.75 3L15.75 6.5M2 10.5C6 12.75 18 12.75 22 10.5M9.5 12.1132L9.5 15.5L14.5 15.5L14.5 12.1132M2 6.5L22 6.5L22 21L2 21L2 6.5Z\"/></svg>","calculator":"<svg viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"butt\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path d=\"M4 1L20 1C20.5523 1 21 1.4477 21 2L21 22C21 22.5523 20.5523 23 20 23L4 23C3.4477 23 3 22.5523 3 22L3 2C3 1.4477 3.4477 1 4 1Z\" fill=\"currentColor\" fill-opacity=\"0.4\" stroke=\"none\"/><path d=\"M4 2L20 2L20 22L4 22L4 2ZM4 6L20 6M11 18L17 18\" fill=\"none\"/><path d=\"M9 10C9 10.5523 8.5523 11 8 11C7.4477 11 7 10.5523 7 10C7 9.4477 7.4477 9 8 9C8.5523 9 9 9.4477 9 10ZM13 10C13 10.5523 12.5523 11 12 11C11.4477 11 11 10.5523 11 10C11 9.4477 11.4477 9 12 9C12.5523 9 13 9.4477 13 10ZM17 10C17 10.5523 16.5523 11 16 11C15.4477 11 15 10.5523 15 10C15 9.4477 15.4477 9 16 9C16.5523 9 17 9.4477 17 10ZM9 14C9 14.5523 8.5523 15 8 15C7.4477 15 7 14.5523 7 14C7 13.4477 7.4477 13 8 13C8.5523 13 9 13.4477 9 14ZM13 14C13 14.5523 12.5523 15 12 15C11.4477 15 11 14.5523 11 14C11 13.4477 11.4477 13 12 13C12.5523 13 13 13.4477 13 14ZM17 14C17 14.5523 16.5523 15 16 15C15.4477 15 15 14.5523 15 14C15 13.4477 15.4477 13 16 13C16.5523 13 17 13.4477 17 14ZM9 18C9 18.5523 8.5523 19 8 19C7.4477 19 7 18.5523 7 18C7 17.4477 7.4477 17 8 17C8.5523 17 9 17.4477 9 18Z\" fill=\"currentColor\" stroke=\"none\"/></svg>","calendar":"<svg viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"butt\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path d=\"M3 4L21 4C21.5523 4 22 4.4477 22 5L22 21C22 21.5523 21.5523 22 21 22L3 22C2.4477 22 2 21.5523 2 21L2 5C2 4.4477 2.4477 4 3 4Z\" fill=\"currentColor\" fill-opacity=\"0.4\" stroke=\"none\"/><path d=\"M3 5L21 5L21 21L3 21L3 5ZM6 11L18 11M8 2L8 8M16 2L16 8\"/></svg>","camera":"<svg viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"butt\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path d=\"M2 5L7 5L8.2001 3.4C8.389 3.1482 8.6854 3 9.0001 3L14.9999 3C15.3146 3 15.611 3.1482 15.7999 3.4L17 5L22 5C22.5523 5 23 5.4477 23 6L23 20C23 20.5523 22.5523 21 22 21L2 21C1.4477 21 1 20.5523 1 20L1 6C1 5.4477 1.4477 5 2 5Z\" fill=\"currentColor\" fill-opacity=\"0.4\" stroke=\"none\"/><path d=\"M2 6L7.5 6L9.0001 4L14.9999 4L16.5 6L22 6L22 20L2 20L2 6ZM15 13C15 14.6569 13.6569 16 12 16C10.3431 16 9 14.6569 9 13C9 11.3431 10.3431 10 12 10C13.6569 10 15 11.3431 15 13Z\"/></svg>","case-upper":"<svg viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"butt\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path d=\"M1.93 18.63L7.002 6L12.074 18.63M4.19 13H9.813\" stroke-opacity=\"0.4\"/><path d=\"M15.945 18.67L19.002 10L22.059 18.67M16.886 16H21.118\"/></svg>","chart-column":"<svg viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"butt\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path d=\"M3 2L3 21L22 21\" stroke-opacity=\"0.4\"/><path d=\"M8 18L8 7M13 18L13 10M18 18L18 4\"/></svg>","chart-line":"<svg viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"butt\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path d=\"M3 2L3 21L22 21\" stroke-opacity=\"0.4\"/><path d=\"M6.7486 17.6286L9 12L19 11L21.0513 4.846\"/></svg>","chef-hat":"<svg viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"butt\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path d=\"M5 17L5 12.7002C3.9788 12.3543 3.0839 11.7673 2.4002 11.0211C1.5427 10.0851 1 8.8763 1 7.5714C1 5.9781 1.6772 4.5565 2.7696 3.5422C3.8598 2.5299 5.3548 1.9286 7 1.9286C7.4978 1.9286 7.9487 1.9832 8.3842 2.0935C9.3538 1.3921 10.6185 1 12 1C13.3815 1 14.6462 1.3921 15.6158 2.0935C16.0513 1.9832 16.5022 1.9286 17 1.9286C18.6452 1.9286 20.1402 2.5299 21.2304 3.5422C22.3228 4.5565 23 5.9781 23 7.5714C23 8.8763 22.4573 10.0851 21.5998 11.0211C20.9161 11.7673 20.0212 12.3543 19 12.7002L19 17L19 22C19 22.5523 18.5523 23 18 23L6 23C5.4477 23 5 22.5523 5 22Z\" fill=\"currentColor\" fill-opacity=\"0.4\" stroke=\"none\"/><path d=\"M6 18.5L6 11.9357C3.7 11.4714 2 9.6143 2 7.5714C2 4.9714 4.2 2.9286 7 2.9286C7.6 2.9286 8.1 3.0214 8.6 3.2071C9.4 2.4643 10.6 2 12 2C13.4 2 14.6 2.4643 15.4 3.2071C15.9 3.0214 16.4 2.9286 17 2.9286C19.8 2.9286 22 4.9714 22 7.5714C22 9.6143 20.3 11.4714 18 11.9357L18 18.5M6 17L18 17L18 22L6 22Z\"/></svg>","circle-question":"<svg viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"butt\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path d=\"M12 1C17.937 1 23 6.0629 23 12C23 17.937 17.937 23 12 23C6.0629 23 1 17.937 1 12C1 6.0629 6.0629 1 12 1Z\" fill=\"currentColor\" fill-opacity=\"0.4\" stroke=\"none\"/><path d=\"M12 2C17.5228 2 22 6.4771 22 12C22 17.5228 17.5228 22 12 22C6.4771 22 2 17.5228 2 12C2 6.4771 6.4771 2 12 2Z\"/><path d=\"M9.6 10.4L9.6 9.4C9.6 8.0745 10.6745 7 12 7C13.3255 7 14.4 8.0745 14.4 9.4C14.4 10.3689 13.8174 11.2427 12.9231 11.6154C12.3641 11.8483 12 12.3944 12 13L12 14\"/><path d=\"M13 17C13 17.5523 12.5523 18 12 18C11.4477 18 11 17.5523 11 17C11 16.4477 11.4477 16 12 16C12.5523 16 13 16.4477 13 17Z\" fill=\"currentColor\" stroke=\"none\"/></svg>","clapperboard":"<svg viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"butt\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path d=\"M22 8L22 21C22 21.5523 21.5523 22 21 22L3 22C2.4477 22 2 21.5523 2 21L2 8Z\" fill=\"currentColor\" fill-opacity=\"0.4\" stroke=\"none\"/><path d=\"M3 3L21 3L21 21L3 21ZM3 8L21 8M6.5 8L8.5 3M11 8L13 3M15.5 8L17.5 3\"/></svg>","clock":"<svg viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"butt\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path d=\"M12 1C17.937 1 23 6.0629 23 12C23 17.937 17.937 23 12 23C6.0629 23 1 17.937 1 12C1 6.0629 6.0629 1 12 1Z\" fill=\"currentColor\" fill-opacity=\"0.4\" stroke=\"none\"/><path d=\"M12 5L12 12L18 12M12 2C17.5228 2 22 6.4771 22 12C22 17.5228 17.5228 22 12 22C6.4771 22 2 17.5228 2 12C2 6.4771 6.4771 2 12 2Z\"/></svg>","code":"<svg viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"butt\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path d=\"M8.2993 4.6508L2 12L8.2993 19.3492\" stroke-opacity=\"0.4\"/><path d=\"M15.7007 4.6508L22 12L15.7007 19.3492\"/></svg>","compress":"<svg viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"butt\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path d=\"M8 9C8 8.4477 8.4477 8 9 8L15 8C15.5523 8 16 8.4477 16 9L16 15C16 15.5523 15.5523 16 15 16L9 16C8.4477 16 8 15.5523 8 15L8 9Z\" fill=\"currentColor\" fill-opacity=\"0.4\" stroke=\"none\"/><path d=\"M9 9L15 9L15 15L9 15L9 9ZM8.7071 1.7071L12 5L15.2929 1.7071M8.7071 22.2929L12 19L15.2929 22.2929M1.7071 8.7071L5 12L1.7071 15.2929M22.2929 8.7071L19 12L22.2929 15.2929\"/></svg>","cpu":"<svg viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"butt\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path d=\"M4 3L20 3C20.5523 3 21 3.4477 21 4L21 20C21 20.5523 20.5523 21 20 21L4 21C3.4477 21 3 20.5523 3 20L3 4C3 3.4477 3.4477 3 4 3Z\" fill=\"currentColor\" fill-opacity=\"0.4\" stroke=\"none\"/><path d=\"M4 4L20 4L20 20L4 20L4 4ZM8 8L16 8L16 16L8 16L8 8ZM9 4L9 1M9 20L9 23M4 9L1 9M20 9L23 9M15 4L15 1M15 20L15 23M4 15L1 15M20 15L23 15\" fill=\"none\"/></svg>","crop":"<svg viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"butt\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path d=\"M7 5H18C18.552 5 19 5.45 19 6V17H23V19H19V23H17V19H6C5.448 19 5 18.55 5 18V7H1V5H5V1H7V5Z\" fill=\"currentColor\" fill-opacity=\"0.4\" stroke=\"none\"/><path d=\"M6 1V18H23M18 23V6H1\"/></svg>","eighth-note":"<svg viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"butt\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path d=\"M13 18C13 20.0711 11.0711 22 9 22C6.9289 22 5 20.0711 5 18C5 15.9289 6.9289 14 9 14C11.0711 14 13 15.9289 13 18Z\" fill=\"currentColor\" fill-opacity=\"0.4\" stroke=\"none\"/><path d=\"M12 18C12 19.6569 10.6569 21 9 21C7.3431 21 6 19.6569 6 18C6 16.3431 7.3431 15 9 15C10.6569 15 12 16.3431 12 18ZM12 18L12 4C12 3.4477 12.4477 3 13 3C13.2652 3 13.5196 3.1054 13.7071 3.2929L18 7.5858L18 12\"/></svg>","eraser":"<svg viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"butt\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path d=\"M13.4853 20L23 20L23 22L7.071 22C6.8058 22 6.5514 21.8946 6.3639 21.7071L1.2928 16.6361C1.1053 16.4486 1 16.1942 1 15.929C1 15.6638 1.1053 15.4094 1.2928 15.2219L14.2219 2.2928C14.4094 2.1053 14.6638 2 14.929 2C15.1942 2 15.4486 2.1053 15.6361 2.2928L22.7072 9.3639C22.8947 9.5514 23 9.8058 23 10.071C23 10.3362 22.8947 10.5906 22.7072 10.7781L13.4853 20Z\" fill=\"currentColor\" fill-opacity=\"0.4\" stroke=\"none\"/><path d=\"M14.929 3L22 10.071L11.0711 21L7.071 21L2 15.929L14.929 3ZM8 9.9289L15.0711 17M9.071 21L23 21\" fill=\"none\"/></svg>","ethernet-port":"<svg viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"butt\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path d=\"M12 2L22 2C22.5523 2 23 2.4477 23 3L23 13C23 13.5523 22.5523 14 22 14L19 14L19 17C19 17.5523 18.5523 18 18 18L16 18L16 21C16 21.5523 15.5523 22 15 22L9 22C8.4477 22 8 21.5523 8 21L8 18L6 18C5.4477 18 5 17.5523 5 17L5 14L2 14C1.4477 14 1 13.5523 1 13L1 3C1 2.4477 1.4477 2 2 2Z\" fill=\"currentColor\" fill-opacity=\"0.4\" stroke=\"none\"/><path d=\"M2 3L22 3L22 13L18 13L18 17L15 17L15 21L9 21L9 17L6 17L6 13L2 13ZM6 3L6 8M10 3L10 8M14 3L14 8M18 3L18 8\"/></svg>","file-check":"<svg viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"butt\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path d=\"M14.707 1.293L20.7071 7.2929C20.8946 7.4805 21 7.7348 21 8.0001L21 12C21 12.5523 20.5523 13 20 13L11 13L11 22C11 22.5523 10.5523 23 10 23L4 23C3.4477 23 3 22.5523 3 22L3 2C3 1.4477 3.4477 1 4 1L14 1C14.2652 1 14.5195 1.1054 14.707 1.293Z\" fill=\"currentColor\" fill-opacity=\"0.4\" stroke=\"none\"/><path d=\"M11 22L4 22L4 2L14 2L20 8L20 13M14 2L14 8L20 8M13.7071 18.7071L16 21L20.2929 16.7071\"/></svg>","file-code":"<svg viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"butt\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path d=\"M14 1C14.2652 1 14.5196 1.1054 14.7071 1.2929L20.7071 7.2929C20.8946 7.4804 21 7.7348 21 8L21 22C21 22.5523 20.5523 23 20 23L4 23C3.4477 23 3 22.5523 3 22L3 2C3 1.4477 3.4477 1 4 1L14 1Z\" fill=\"currentColor\" fill-opacity=\"0.4\" stroke=\"none\"/><path d=\"M14 2L4 2L4 22L20 22L20 8L14 2ZM14 2L14 8L20 8M10.2969 11.5547L8 15L10.2969 18.4453M13.7031 11.5547L16 15L13.7031 18.4453\" fill=\"none\"/></svg>","file-csv":"<svg viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"butt\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path d=\"M14 1C14.2652 1 14.5196 1.1054 14.7071 1.2929L20.7071 7.2929C20.8946 7.4804 21 7.7348 21 8L21 12L3 12L3 2C3 1.4477 3.4477 1 4 1L14 1Z\" fill=\"currentColor\" fill-opacity=\"0.4\" stroke=\"none\"/><path d=\"M4 12L4 2L14 2L20 8L20 12M14 2L14 8L20 8\"/><path d=\"M6.4313 16.3894L6.326 16.2068C5.8925 15.455 5.0081 15.0884 4.1701 15.313C3.332 15.5377 2.7495 16.2976 2.75 17.1655L2.75 20.3321C2.7495 21.2 3.332 21.9599 4.1701 22.1846C5.0081 22.4093 5.8925 22.0426 6.326 21.2908L6.4313 21.1082M13.9603 16.6668L13.9128 16.5318C13.6259 15.7158 12.8591 15.2488 11.9973 15.2488C10.9436 15.2488 10.0809 16.0658 10.0809 17.1158C10.0809 19.5658 13.9128 17.9318 13.9128 20.3818C13.9128 21.4318 13.051 22.2488 11.9973 22.2488C11.1346 22.2488 10.3678 21.7818 10.0809 20.9658L10.0334 20.8308M17.3812 15.1333L19.3289 22.2488L21.2766 15.1333\" stroke-width=\"1.5\"/></svg>","file-doc":"<svg viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"butt\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path d=\"M14 1C14.2652 1 14.5196 1.1054 14.7071 1.2929L20.7071 7.2929C20.8946 7.4804 21 7.7348 21 8L21 12L3 12L3 2C3 1.4477 3.4477 1 4 1L14 1Z\" fill=\"currentColor\" fill-opacity=\"0.4\" stroke=\"none\"/><path d=\"M4 12L4 2L14 2L20 8L20 12M14 2L14 8L20 8\"/><path d=\"M2.75 15.2488L4.693 15.2488C5.7661 15.2488 6.6361 16.1069 6.6361 17.1655L6.6361 20.3321C6.6361 21.3907 5.7661 22.2488 4.693 22.2488L2.75 22.2488ZM12.1269 15.2488C13.2 15.2488 14.07 16.1069 14.07 17.1655L14.07 20.3321C14.07 21.3907 13.2 22.2488 12.1269 22.2488C11.0538 22.2488 10.1839 21.3907 10.1839 20.3321L10.1839 17.1655C10.1839 16.1069 11.0538 15.2488 12.1269 15.2488ZM21.3526 16.3908L21.245 16.2068C20.8055 15.455 19.9086 15.0884 19.0588 15.313C18.209 15.5377 17.6183 16.2976 17.6188 17.1655L17.6188 20.3321C17.6183 21.2 18.209 21.9599 19.0588 22.1846C19.9086 22.4093 20.8055 22.0426 21.245 21.2908L21.3526 21.1068\" stroke-width=\"1.5\"/></svg>","file-gif":"<svg viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"butt\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path d=\"M14 1C14.2652 1 14.5196 1.1054 14.7071 1.2929L20.7071 7.2929C20.8946 7.4804 21 7.7348 21 8L21 12L3 12L3 2C3 1.4477 3.4477 1 4 1L14 1Z\" fill=\"currentColor\" fill-opacity=\"0.4\" stroke=\"none\"/><path d=\"M4 12L4 2L14 2L20 8L20 12M14 2L14 8L20 8\"/><path d=\"M8.3545 16.3707L8.249 16.188C7.8248 15.4529 6.9598 15.0944 6.14 15.314C5.3202 15.5335 4.7501 16.2763 4.75 17.125L4.75 20.375C4.75 21.4105 5.5895 22.25 6.625 22.25C7.6605 22.25 8.5 21.4105 8.5 20.375L8.5 19.1L6.6 19.1M12 14.5L12 23M20 15.25L15.5 15.25L15.5 23M15.5 18.75L19.25 18.75\" stroke-width=\"1.5\"/></svg>","file-html":"<svg viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"butt\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path d=\"M14 1C14.2652 1 14.5196 1.1054 14.7071 1.2929L20.7071 7.2929C20.8946 7.4804 21 7.7348 21 8L21 12L3 12L3 2C3 1.4477 3.4477 1 4 1L14 1Z\" fill=\"currentColor\" fill-opacity=\"0.4\" stroke=\"none\"/><path d=\"M4 12L4 2L14 2L20 8L20 12M14 2L14 8L20 8\"/><path d=\"M7.5029 15.141L4.75 18.8469L7.5029 22.5528M16.4971 15.141L19.25 18.8469L16.4971 22.5528M10.9661 22.4654L13.0339 15.2284\" stroke-width=\"1.5\"/></svg>","file-image":"<svg viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"butt\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path d=\"M14 1C14.2652 1 14.5196 1.1054 14.7071 1.2929L20.7071 7.2929C20.8946 7.4804 21 7.7348 21 8L21 22C21 22.5523 20.5523 23 20 23L4 23C3.4477 23 3 22.5523 3 22L3 2C3 1.4477 3.4477 1 4 1L14 1Z\" fill=\"currentColor\" fill-opacity=\"0.4\" stroke=\"none\"/><path d=\"M14 2L4 2L4 22L20 22L20 8L14 2ZM14 2L14 8L20 8M4 18L9.9999 12.0001L20 17\"/><path d=\"M10.5 7C10.5 7.8284 9.8284 8.5 9 8.5C8.1716 8.5 7.5 7.8284 7.5 7C7.5 6.1716 8.1716 5.5 9 5.5C9.8284 5.5 10.5 6.1716 10.5 7Z\" fill=\"currentColor\" stroke=\"none\"/></svg>","file-json":"<svg viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"butt\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path d=\"M14 1C14.2652 1 14.5196 1.1054 14.7071 1.2929L20.7071 7.2929C20.8946 7.4804 21 7.7348 21 8L21 12L3 12L3 2C3 1.4477 3.4477 1 4 1L14 1Z\" fill=\"currentColor\" fill-opacity=\"0.4\" stroke=\"none\"/><path d=\"M4 12L4 2L14 2L20 8L20 12M14 2L14 8L20 8\"/><path d=\"M8.75 15.2498L8 15.2499C7 15.2499 6.5 15.7499 6.5 16.4999L6.5 17.7499C6.5 18.2999 5.75 18.7499 4.75 18.7499C5.75 18.7499 6.5 19.1999 6.5 19.7499L6.5 20.9999C6.5 21.7499 7 22.2499 8 22.2499L8.75 22.25M15.25 15.2498L16 15.2499C17 15.2499 17.5 15.7499 17.5 16.4999L17.5 17.7499C17.5 18.2999 18.25 18.7499 19.25 18.7499C18.25 18.7499 17.5 19.1999 17.5 19.7499L17.5 20.9999C17.5 21.7499 17 22.2499 16 22.2499L15.25 22.25\" stroke-width=\"1.5\"/></svg>","file-key":"<svg viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"butt\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path d=\"M14 1C14.2652 1 14.5196 1.1054 14.7071 1.2929L20.7071 7.2929C20.8946 7.4804 21 7.7348 21 8L21 12L3 12L3 2C3 1.4477 3.4477 1 4 1L14 1Z\" fill=\"currentColor\" fill-opacity=\"0.4\" stroke=\"none\"/><path d=\"M4 12L4 2L14 2L20 8L20 12M14 2L14 8L20 8\"/><path d=\"M2.75 14.5L2.75 23M6.775 15.0317L2.75 19.59M4.1854 17.8726L6.6794 22.4274M14.6631 15.25L10.0809 15.25L10.0809 22.25L14.6631 22.25M10.0809 18.75L13.897 18.75M17.3156 15.0726L19.3289 18.75L21.3421 15.0726M19.3289 18.75L19.3289 23\" stroke-width=\"1.5\"/></svg>","file-md":"<svg viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"butt\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path d=\"M14 1C14.2652 1 14.5196 1.1054 14.7071 1.2929L20.7071 7.2929C20.8946 7.4804 21 7.7348 21 8L21 12L3 12L3 2C3 1.4477 3.4477 1 4 1L14 1Z\" fill=\"currentColor\" fill-opacity=\"0.4\" stroke=\"none\"/><path d=\"M4 12L4 2L14 2L20 8L20 12M14 2L14 8L20 8\"/><path d=\"M5.75 23L5.75 15.25L8.25 19.59L10.75 15.25L10.75 23M14.25 15.25L16.25 15.25C17.3546 15.25 18.25 16.1454 18.25 17.25L18.25 20.25C18.25 21.3546 17.3546 22.25 16.25 22.25L14.25 22.25Z\" stroke-width=\"1.5\"/></svg>","file-pdf":"<svg viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"butt\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path d=\"M14 1C14.2652 1 14.5196 1.1054 14.7071 1.2929L20.7071 7.2929C20.8946 7.4804 21 7.7348 21 8L21 12L3 12L3 2C3 1.4477 3.4477 1 4 1L14 1Z\" fill=\"currentColor\" fill-opacity=\"0.4\" stroke=\"none\"/><path d=\"M4 12L4 2L14 2L20 8L20 12M14 2L14 8L20 8\"/><path d=\"M2.75 23L2.75 15.25L4.553 15.25C5.6741 15.25 6.5829 16.1589 6.5829 17.28C6.5829 18.4011 5.6741 19.31 4.553 19.31L2.75 19.31M10.0829 15.25L11.9995 15.25C13.058 15.25 13.9161 16.1081 13.9161 17.1667L13.9161 20.3333C13.9161 21.3919 13.058 22.25 11.9995 22.25L10.0829 22.25ZM22 15.25L17.4167 15.25L17.4167 23M17.4167 18.75L21.2337 18.75\" stroke-width=\"1.5\"/></svg>","file-search":"<svg viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"butt\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path d=\"M14.707 1.293L20.7071 7.2929C20.8946 7.4805 21 7.7348 21 8.0001L21 12C21 12.5523 20.5523 13 20 13L11 13L11 22C11 22.5523 10.5523 23 10 23L4 23C3.4477 23 3 22.5523 3 22L3 2C3 1.4477 3.4477 1 4 1L14 1C14.2652 1 14.5195 1.1054 14.707 1.293Z\" fill=\"currentColor\" fill-opacity=\"0.4\" stroke=\"none\"/><path d=\"M11 22L4 22L4 2L14 2L20 8L20 13M14 2L14 8L20 8M19 18.5C19 19.8807 17.8807 21 16.5 21C15.1193 21 14 19.8807 14 18.5C14 17.1193 15.1193 16 16.5 16C17.8807 16 19 17.1193 19 18.5ZM18.2678 20.2678L20.2929 22.2929\"/></svg>","file-spreadsheet":"<svg viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"butt\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path d=\"M14 1C14.2652 1 14.5196 1.1054 14.7071 1.2929L20.7071 7.2929C20.8946 7.4804 21 7.7348 21 8L21 22C21 22.5523 20.5523 23 20 23L4 23C3.4477 23 3 22.5523 3 22L3 2C3 1.4477 3.4477 1 4 1L14 1Z\" fill=\"currentColor\" fill-opacity=\"0.4\" stroke=\"none\"/><path d=\"M14 2L4 2L4 22L20 22L20 8L14 2ZM14 2L14 8L20 8M7 12L11 12M13 12L17 12M7 16L11 16M13 16L17 16\"/></svg>","file-svg":"<svg viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"butt\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path d=\"M14 1C14.2652 1 14.5196 1.1054 14.7071 1.2929L20.7071 7.2929C20.8946 7.4804 21 7.7348 21 8L21 12L3 12L3 2C3 1.4477 3.4477 1 4 1L14 1Z\" fill=\"currentColor\" fill-opacity=\"0.4\" stroke=\"none\"/><path d=\"M4 12L4 2L14 2L20 8L20 12M14 2L14 8L20 8\"/><path d=\"M6.6344 16.668L6.5869 16.533C6.3 15.717 5.5332 15.25 4.6714 15.25C3.6168 15.25 2.755 16.067 2.755 17.117C2.755 19.567 6.5869 17.933 6.5869 20.383C6.5869 21.433 5.7251 22.25 4.6714 22.25C3.8087 22.25 3.0429 21.783 2.755 20.967L2.7072 20.8317M10.0543 15.1345L12.002 22.25L13.9497 15.1345M21.099 16.3906L20.9937 16.208C20.5603 15.4562 19.6759 15.0896 18.8379 15.3142C17.9998 15.5389 17.4173 16.2988 17.4178 17.1667L17.4178 20.3333C17.4178 21.3919 18.2756 22.25 19.3339 22.25C20.3921 22.25 21.25 21.3919 21.25 20.3333L21.25 19.1L19.267 19.1\" stroke-width=\"1.5\"/></svg>","file-text":"<svg viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"butt\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path d=\"M14 1C14.2652 1 14.5196 1.1054 14.7071 1.2929L20.7071 7.2929C20.8946 7.4804 21 7.7348 21 8L21 22C21 22.5523 20.5523 23 20 23L4 23C3.4477 23 3 22.5523 3 22L3 2C3 1.4477 3.4477 1 4 1L14 1Z\" fill=\"currentColor\" fill-opacity=\"0.4\" stroke=\"none\"/><path d=\"M14 2L4 2L4 22L20 22L20 8L14 2ZM14 2L14 8L20 8M7 13L13 13M7 17L17 17\"/></svg>","files":"<svg viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"butt\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path d=\"M7 14.5L7 22C7 22.5523 7.4477 23 8 23L21 23C21.5523 23 22 22.5523 22 22L22 13C22 12.7348 21.8946 12.4804 21.7071 12.2929L15.7071 6.2929C15.5196 6.1054 15.2652 6 15 6L8 6C7.4477 6 7 6.4477 7 7Z\" fill=\"currentColor\" fill-opacity=\"0.4\" stroke=\"none\"/><path d=\"M16 4L16 2L3 2L3 17L5 17M15 7L8 7L8 22L21 22L21 13ZM15 7L15 13L21 13\"/></svg>","fingerprint-pattern":"<svg viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"butt\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path d=\"M4.2922 6.2471L4.9079 5.459C6.6135 3.2759 9.2296 2 12 2L13 2M20.9417 13.0067L20.8263 14C20.7091 15.0095 20.5327 16.0112 20.2982 17L20.0675 17.973M16.2613 8.1998L16.6359 9.127C16.8764 9.7222 17 10.3581 17 11C17 11.6677 16.9696 12.3351 16.9089 13L16.818 13.9959M12 10L12 11C12 15.0294 10.5687 18.9278 7.9615 22L7.662 22.3529\" stroke-opacity=\"0.4\"/><path d=\"M15.1042 2.4933L16 2.9377C18.7417 4.298 20.6042 6.9584 20.9443 10L21.0062 10.5538M3 11.0002L3 11C3 10.581 3.0293 10.1624 3.0876 9.7474L3.2268 8.7572M3.2776 19.7454L3.9443 19C5.9121 16.7999 7 13.9517 7 11C7 8.2386 9.2386 6 12 6C12.5833 6 13.162 6.1021 13.7101 6.3015L14.6498 6.6436M16.4387 16.0379L16.166 17C15.6706 18.7475 14.9607 20.427 14.0526 22L13.7639 22.5\"/></svg>","frame":"<svg viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"butt\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path d=\"M1 6L23 6M1 18L23 18M6 1L6 23M18 1L18 23\" fill=\"none\"/></svg>","gauge":"<svg viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"butt\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path d=\"M23 12C23 18.0751 18.0751 23 12 23C5.9249 23 1 18.0751 1 12C1 5.9249 5.9249 1 12 1C18.0751 1 23 5.9249 23 12Z\" fill=\"currentColor\" fill-opacity=\"0.4\" stroke=\"none\"/><path d=\"M22 12C22 17.5228 17.5228 22 12 22C6.4772 22 2 17.5228 2 12C2 6.4772 6.4772 2 12 2C17.5228 2 22 6.4772 22 12ZM12 12L12 6\"/><path d=\"M14 12C14 13.1046 13.1046 14 12 14C10.8954 14 10 13.1046 10 12C10 10.8954 10.8954 10 12 10C13.1046 10 14 10.8954 14 12ZM7 12C7 12.5523 6.5523 13 6 13C5.4477 13 5 12.5523 5 12C5 11.4477 5.4477 11 6 11C6.5523 11 7 11.4477 7 12ZM8.7574 7.7574C8.7574 8.3096 8.3096 8.7574 7.7574 8.7574C7.2051 8.7574 6.7574 8.3096 6.7574 7.7574C6.7574 7.2051 7.2051 6.7574 7.7574 6.7574C8.3096 6.7574 8.7574 7.2051 8.7574 7.7574ZM17.2426 7.7574C17.2426 8.3096 16.7949 8.7574 16.2426 8.7574C15.6904 8.7574 15.2426 8.3096 15.2426 7.7574C15.2426 7.2051 15.6904 6.7574 16.2426 6.7574C16.7949 6.7574 17.2426 7.2051 17.2426 7.7574ZM19 12C19 12.5523 18.5523 13 18 13C17.4477 13 17 12.5523 17 12C17 11.4477 17.4477 11 18 11C18.5523 11 19 11.4477 19 12Z\" fill=\"currentColor\" stroke=\"none\"/></svg>","globe":"<svg viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"butt\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path d=\"M23 12C23 17.937 17.937 23 12 23C6.0629 23 1 17.937 1 12C1 6.0629 6.0629 1 12 1C17.937 1 23 6.0629 23 12Z\" fill=\"currentColor\" fill-opacity=\"0.4\" stroke=\"none\"/><path d=\"M22 12C22 17.5228 17.5228 22 12 22C6.4771 22 2 17.5228 2 12C2 6.4771 6.4771 2 12 2C17.5228 2 22 6.4771 22 12ZM2 12L22 12M12 2C14.6667 5 16 8.5 16 12C16 15.5 14.6667 19 12 22C9.3333 19 8 15.5 8 12C8 8.5 9.3333 5 12 2Z\"/></svg>","graduation-cap":"<svg viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"butt\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path d=\"M12.3714 4.0715L22.3714 8.0715C22.751 8.2234 23 8.5911 23 9C23 9.4089 22.751 9.7766 22.3714 9.9285L12.3714 13.9285C12.2533 13.9757 12.1272 14 12 14C11.8728 14 11.7467 13.9757 11.6286 13.9285L1.6286 9.9285C1.249 9.7766 1 9.4089 1 9C1 8.5911 1.249 8.2234 1.6286 8.0715L11.6286 4.0715C11.7467 4.0243 11.8728 4 12 4C12.1272 4 12.2533 4.0243 12.3714 4.0715Z\" fill=\"currentColor\" fill-opacity=\"0.4\" stroke=\"none\"/><path d=\"M12 5L22 9L12 13L2 9L12 5ZM6 10.6L6 16.7901C7.6737 18.2165 9.8009 19 12 19C14.1991 19 16.3263 18.2165 18 16.7901L18 10.6M2 9L2 16\" fill=\"none\"/></svg>","hash":"<svg viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"butt\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path d=\"M2 8.5L22 8.5M2 15.5L22 15.5M7.4012 21.8896L9.5988 2.1104M14.4012 21.8896L16.5988 2.1104\"/></svg>","id-card":"<svg viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"butt\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path d=\"M2 3L22 3C22.5523 3 23 3.4477 23 4L23 20C23 20.5523 22.5523 21 22 21L2 21C1.4477 21 1 20.5523 1 20L1 4C1 3.4477 1.4477 3 2 3Z\" fill=\"currentColor\" fill-opacity=\"0.4\" stroke=\"none\"/><path d=\"M2 4L22 4L22 20L2 20L2 4ZM11 10C11 11.1046 10.1046 12 9 12C7.8954 12 7 11.1046 7 10C7 8.8954 7.8954 8 9 8C10.1046 8 11 8.8954 11 10ZM5 20C5 17.7909 6.7909 16 9 16C11.2091 16 13 17.7909 13 20M14 10L19 10M14 14L19 14\"/></svg>","image":"<svg viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"butt\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path d=\"M3 2L21 2C21.5523 2 22 2.4477 22 3L22 21C22 21.5523 21.5523 22 21 22L3 22C2.4477 22 2 21.5523 2 21L2 3C2 2.4477 2.4477 2 3 2Z\" fill=\"currentColor\" fill-opacity=\"0.4\" stroke=\"none\"/><path d=\"M3 3L21 3L21 21L3 21L3 3ZM3 18L9 12L13 16L17 13L21 17\"/><path d=\"M9.5 7.5C9.5 8.3284 8.8284 9 8 9C7.1716 9 6.5 8.3284 6.5 7.5C6.5 6.6716 7.1716 6 8 6C8.8284 6 9.5 6.6716 9.5 7.5Z\" fill=\"currentColor\" stroke=\"none\"/></svg>","key":"<svg viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"butt\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path d=\"M11 12C11 14.7614 8.7614 17 6 17C3.2386 17 1 14.7614 1 12C1 9.2386 3.2386 7 6 7C8.7614 7 11 9.2386 11 12Z\" fill=\"currentColor\" fill-opacity=\"0.4\" stroke=\"none\"/><path d=\"M10 12C10 14.2091 8.2091 16 6 16C3.7909 16 2 14.2091 2 12C2 9.7909 3.7909 8 6 8C8.2091 8 10 9.7909 10 12ZM10 12L23 12M17 12L17 17M21 12L21 17\" fill=\"none\"/></svg>","layers":"<svg viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"butt\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path d=\"M12.4819 1.1238L22.4819 6.6238C22.8015 6.7995 23 7.1353 23 7.5C23 7.8647 22.8015 8.2005 22.4819 8.3762L12.4819 13.8762C12.3343 13.9574 12.1685 14 12 14C11.8315 14 11.6657 13.9574 11.5181 13.8762L1.5181 8.3762C1.1985 8.2005 1 7.8647 1 7.5C1 7.1353 1.1985 6.7995 1.5181 6.6238L11.5181 1.1238C11.6657 1.0426 11.8315 1 12 1C12.1685 1 12.3343 1.0426 12.4819 1.1238Z\" fill=\"currentColor\" fill-opacity=\"0.4\" stroke=\"none\"/><path d=\"M12 2L22 7.5L12 13L2 7.5L12 2ZM1.4819 11.7151L12 17.5L22.5181 12.2849M1.4819 16.2151L12 22L22.5181 16.7849\" fill=\"none\"/></svg>","link":"<svg viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"butt\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path d=\"M8.4812 18.1454L8.1883 18.4383C7.5084 19.1181 6.5864 19.5 5.625 19.5C4.6636 19.5 3.7416 19.1181 3.0617 18.4383C2.3819 17.7584 2 16.8364 2 15.875C2 14.9136 2.3819 13.9916 3.0617 13.3117L8.1867 8.1867C8.8666 7.5069 9.7886 7.125 10.75 7.125C11.7114 7.125 12.6334 7.5069 13.3133 8.1867C13.9931 8.8666 14.375 9.7886 14.375 10.75C14.375 11.7114 13.9931 12.6334 13.3133 13.3133L13.0204 13.6062\" stroke-opacity=\"0.4\"/><path d=\"M15.5188 5.8546L15.8117 5.5617C16.4916 4.8819 17.4136 4.5 18.375 4.5C19.3364 4.5 20.2584 4.8819 20.9383 5.5617C21.6181 6.2416 22 7.1636 22 8.125C22 9.0864 21.6181 10.0084 20.9383 10.6883L15.8133 15.8133C15.1334 16.4931 14.2114 16.875 13.25 16.875C12.2886 16.875 11.3666 16.4931 10.6867 15.8133C10.0069 15.1334 9.625 14.2114 9.625 13.25C9.625 12.2886 10.0069 11.3666 10.6867 10.6867L10.9796 10.3938\"/></svg>","list":"<svg viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"butt\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path d=\"M7 5L22 5M7 12L22 12M7 19L22 19\" stroke-opacity=\"0.4\"/><path d=\"M5 5C5 5.8284 4.3284 6.5 3.5 6.5C2.6716 6.5 2 5.8284 2 5C2 4.1716 2.6716 3.5 3.5 3.5C4.3284 3.5 5 4.1716 5 5ZM5 12C5 12.8284 4.3284 13.5 3.5 13.5C2.6716 13.5 2 12.8284 2 12C2 11.1716 2.6716 10.5 3.5 10.5C4.3284 10.5 5 11.1716 5 12ZM5 19C5 19.8284 4.3284 20.5 3.5 20.5C2.6716 20.5 2 19.8284 2 19C2 18.1716 2.6716 17.5 3.5 17.5C4.3284 17.5 5 18.1716 5 19Z\" fill=\"currentColor\" stroke=\"none\"/></svg>","list-checks":"<svg viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"butt\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path d=\"M11 7L23 7M11 17L23 17\" fill=\"none\" stroke-opacity=\"0.4\"/><path d=\"M1.7071 6.7071L4 9L8.2929 4.7071M1.7071 16.7071L4 19L8.2929 14.7071\" fill=\"none\"/></svg>","locate-fixed":"<svg viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"butt\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path d=\"M19 12C19 15.866 15.866 19 12 19C8.134 19 5 15.866 5 12C5 8.134 8.134 5 12 5C15.866 5 19 8.134 19 12Z\" fill=\"currentColor\" fill-opacity=\"0.4\" stroke=\"none\"/><path d=\"M18 12C18 15.3137 15.3137 18 12 18C8.6863 18 6 15.3137 6 12C6 8.6863 8.6863 6 12 6C15.3137 6 18 8.6863 18 12ZM12 1L12 6M12 23L12 18M1 12L6 12M23 12L18 12\" fill=\"none\"/><path d=\"M13.5 12C13.5 12.8284 12.8284 13.5 12 13.5C11.1716 13.5 10.5 12.8284 10.5 12C10.5 11.1716 11.1716 10.5 12 10.5C12.8284 10.5 13.5 11.1716 13.5 12Z\" fill=\"currentColor\" stroke=\"none\"/></svg>","lock":"<svg viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"butt\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path d=\"M3 10C3 9.4477 3.4477 9 4 9L20 9C20.5523 9 21 9.4477 21 10L21 22C21 22.5523 20.5523 23 20 23L4 23C3.4477 23 3 22.5523 3 22L3 10Z\" fill=\"currentColor\" fill-opacity=\"0.4\" stroke=\"none\"/><path d=\"M7.5 10L7.5 6.5C7.5 4.0147 9.5147 2 12 2C14.4853 2 16.5 4.0147 16.5 6.5L16.5 10M4 10L4 22L20 22L20 10L4 10Z\"/><path d=\"M13.5 16C13.5 16.8284 12.8284 17.5 12 17.5C11.1716 17.5 10.5 16.8284 10.5 16C10.5 15.1716 11.1716 14.5 12 14.5C12.8284 14.5 13.5 15.1716 13.5 16Z\" fill=\"currentColor\" stroke=\"none\"/></svg>","mail":"<svg viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"butt\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path d=\"M2 3L22 3C22.5523 3 23 3.4477 23 4L23 20C23 20.5523 22.5523 21 22 21L2 21C1.4477 21 1 20.5523 1 20L1 4C1 3.4477 1.4477 3 2 3Z\" fill=\"currentColor\" fill-opacity=\"0.4\" stroke=\"none\"/><path d=\"M2 4L22 4L22 20L2 20L2 4ZM2 7L11.2929 11C11.7154 11.2817 12.2846 11.2817 12.7071 11L22 7\"/></svg>","map":"<svg viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"butt\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path d=\"M2.5528 5.1056L8.5528 2.1056C8.8343 1.9648 9.1657 1.9648 9.4472 2.1056L15 4.882L20.5528 2.1056C21.2177 1.7731 22 2.2566 22 3L22 18C22 18.3788 21.786 18.725 21.4472 18.8944L15.4472 21.8944C15.1657 22.0352 14.8343 22.0352 14.5528 21.8944L9 19.118L3.4472 21.8944C2.7823 22.2269 2 21.7434 2 21L2 6C2 5.6212 2.214 5.275 2.5528 5.1056Z\" fill=\"currentColor\" fill-opacity=\"0.4\" stroke=\"none\"/><path d=\"M3 6L9 3L15 6L21 3L21 18L15 21L9 18L3 21L3 6ZM9 3L9 18.4871M15 5.5129L15 21\"/></svg>","map-pin":"<svg viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"butt\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path d=\"M18.7081 16L12.7454 22.6667C12.3478 23.1111 11.6522 23.1111 11.2546 22.6667L5.2918 16C3.857 14.3958 3 12.1523 3 10C3 5.1675 7.1675 1 12 1C16.8325 1 21 5.1675 21 10C21 12.1523 20.143 14.3958 18.7081 16Z\" fill=\"currentColor\" fill-opacity=\"0.4\" stroke=\"none\"/><path d=\"M17.9628 15.3333L12 22L6.0372 15.3333C4.7253 13.8666 4 11.9678 4 10C4 5.5817 7.5817 2 12 2C16.4183 2 20 5.5817 20 10C20 11.9678 19.2747 13.8666 17.9628 15.3333ZM15 10C15 11.6569 13.6569 13 12 13C10.3431 13 9 11.6569 9 10C9 8.3431 10.3431 7 12 7C13.6569 7 15 8.3431 15 10Z\"/></svg>","menu":"<svg viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"butt\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path d=\"M3 6L21 6M3 12L21 12M3 18L21 18\"/></svg>","merge":"<svg viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"butt\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path d=\"M12 2V10.648M15.293 5.293L12 2L8.707 5.293M12 10.648C12 14.707 13.671 18.497 16.453 20.748L18 22L18.293 22.293M12 10.648C12 14.707 10.329 18.497 7.547 20.748L6 22L5.707 22.293\"/></svg>","messages-square":"<svg viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"butt\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path d=\"M12 9L21 9C21.5523 9 22 9.4477 22 10L22 21C22 21.5523 21.5523 22 21 22C20.7348 22 20.4804 21.8946 20.2929 21.7071L17.5858 19L12 19C11.4477 19 11 18.5523 11 18L11 10C11 9.4477 11.4477 9 12 9Z\" fill=\"currentColor\" fill-opacity=\"0.4\" stroke=\"none\"/><path d=\"M12 10L21 10L21 21L18 18L12 18L12 10ZM6.2929 12.7071L3 16L3 3L17 3\" fill=\"none\"/></svg>","monitor":"<svg viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"butt\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path d=\"M2 3L22 3C22.5523 3 23 3.4477 23 4L23 16C23 16.5523 22.5523 17 22 17L2 17C1.4477 17 1 16.5523 1 16L1 4C1 3.4477 1.4477 3 2 3Z\" fill=\"currentColor\" fill-opacity=\"0.4\" stroke=\"none\"/><path d=\"M2 4L22 4L22 16L2 16L2 4ZM12 16L12 20M7 20L17 20\"/></svg>","monitor-smartphone":"<svg viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"butt\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path d=\"M16 9L22 9C22.5523 9 23 9.4477 23 10L23 22C23 22.5523 22.5523 23 22 23L16 23C15.4477 23 15 22.5523 15 22L15 10C15 9.4477 15.4477 9 16 9Z\" fill=\"currentColor\" fill-opacity=\"0.4\" stroke=\"none\"/><path d=\"M13 14L2 14L2 2L18 2L18 7M10 14L10 18M7 18L13 18M16 10L22 10L22 22L16 22Z\"/></svg>","network":"<svg viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"butt\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path d=\"M18 2L6 2C5.4477 2 5 2.4477 5 3L5 12C5 12.5523 5.4477 13 6 13L18 13C18.5523 13 19 12.5523 19 12L19 3C19 2.4477 18.5523 2 18 2ZM14.8284 20.8284C15.5512 20.1057 16 19.0986 16 18C16 16.9014 15.5512 15.8943 14.8284 15.1716C14.1057 14.4488 13.0986 14 12 14C10.9014 14 9.8943 14.4488 9.1716 15.1716C8.4488 15.8943 8 16.9014 8 18C8 19.0986 8.4488 20.1057 9.1716 20.8284C9.8943 21.5512 10.9014 22 12 22C13.0986 22 14.1057 21.5512 14.8284 20.8284Z\" fill=\"currentColor\" fill-opacity=\"0.4\" stroke=\"none\"/><path d=\"M6 3L18 3L18 12L6 12ZM15 18C15 19.6569 13.6569 21 12 21C10.3431 21 9 19.6569 9 18C9 16.3431 10.3431 15 12 15C13.6569 15 15 16.3431 15 18ZM12 12L12 15M1 18L9 18M15 18L23 18\"/></svg>","newspaper":"<svg viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"butt\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path d=\"M8 2L21 2C21.5523 2 22 2.4477 22 3L22 21C22 21.5523 21.5523 22 21 22L3 22C2.4477 22 2 21.5523 2 21L2 9C2 8.4477 2.4477 8 3 8L7 8L7 3C7 2.4477 7.4477 2 8 2Z\" fill=\"currentColor\" fill-opacity=\"0.4\" stroke=\"none\"/><path d=\"M8 3L21 3L21 21L3 21L3 9L8 9L8 3ZM8 9L8 21M11 8L18 8M11 12L18 12M11 16L16 16\" fill=\"none\"/></svg>","package":"<svg viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"butt\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path d=\"M12.4362 1.1002L22.4362 5.9479C22.781 6.115 23 6.4645 23 6.8477L23 17.1523C23 17.5355 22.781 17.885 22.4362 18.0521L12.4362 22.8998C12.1607 23.0334 11.8393 23.0334 11.5638 22.8998L1.5638 18.0521C1.219 17.885 1 17.5355 1 17.1523L1 6.8477C1 6.4645 1.219 6.115 1.5638 5.9479L11.5638 1.1002C11.8393 0.9666 12.1607 0.9666 12.4362 1.1002Z\" fill=\"currentColor\" fill-opacity=\"0.4\" stroke=\"none\"/><path d=\"M2 6.8477L12 12M12 12L22 6.8477M12 12L12 22M7 4.4239L17 9.4239M12 2L22 6.8477L22 17.1523L12 22L2 17.1523L2 6.8477L12 2Z\"/></svg>","palette":"<svg viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"butt\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path d=\"M17.2993 21.6394C15.6757 22.532 13.8528 23 12 23C5.9249 23 1 18.0751 1 12C1 5.9249 5.9249 1 12 1C18.0751 1 23 5.9249 23 12C23 14.2528 21.1738 16.079 18.921 16.079C18.7165 16.079 18.5122 16.0636 18.31 16.033C18.2108 16.018 18.1107 16.0104 18.0104 16.0104C16.9058 16.0104 16.0104 16.9058 16.0104 18.0104C16.0104 18.8075 16.4838 19.5286 17.2152 19.8455C17.5809 20.004 17.8176 20.3645 17.8176 20.7631C17.8176 21.1278 17.6189 21.4636 17.2993 21.6394Z\" fill=\"currentColor\" fill-opacity=\"0.4\" stroke=\"none\"/><path d=\"M16.8176 20.7631C15.3415 21.5745 13.6844 22 12 22C6.4772 22 2 17.5228 2 12C2 6.4772 6.4772 2 12 2C17.5228 2 22 6.4772 22 12C22 13.7005 20.6215 15.079 18.921 15.079C18.7666 15.079 18.6124 15.0674 18.4598 15.0443C18.3111 15.0217 18.1608 15.0104 18.0104 15.0104C16.3536 15.0104 15.0104 16.3536 15.0104 18.0104C15.0104 19.2061 15.7204 20.2876 16.8176 20.7631Z\" fill=\"none\"/><path d=\"M11.6189 17.1683C11.6189 17.9967 10.9473 18.6683 10.1189 18.6683C9.2905 18.6683 8.6189 17.9967 8.6189 17.1683C8.6189 16.3399 9.2905 15.6683 10.1189 15.6683C10.9473 15.6683 11.6189 16.3399 11.6189 17.1683ZM8.1304 13.1904C8.1304 14.0188 7.4588 14.6904 6.6304 14.6904C5.8019 14.6904 5.1304 14.0188 5.1304 13.1904C5.1304 12.362 5.8019 11.6904 6.6304 11.6904C7.4588 11.6904 8.1304 12.362 8.1304 13.1904ZM9.6109 8.1109C9.6109 8.9393 8.9393 9.6109 8.1109 9.6109C7.2825 9.6109 6.6109 8.9393 6.6109 8.1109C6.6109 7.2825 7.2825 6.6109 8.1109 6.6109C8.9393 6.6109 9.6109 7.2825 9.6109 8.1109ZM14.6904 6.6304C14.6904 7.4588 14.0188 8.1304 13.1904 8.1304C12.362 8.1304 11.6904 7.4588 11.6904 6.6304C11.6904 5.8019 12.362 5.1304 13.1904 5.1304C14.0188 5.1304 14.6904 5.8019 14.6904 6.6304ZM18.6683 10.1189C18.6683 10.9473 17.9967 11.6189 17.1683 11.6189C16.3399 11.6189 15.6683 10.9473 15.6683 10.1189C15.6683 9.2905 16.3399 8.6189 17.1683 8.6189C17.9967 8.6189 18.6683 9.2905 18.6683 10.1189Z\" fill=\"currentColor\" stroke=\"none\"/></svg>","qr-code":"<svg viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"butt\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path d=\"M3 2L8 2C8.5523 2 9 2.4477 9 3L9 8C9 8.5523 8.5523 9 8 9L3 9C2.4477 9 2 8.5523 2 8L2 3C2 2.4477 2.4477 2 3 2ZM16 2L21 2C21.5523 2 22 2.4477 22 3L22 8C22 8.5523 21.5523 9 21 9L16 9C15.4477 9 15 8.5523 15 8L15 3C15 2.4477 15.4477 2 16 2ZM16 15L21 15C21.5523 15 22 15.4477 22 16L22 21C22 21.5523 21.5523 22 21 22L16 22C15.4477 22 15 21.5523 15 21L15 16C15 15.4477 15.4477 15 16 15Z\" fill=\"currentColor\" fill-opacity=\"0.4\" stroke=\"none\"/><path d=\"M3 3L8 3L8 8L3 8L3 3ZM16 3L21 3L21 8L16 8L16 3ZM16 16L21 16L21 21L16 21L16 16ZM12 6L12 12L18 12M12 22L12 16L6 16M9 12L2 12M3 15L3 22\" fill=\"none\"/><path d=\"M20 11L22 11L22 13L20 13L20 11ZM6 20L8 20L8 22L6 22L6 20ZM11 2L13 2L13 4L11 4L11 2Z\" fill=\"currentColor\" stroke=\"none\"/></svg>","route":"<svg viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"butt\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path d=\"M10 18C10 20.0711 8.0711 22 6 22C3.9289 22 2 20.0711 2 18C2 15.9289 3.9289 14 6 14C8.0711 14 10 15.9289 10 18Z\" fill=\"currentColor\" fill-opacity=\"0.4\" stroke=\"none\"/><path d=\"M9 18C9 19.6569 7.6569 21 6 21C4.3431 21 3 19.6569 3 18C3 16.3431 4.3431 15 6 15C7.6569 15 9 16.3431 9 18ZM9 18L18 18L18 3M14.7071 6.2929L18 3L21.2929 6.2929\"/></svg>","scaling":"<svg viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"butt\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path d=\"M6.5 13L10 13C10.5523 13 11 13.4477 11 14L11 21C11 21.5523 10.5523 22 10 22L3 22C2.4477 22 2 21.5523 2 21L2 14C2 13.4477 2.4477 13 3 13Z\" fill=\"currentColor\" fill-opacity=\"0.4\" stroke=\"none\"/><path d=\"M3 14L10 14L10 21L3 21ZM12.1212 11.8788L16.8243 7.1757M12 7L17 7L17 12\"/><path d=\"M3 7L3 3L7 3M9.5 3L14.5 3M17 3L21 3L21 7M21 9.5L21 14.5M21 17L21 21L17 21\" stroke-opacity=\"0.4\"/></svg>","search":"<svg viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"butt\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path d=\"M18 10C18 14.2802 14.2802 18 10 18C5.7198 18 2 14.2802 2 10C2 5.7198 5.7198 2 10 2C14.2802 2 18 5.7198 18 10Z\" fill=\"currentColor\" fill-opacity=\"0.4\" stroke=\"none\"/><path d=\"M17 10C17 13.866 13.866 17 10 17C6.134 17 3 13.866 3 10C3 6.134 6.134 3 10 3C13.866 3 17 6.134 17 10ZM14.9497 14.9497L21.2929 21.2929\"/></svg>","settings":"<svg viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"butt\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path d=\"M13.955 1C14.461 1 14.887 1.38 14.948 1.88L15.377 5.39L15.931 5.71L19.143 4.33C19.622 4.18 20.197 4.39 20.406 4.86L21.911 8.23C22.081 8.61 21.997 9.06 21.699 9.35L19.306 11.71V12.4L21.682 14.63C21.979 14.91 22.078 15.34 21.932 15.72L21.074 17.94C21.057 17.99 21.036 18.03 21.012 18.08C20.396 19.17 19.064 19.64 17.903 19.14L15.931 18.28L15.377 18.61L14.948 22.12C14.887 22.62 14.461 23 13.955 23H10.042C9.537 23 9.111 22.62 9.05 22.12L8.62 18.61L8.067 18.28L4.901 19.65C4.398 19.87 3.815 19.64 3.592 19.14L2.087 15.77C1.917 15.39 2.001 14.94 2.299 14.65L4.693 12.29V11.6L2.317 9.37C2.02 9.09 1.92 8.66 2.067 8.28L2.951 5.99C3.567 4.9 4.934 4.36 6.095 4.86L8.067 5.71L8.62 5.39L9.056 1.83C9.155 1.38 9.569 1 10.042 1H13.955Z\" fill=\"currentColor\" fill-opacity=\"0.4\" stroke=\"none\"/><path d=\"M10.042 2L9.553 6L8.138 6.83L5.698 5.78C5.016 5.49 4.227 5.76 3.857 6.41L3 8.64L5.693 11.16V12.71L3 15.36L4.505 18.73L8.138 17.17L9.553 18L10.042 22H13.955L14.445 18L15.859 17.16L18.3 18.22C18.982 18.51 19.771 18.24 20.141 17.59L20.998 15.36L18.306 12.84V11.29L20.998 8.64L19.493 5.27L15.859 6.84L14.445 6L13.955 2H10.042ZM12 9.5C13.381 9.5 14.5 10.619 14.5 12C14.5 13.381 13.381 14.5 12 14.5C10.619 14.5 9.5 13.381 9.5 12C9.5 10.619 10.619 9.5 12 9.5Z\"/></svg>","share-2":"<svg viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"butt\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path d=\"M11.5 5.0001L11.5 8.586C6.4414 9.2591 2.51 13.3228 2.0048 18.4009C2.0015 18.4338 1.9999 18.4668 1.9999 18.4999C1.9999 19.0522 2.4476 19.4999 2.9999 19.4999C3.2849 19.4999 3.5564 19.3783 3.7462 19.1655C5.7278 16.9438 8.5254 15.6202 11.5 15.497L11.5 18.9999C11.5 19.5522 11.9477 19.9999 12.5 19.9999C12.7319 19.9999 12.9567 19.9193 13.1357 19.7718L21.6356 12.7719C21.8663 12.582 21.9999 12.2988 21.9999 12C21.9999 11.7012 21.8663 11.418 21.6356 11.2281L13.1357 4.2282C12.9567 4.0807 12.7319 4.0001 12.5 4.0001C11.9477 4.0001 11.5 4.4478 11.5 5.0001Z\" fill=\"currentColor\" fill-opacity=\"0.4\" stroke=\"none\"/><path d=\"M12.5 5.0001L12.5 9.5001C7.5375 9.724 3.4917 13.5568 2.9999 18.4999C5.2767 15.9472 8.5347 14.4875 11.9552 14.4875C12.1369 14.4875 12.3185 14.4917 12.5 14.4999L12.5 18.9999L20.9999 12L12.5 5.0001Z\" fill=\"none\"/></svg>","shield":"<svg viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"butt\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path d=\"M21 5.3088L21 15.778C21 15.9994 20.9265 16.2146 20.7911 16.3897L19.4031 18.1846C18.148 19.8076 16.0328 21.7411 13.1746 22.7912C12.4168 23.0696 11.5831 23.0696 10.8253 22.7911C7.9672 21.7411 5.852 19.8076 4.5969 18.1846L3.2089 16.3895C3.0735 16.2143 3 15.9992 3 15.7778L3 5.3088C3 4.8021 3.379 4.3755 3.8821 4.3158L5.0646 4.1754C7.4767 3.8892 9.2001 2.7495 10.3279 1.6554C11.2285 0.7815 12.7715 0.7815 13.6721 1.6554C14.7999 2.7495 16.5233 3.8892 18.9353 4.1754L20.1179 4.3158C20.621 4.3755 21 4.8021 21 5.3088Z\" fill=\"currentColor\" fill-opacity=\"0.4\" stroke=\"none\"/><path d=\"M20 5.3088L20 15.778L18.612 17.5729C17.4097 19.1277 15.5033 20.8703 12.8298 21.8525C12.2945 22.0492 11.7055 22.0492 11.1702 21.8525C8.4967 20.8703 6.5903 19.1277 5.388 17.5729L4 15.7778L4 5.3088L5.1825 5.1684C7.8303 4.8543 9.8295 3.5322 11.0242 2.3731C11.537 1.8756 12.463 1.8756 12.9758 2.3731C14.1705 3.5322 16.1697 4.8543 18.8175 5.1684L20 5.3088Z\"/></svg>","shield-check":"<svg viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"butt\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path d=\"M21 5.3088L21 15.778C21 15.9994 20.9265 16.2146 20.7911 16.3897L19.4031 18.1846C18.148 19.8076 16.0328 21.7411 13.1746 22.7912C12.4168 23.0696 11.5831 23.0696 10.8253 22.7911C7.9672 21.7411 5.852 19.8076 4.5969 18.1846L3.2089 16.3895C3.0735 16.2143 3 15.9992 3 15.7778L3 5.3088C3 4.8021 3.379 4.3755 3.8821 4.3158L5.0646 4.1754C7.4767 3.8892 9.2001 2.7495 10.3279 1.6554C11.2285 0.7815 12.7715 0.7815 13.6721 1.6554C14.7999 2.7495 16.5233 3.8892 18.9353 4.1754L20.1179 4.3158C20.621 4.3755 21 4.8021 21 5.3088Z\" fill=\"currentColor\" fill-opacity=\"0.4\" stroke=\"none\"/><path d=\"M20 5.3088L20 15.778L18.612 17.5729C17.4097 19.1277 15.5033 20.8703 12.8298 21.8525C12.2945 22.0492 11.7055 22.0492 11.1702 21.8525C8.4967 20.8703 6.5903 19.1277 5.388 17.5729L4 15.7778L4 5.3088L5.1825 5.1684C7.8303 4.8543 9.8295 3.5322 11.0242 2.3731C11.537 1.8756 12.463 1.8756 12.9758 2.3731C14.1705 3.5322 16.1697 4.8543 18.8175 5.1684L20 5.3088ZM7.7016 11.6644L10.6667 15L16.2984 8.6644\"/></svg>","sparkles":"<svg viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"butt\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path d=\"M15.9028 8.4328L17.7302 12.2698L21.5672 14.0972C21.9154 14.263 22.1372 14.6143 22.1372 15C22.1372 15.3857 21.9154 15.737 21.5672 15.9028L17.7302 17.7302L15.9028 21.5672C15.737 21.9154 15.3857 22.1372 15 22.1372C14.6143 22.1372 14.263 21.9154 14.0972 21.5672L12.2698 17.7302L8.4328 15.9028C8.0846 15.737 7.8628 15.3857 7.8628 15C7.8628 14.6143 8.0846 14.263 8.4328 14.0972L12.2698 12.2698L14.0972 8.4328C14.263 8.0846 14.6143 7.8628 15 7.8628C15.3857 7.8628 15.737 8.0846 15.9028 8.4328ZM7.1262 2.3808L8.1884 4.3116L10.1192 5.3738C10.4387 5.5496 10.6372 5.8853 10.6372 6.25C10.6372 6.6147 10.4387 6.9504 10.1192 7.1262L8.1884 8.1884L7.1262 10.1192C6.9504 10.4387 6.6147 10.6372 6.25 10.6372C5.8853 10.6372 5.5496 10.4387 5.3738 10.1192L4.3116 8.1884L2.3808 7.1262C2.0613 6.9504 1.8628 6.6147 1.8628 6.25C1.8628 5.8853 2.0613 5.5496 2.3808 5.3738L4.3116 4.3116L5.3738 2.3808C5.5496 2.0613 5.8853 1.8628 6.25 1.8628C6.6147 1.8628 6.9504 2.0613 7.1262 2.3808Z\" fill=\"currentColor\" fill-opacity=\"0.4\" stroke=\"none\"/><path d=\"M15 8.8628L16.9799 13.0201L21.1372 15L16.9799 16.9799L15 21.1372L13.0201 16.9799L8.8628 15L13.0201 13.0201L15 8.8628ZM6.25 2.8628L7.4521 5.0479L9.6372 6.25L7.4521 7.4521L6.25 9.6372L5.0479 7.4521L2.8628 6.25L5.0479 5.0479L6.25 2.8628Z\" fill=\"none\"/></svg>","split":"<svg viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"butt\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path d=\"M12 22L12 13L6 13L6 3M12 13L18 13L18 3M2.7071 6.2929L6 3L9.2929 6.2929M14.7071 6.2929L18 3L21.2929 6.2929\" fill=\"none\"/></svg>","star":"<svg viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"butt\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path d=\"M10.6046 1.9497C10.8306 1.3766 11.384 1 12 1C12.616 1 13.1694 1.3766 13.3954 1.9497L15.6757 7.732L21.6263 8.2351C22.4031 8.3005 23.0002 8.9501 23.0002 9.7296C23.0002 10.1539 22.8205 10.5584 22.5056 10.8428L17.9148 14.9904L19.3122 21.1691C19.3368 21.2777 19.3492 21.3888 19.3492 21.5002C19.3492 22.3285 18.6776 23.0001 17.8492 23.0001C17.5611 23.0001 17.279 22.9171 17.0368 22.761L12 19.5163L6.9632 22.761C6.721 22.9171 6.4389 23.0001 6.1508 23.0001C5.3224 23.0001 4.6508 22.3285 4.6508 21.5002C4.6508 21.3888 4.6632 21.2777 4.6878 21.1691L6.0852 14.9904L1.4944 10.8428C1.1795 10.5584 0.9998 10.1539 0.9998 9.7296C0.9998 8.9501 1.5969 8.3005 2.3737 8.2351L8.3243 7.732L10.6046 1.9497Z\" fill=\"currentColor\" fill-opacity=\"0.4\" stroke=\"none\"/><path d=\"M11.5349 2.3165C11.6102 2.1255 11.7947 2 12 2C12.2053 2 12.3898 2.1255 12.4651 2.3165L14.973 8.6761L21.5421 9.2315C21.801 9.2534 22 9.4699 22 9.7298C22 9.8712 21.9401 10.006 21.8352 10.1008L16.8104 14.6405L18.3368 21.3897C18.345 21.4259 18.3491 21.4629 18.3491 21.5C18.3491 21.7761 18.1253 22 17.8491 22C17.7531 22 17.6591 21.9723 17.5784 21.9203L12 18.3267L6.4216 21.9203C6.3409 21.9723 6.2469 22 6.1509 22C5.8747 22 5.6509 21.7761 5.6509 21.5C5.6509 21.4629 5.655 21.4259 5.6632 21.3897L7.1896 14.6405L2.1648 10.1008C2.0599 10.006 2 9.8712 2 9.7298C2 9.4699 2.199 9.2534 2.4579 9.2315L9.027 8.6761L11.5349 2.3165Z\" fill=\"none\"/></svg>","store":"<svg viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"butt\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path d=\"M1 7.5L1 6C1 5.7661 1.082 5.5395 1.2318 5.3598L3.7318 2.3598C3.9218 2.1318 4.2032 2 4.5 2L19.5 2C19.7968 2 20.0782 2.1318 20.2682 2.3598L22.7682 5.3598C22.918 5.5395 23 5.7661 23 6L23 7.5C23 8.8519 22.2214 10.0829 21 10.6623L21 21C21 21.5523 20.5523 22 20 22L4 22C3.4477 22 3 21.5523 3 21L3 10.6623C1.7786 10.0829 1 8.8519 1 7.5Z\" fill=\"currentColor\" fill-opacity=\"0.4\" stroke=\"none\"/><path d=\"M2 7.5L2 6L4.5 3L19.5 3L22 6L22 7.5C22 8.8807 20.8807 10 19.5 10C18.1193 10 17 8.8807 17 7.5C17 8.8807 15.8807 10 14.5 10C13.1193 10 12 8.8807 12 7.5C12 8.8807 10.8807 10 9.5 10C8.1193 10 7 8.8807 7 7.5C7 8.8807 5.8807 10 4.5 10C3.1193 10 2 8.8807 2 7.5ZM4 10L4 21L20 21L20 10M9 21L9 14L15 14L15 21M7 7.5L7 6M12 7.5L12 6M17 7.5L17 6\" fill=\"none\"/></svg>","table":"<svg viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"butt\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path d=\"M3 2L21 2C21.5523 2 22 2.4477 22 3L22 21C22 21.5523 21.5523 22 21 22L3 22C2.4477 22 2 21.5523 2 21L2 3C2 2.4477 2.4477 2 3 2ZM3 3L3 9L21 9L21 3Z\" fill=\"currentColor\" fill-opacity=\"0.4\" stroke=\"none\"/><path d=\"M3 3L21 3L21 21L3 21L3 3ZM3 9L21 9M3 15L21 15M12 9L12 21\"/></svg>","tag":"<svg viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"butt\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path d=\"M2 1L12 1C12.279 1 12.5453 1.1166 12.7346 1.3216L22.7346 12.15C23.0989 12.5443 23.0867 13.1559 22.7071 13.5355L13.5355 22.7071C13.1559 23.0867 12.5443 23.0989 12.15 22.7346L1.3216 12.7346C1.1166 12.5453 1 12.279 1 12L1 2C1 1.4477 1.4477 1 2 1Z\" fill=\"currentColor\" fill-opacity=\"0.4\" stroke=\"none\"/><path d=\"M2 2L12 2L22 12.8284L12.8284 22L2 12L2 2Z\"/><path d=\"M9.5 8C9.5 8.8284 8.8284 9.5 8 9.5C7.1716 9.5 6.5 8.8284 6.5 8C6.5 7.1716 7.1716 6.5 8 6.5C8.8284 6.5 9.5 7.1716 9.5 8Z\" fill=\"currentColor\" stroke=\"none\"/></svg>","terminal":"<svg viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"butt\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path d=\"M3.7191 4.7593L11.0001 11L3.6508 17.2993\"/><path d=\"M21 19L12 19\" stroke-opacity=\"0.4\"/></svg>","type":"<svg viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"butt\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path d=\"M4 7L4 3L20 3L20 7M12 3L12 21M7 21L17 21\" fill=\"none\"/></svg>","video":"<svg viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"butt\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path d=\"M2 11L16 11C16.5523 11 17 11.4477 17 12L17 13.382L21.5528 11.1056C21.6916 11.0361 21.8448 11 22 11C22.5523 11 23 11.4477 23 12L23 21C23 21.5523 22.5523 22 22 22C21.8448 22 21.6916 21.9639 21.5528 21.8944L17 19.618L17 21C17 21.5523 16.5523 22 16 22L2 22C1.4477 22 1 21.5523 1 21L1 12C1 11.4477 1.4477 11 2 11ZM9 5.5C9 7.433 7.433 9 5.5 9C3.567 9 2 7.433 2 5.5C2 3.567 3.567 2 5.5 2C7.433 2 9 3.567 9 5.5ZM18 5.5C18 7.433 16.433 9 14.5 9C12.567 9 11 7.433 11 5.5C11 3.567 12.567 2 14.5 2C16.433 2 18 3.567 18 5.5Z\" fill=\"currentColor\" fill-opacity=\"0.4\" stroke=\"none\"/><path d=\"M2 12L16 12L16 21L2 21L2 12ZM16 15L22 12L22 21L16 18M8 5.5C8 6.8807 6.8807 8 5.5 8C4.1193 8 3 6.8807 3 5.5C3 4.1193 4.1193 3 5.5 3C6.8807 3 8 4.1193 8 5.5ZM17 5.5C17 6.8807 15.8807 8 14.5 8C13.1193 8 12 6.8807 12 5.5C12 4.1193 13.1193 3 14.5 3C15.8807 3 17 4.1193 17 5.5Z\"/></svg>","wallet":"<svg viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"butt\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path d=\"M5 2L18 2C18.5523 2 19 2.4477 19 3L19 6L21 6C21.5523 6 22 6.4477 22 7L22 21C22 21.5523 21.5523 22 21 22L3 22C2.4477 22 2 21.5523 2 21L2 5C2 3.3431 3.3431 2 5 2Z\" fill=\"currentColor\" fill-opacity=\"0.4\" stroke=\"none\"/><path d=\"M5 3L18 3L18 7L21 7L21 21L3 21L3 5C3 3.8954 3.8954 3 5 3ZM3 5C3 6.1046 3.8954 7 5 7L18 7M21 12L16 12L16 16L21 16\" fill=\"none\"/></svg>","webhook":"<svg viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"butt\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path d=\"M16 5C16 7.2091 14.2091 9 12 9C9.7909 9 8 7.2091 8 5C8 2.7909 9.7909 1 12 1C14.2091 1 16 2.7909 16 5ZM23 19C23 21.2091 21.2091 23 19 23C16.7909 23 15 21.2091 15 19C15 16.7909 16.7909 15 19 15C21.2091 15 23 16.7909 23 19ZM9 19C9 21.2091 7.2091 23 5 23C2.7909 23 1 21.2091 1 19C1 16.7909 2.7909 15 5 15C7.2091 15 9 16.7909 9 19Z\" fill=\"currentColor\" fill-opacity=\"0.4\" fill-rule=\"evenodd\" clip-rule=\"evenodd\" stroke=\"none\"/><path d=\"M15 5C15 6.6569 13.6569 8 12 8C10.3431 8 9 6.6569 9 5C9 3.3431 10.3431 2 12 2C13.6569 2 15 3.3431 15 5ZM22 19C22 20.6569 20.6569 22 19 22C17.3431 22 16 20.6569 16 19C16 17.3431 17.3431 16 19 16C20.6569 16 22 17.3431 22 19ZM8 19C8 20.6569 6.6569 22 5 22C3.3431 22 2 20.6569 2 19C2 17.3431 3.3431 16 5 16C6.6569 16 8 17.3431 8 19ZM13.3416 7.6833L16.1459 13.2918M16 19L11 19M6.3416 16.3167L9.1459 10.7082\" fill=\"none\"/></svg>","wrench":"<svg viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"butt\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path d=\"M17.9749 8.1464L20.8034 5.318C21.0398 5.0816 21.3788 4.9789 21.7066 5.0445C22.0345 5.1101 22.3079 5.3352 22.4352 5.6444C22.8081 6.5502 23 7.5204 23 8.5C23 12.6421 19.6421 16 15.5 16C15.4598 16 15.4196 15.9997 15.3795 15.999C15.358 15.9987 15.3366 15.9985 15.3152 15.9985C14.2543 15.9985 13.2369 16.4199 12.4868 17.1701L7.8284 21.8284C7.0783 22.5786 6.0609 23 5 23C2.7909 23 1 21.2091 1 19C1 17.9391 1.4214 16.9217 2.1716 16.1716L6.8299 11.5132C7.5801 10.7631 8.0015 9.7457 8.0015 8.6848C8.0015 8.6634 8.0013 8.642 8.001 8.6205C8.0003 8.5804 8 8.5402 8 8.5C8 4.3579 11.3579 1 15.5 1C16.4796 1 17.4498 1.1919 18.3556 1.5649C18.6648 1.6921 18.8899 1.9655 18.9555 2.2934C19.0211 2.6212 18.9184 2.9602 18.682 3.1966L14.7929 7.0858L16.9142 9.2072Z\" fill=\"currentColor\" fill-opacity=\"0.4\" stroke=\"none\"/><path d=\"M18.682 8.8536L21.5105 6.0251C22.6901 8.8902 21.6836 12.1896 19.1055 13.9083C16.5275 15.627 13.0947 15.2871 10.9038 13.0962C8.7129 10.9053 8.373 7.4725 10.0917 4.8945C11.8104 2.3164 15.1098 1.3099 17.9749 2.4896L13.3786 7.0858L16.9142 10.6214ZM15.3955 14.9992C15.3688 14.9987 15.342 14.9985 15.3152 14.9985C13.9891 14.9985 12.7173 15.5253 11.7797 16.463L7.1213 21.1213C6.5587 21.6839 5.7956 22 5 22C3.3431 22 2 20.6569 2 19C2 18.2044 2.3161 17.4413 2.8787 16.8787L7.537 12.2203C8.4747 11.2827 9.0015 10.0109 9.0015 8.6848C9.0015 8.658 9.0013 8.6312 9.0008 8.6045\"/></svg>","zap":"<svg viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"butt\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path d=\"M13.2929 2.293L2.293 13.2929C2.1055 13.4804 2.0001 13.7348 2.0001 14C2.0001 14.5523 2.4478 15 3.0001 15L9.847 15L9.0101 20.8585C9.0034 20.9054 9 20.9526 9 20.9999C9 21.5522 9.4477 21.9999 10 21.9999C10.2652 21.9999 10.5196 21.8946 10.7071 21.707L21.707 10.7071C21.8945 10.5196 21.9999 10.2652 21.9999 10C21.9999 9.4477 21.5522 9 20.9999 9L14.153 9L14.9899 3.1415C14.9966 3.0946 15 3.0474 15 3.0001C15 2.4478 14.5523 2.0001 14 2.0001C13.7348 2.0001 13.4804 2.1054 13.2929 2.293Z\" fill=\"currentColor\" fill-opacity=\"0.4\" stroke=\"none\"/><path d=\"M14 3.0001L3.0001 14L11 14L10 20.9999L20.9999 10L13 10L14 3.0001Z\" fill=\"none\"/></svg>"};
const KL_CAT={"Keuangan":"wallet","Developer":"terminal","PDF & Dokumen":"files","Gambar":"image","Video & Audio":"clapperboard","Network":"network","Schema & SEO":"chart-line","Keamanan":"shield","Teks":"type"};
const KL_TOOL={"paypal-converter":"wallet","coordinate-converter":"map-pin","html-viewer":"code","json-formatter":"braces","json-minifier":"compress","javascript-formatter":"file-code","javascript-minifier":"compress","css-formatter":"palette","css-minifier":"compress","uuid-generator":"fingerprint-pattern","base64-encode":"binary","url-encode":"link","timestamp":"clock","json-to-csv":"table","csv-to-json":"braces","json-to-yaml":"file-text","yaml-to-json":"braces","json-to-xml":"code","xml-to-json":"braces","html-to-markdown":"file-md","markdown-to-html":"file-html","webhook-catcher":"webhook","mail-catcher":"mail","markdown-to-pdf":"file-pdf","pdf-to-markdown":"file-md","pdf-to-text":"file-text","pdf-to-html":"file-html","pdf-to-docx":"file-doc","pdf-to-image":"file-image","image-to-pdf":"image","split-pdf":"split","merge-pdf":"merge","compress-pdf":"compress","docx-to-pdf":"file-pdf","docx-to-html":"file-html","docx-to-markdown":"file-md","docx-to-text":"file-text","excel-to-csv":"file-csv","csv-to-excel":"file-spreadsheet","excel-to-json":"file-json","json-to-excel":"file-spreadsheet","excel-to-html":"table","csv-to-markdown-table":"table","markdown-table-to-csv":"file-csv","sample-files":"files","image-converter":"image","qr-generator":"qr-code","image-to-base64":"binary","base64-to-image":"image","color-picker":"palette","image-resizer":"scaling","image-compressor":"compress","image-cropper":"crop","svg-to-png":"file-svg","favicon-generator":"app-window","placeholder-image":"frame","image-filters":"sparkles","screenshot-to-code":"camera","background-remover":"eraser","video-to-gif":"file-gif","video-converter":"video","video-compressor":"compress","audio-extractor":"audio-lines","audio-converter":"eighth-note","tunnel":"route","domain-checker":"globe","my-ip":"locate-fixed","ip-lookup":"map-pin","dns-lookup":"network","whois-lookup":"file-search","http-headers":"list","ping-test":"activity","speed-test":"gauge","port-checker":"ethernet-port","ssl-checker":"shield-check","website-status":"monitor","redirect-checker":"route","subnet-calculator":"calculator","mac-lookup":"cpu","user-agent-parser":"monitor-smartphone","schema-generator":"braces","product-schema":"package","faq-schema":"circle-question","article-schema":"newspaper","local-business-schema":"store","breadcrumb-schema":"route","review-schema":"star","video-schema":"video","event-schema":"calendar","recipe-schema":"chef-hat","course-schema":"graduation-cap","howto-schema":"list-checks","job-posting-schema":"briefcase","meta-tag-generator":"tag","robots-txt-generator":"bot","sitemap-generator":"map","keyword-density":"chart-column","title-checker":"type","meta-description-checker":"file-text","og-tag-generator":"share-2","twitter-card-generator":"messages-square","htaccess-generator":"settings","google-serp-preview":"search","page-speed-tips":"zap","hash-generator":"hash","password-generator":"key","jwt-decoder":"id-card","csp-generator":"shield","encryption":"lock","hmac-generator":"file-key","bcrypt-generator":"fingerprint-pattern","cert-decoder":"file-check","security-headers":"shield-check","word-counter":"type","case-converter":"case-upper","lorem-ipsum":"book-open","slug-generator":"link","ascii-art":"terminal"};
function klIcon(name){return `<span class="klIco" aria-hidden="true">${KL_ICONS[name]||KL_ICONS.wrench}</span>`}
function klToolIcon(slug,cat){return klIcon(KL_TOOL[slug]||KL_CAT[cat]||'wrench')}
function klCatIcon(cat){return klIcon(KL_CAT[cat]||'wrench')}
/* KEYLINE ICONS END */

/* ============ NAV & HOME ============ */
function renderNav(filter=''){
  const q=filter.toLowerCase(); let html='';
  CATEGORIES.forEach(([cat,tools])=>{
    const items=tools.filter(([s,n])=>!q||n.toLowerCase().includes(q)||s.includes(q));
    if(!items.length)return;
    html+=`<div class="cat">${klCatIcon(cat)}<span>${cat} (${tools.length})</span></div>`;
    items.forEach(([slug,name,,live])=>{
      html+=`<a href="/${slug}/" data-slug="${slug}">${klToolIcon(slug,cat)}<span class="navName">${name}</span><span class="badge ${live?'live':''}">${live?'Live':'Segera'}</span></a>`;
    });
  });
  $('nav').innerHTML=html||'<p class="muted" style="padding:8px">Tidak ketemu.</p>';
}
function home(filter=''){
  const q=filter.trim().toLowerCase();
  const live=TOOLS.filter(t=>t.live).length;
  let html=`<h1>Semua tools, satu web.</h1>
  <p class="sub">Gratis, tanpa daftar, semua proses jalan di browser kamu.</p>
  <div class="stats">
    <div class="stat"><span class="statIco">${klIcon('wrench')}</span><div><b>${TOOLS.length}</b><span>tools terdaftar</span></div></div>
    <div class="stat"><span class="statIco">${klIcon('zap')}</span><div><b>${live}</b><span>sudah live</span></div></div>
    <div class="stat"><span class="statIco">${klIcon('layers')}</span><div><b>${CATEGORIES.length}</b><span>kategori</span></div></div>
  </div>`;
  CATEGORIES.forEach(([cat,tools])=>{
    const items=tools.filter(([slug,name,desc])=>!q||name.toLowerCase().includes(q)||slug.includes(q)||desc.toLowerCase().includes(q));
    if(!items.length)return;
    html+=`<h2 class="sectionTitle">${klCatIcon(cat)}<span>${cat}</span></h2><div class="grid">`;
    items.forEach(([slug,name,desc,l])=>{
      html+=`<button class="card" data-cat="${cat}" onclick="location.href='/${slug}/'"><span class="cardTop"><span class="cardIco">${klToolIcon(slug,cat)}</span><span class="badge ${l?'live':''}">${l?'Live':'Segera'}</span></span><h3>${name}</h3><p>${desc}</p></button>`;
    });
    html+='</div>';
  });
  if(q&&!html.includes('class="card"'))html+='<p class="muted">Tidak ketemu tool yang cocok.</p>';
  $('app').innerHTML=html;
}
function soon(t){
  $('app').innerHTML=`<a class="back" href="/">${klIcon('arrow-left')}<span>Semua tools</span></a>
  <h1 class="toolTitle" style="margin-top:12px">${klToolIcon(t.slug,t.cat)}<span>${t.name}</span></h1><p class="sub">${t.desc}</p>
  <div class="panel"><b>Tool ini belum bisa dibuka — dan ini alasannya.</b>
  <p class="muted">${t.slug==='mail-catcher'
    ?'Mail Catcher butuh domain sendiri yang diarahkan ke Cloudflare Email Routing, supaya alamat email tes bisa benar-benar menerima surat. Tanpa domain itu, tool ini hanya akan jadi pura-pura.'
    :'Tunnel butuh program kecil yang berjalan di komputer kamu untuk menyambung localhost keluar ke internet (model cloudflared/ngrok). Website saja tidak bisa membuka port di komputermu.'}</p></div>`;
}

/* ============ HELPERS TOOL ============ */
const fmtIDR=n=>'Rp'+Math.round(n).toLocaleString('id-ID');
const fmtUSD=n=>'$'+n.toLocaleString('en-US',{minimumFractionDigits:2,maximumFractionDigits:2});
function copyText(text,btn){
  const done=ok=>{const o=btn.textContent;btn.textContent=ok?'Tersalin ✓':'Gagal menyalin — salin manual ya';setTimeout(()=>btn.textContent=o,1600);};
  if(navigator.clipboard&&navigator.clipboard.writeText){
    navigator.clipboard.writeText(text).then(()=>done(true)).catch(()=>done(false));
  }else{
    const ta=document.createElement('textarea');ta.value=text;ta.style.position='fixed';ta.style.opacity='0';
    document.body.appendChild(ta);ta.select();
    let ok=false;try{ok=document.execCommand('copy');}catch(e){}
    ta.remove();done(ok);
  }
}
const bytesToB64=bytes=>{let bin='';for(let i=0;i<bytes.length;i+=32768)bin+=String.fromCharCode(...bytes.subarray(i,i+32768));return btoa(bin);};
function panel(t,inner){
  $('app').innerHTML=`<a class="back" href="/">${klIcon('arrow-left')}<span>Semua tools</span></a>
  <h1 class="toolTitle" style="margin-top:12px">${klToolIcon(t.slug,t.cat)}<span>${t.name}</span></h1><p class="sub">${t.desc}</p>
  <div class="panel">${inner}</div>`;
}

/* ============ TOOL LIVE ============ */
const LIVE={};
LIVE['paypal-converter']=t=>{
  panel(t,`
  <div class="btns" style="margin:0 0 6px">
    <button class="btn primary" id="tabNet" type="button">USD → Rupiah bersih</button>
    <button class="btn" id="tabTarget" type="button">Target Rupiah</button>
  </div>
  <div id="fieldAmt"><label>Jumlah USD diterima</label><input type="number" id="amt" value="100" step="0.01" min="0"></div>
  <div id="fieldTarget" hidden><label>Target bersih (Rp)</label><input type="number" id="target" value="1000000" step="1000" min="0"></div>
  <div class="row2">
    <div><label>Fee (%)</label><input type="number" id="pct" value="4.49" step="0.01" min="0" max="99"></div>
    <div><label>Fee tetap (USD)</label><input type="number" id="fixed" value="0.30" step="0.01" min="0"></div>
  </div>
  <label>Kurs USD/IDR (bisa diubah manual)</label><input type="number" id="rate" value="18399.40" step="0.01" min="0">
  <div class="out"><div class="muted" id="outLabel">Hasil bersih</div><div class="big" id="big">—</div>
  <div class="kv"><span>Fee total</span><b id="fee">—</b></div>
  <div class="kv"><span>Bersih USD</span><b id="net">—</b></div>
  <div class="kv"><span>Kurs efektif setelah fee</span><b id="eff">—</b></div></div>
  <div class="btns"><button class="btn" id="cp" type="button">Salin hasil</button></div>
  <p class="muted" id="status">Mengambil kurs terbaru…</p>`);
  let mode='net',last=null;
  const calc=()=>{
    const pct=Math.min(parseFloat($('pct').value)||0,99)/100,
          fixed=parseFloat($('fixed').value)||0,rate=parseFloat($('rate').value)||0;
    let gross,fee,net,idr;
    if(mode==='net'){
      gross=parseFloat($('amt').value)||0;fee=gross*pct+fixed;
      net=Math.max(0,gross-fee);idr=net*rate;
      $('outLabel').textContent='Hasil bersih';$('big').textContent=fmtIDR(idr);
      $('net').textContent=fmtUSD(net);
    }else{
      idr=parseFloat($('target').value)||0;net=rate>0?idr/rate:0;
      gross=(1-pct)>0?(net+fixed)/(1-pct):0;fee=Math.max(0,gross-net);
      $('outLabel').textContent='USD yang harus diterima';$('big').textContent=fmtUSD(gross);
      $('net').textContent=fmtUSD(net)+' ('+fmtIDR(idr)+')';
    }
    $('fee').textContent=fmtUSD(fee)+' ('+fmtIDR(fee*rate)+')';
    $('eff').textContent=gross>0?fmtIDR(idr/gross)+' / USD':'—';
    last={gross,fee,net,idr,rate};
  };
  const setMode=m=>{
    mode=m;
    $('tabNet').className='btn'+(m==='net'?' primary':'');
    $('tabTarget').className='btn'+(m==='target'?' primary':'');
    $('fieldAmt').hidden=m!=='net';$('fieldTarget').hidden=m!=='target';
    calc();
  };
  $('tabNet').onclick=()=>setMode('net');
  $('tabTarget').onclick=()=>setMode('target');
  let rateEdited=false;
  ['amt','target','pct','fixed','rate'].forEach(id=>$(id).addEventListener('input',()=>{if(id==='rate'){rateEdited=true;if($('status'))$('status').textContent='Memakai kurs manual dari kolom kurs.';}calc();}));calc();
  $('cp').onclick=e=>{
    if(!last)return;
    copyText(mode==='net'
      ?`PayPal ${fmtUSD(last.gross)} − fee ${fmtUSD(last.fee)} = ${fmtUSD(last.net)} bersih ≈ ${fmtIDR(last.idr)} (kurs ${fmtIDR(last.rate)}/USD)`
      :`Target bersih ${fmtIDR(last.idr)} → terima ${fmtUSD(last.gross)} (fee ${fmtUSD(last.fee)}, bersih ${fmtUSD(last.net)}, kurs ${fmtIDR(last.rate)}/USD)`,e.target);
  };
  fetch('https://open.er-api.com/v6/latest/USD').then(r=>r.json()).then(d=>{
    if(!$('rate')||!$('status'))return;
    if(d.rates&&d.rates.IDR&&!rateEdited){$('rate').value=d.rates.IDR;calc();
      $('status').textContent='Kurs diperbarui: '+(d.time_last_update_utc||'hari ini')+'. Estimasi, bukan kurs final bank/PayPal.';}
    else if(rateEdited){$('status').textContent='Memakai kurs manual dari kolom kurs.';}
  }).catch(()=>{if($('status'))$('status').textContent='Kurs live gagal dimuat, memakai angka di kolom kurs.';});
};
LIVE['word-counter']=t=>{
  panel(t,`<label>Teks</label><textarea id="txt" placeholder="Tempel teks di sini…"></textarea>
  <div class="out" id="out">0 kata · 0 karakter</div>`);
  $('txt').addEventListener('input',e=>{
    const v=e.target.value,words=(v.trim().match(/\S+/g)||[]).length,
          sentences=(v.match(/[.!?]+/g)||[]).length,lines=v?v.split('\n').length:0;
    $('out').textContent=`${words} kata · ${v.length} karakter · ${v.replace(/\s/g,'').length} tanpa spasi · ${sentences} kalimat · ${lines} baris · ±${Math.max(1,Math.round(words/200))} menit baca`;
  });
};
LIVE['case-converter']=t=>{
  panel(t,`<label>Teks</label><textarea id="txt" placeholder="Ketik atau tempel teks…"></textarea>
  <div class="btns" id="btns"></div><div class="out" id="out">Hasil muncul di sini.</div>
  <div class="btns"><button class="btn" id="cp">Salin hasil</button></div>`);
  const modes={'UPPERCASE':s=>s.toUpperCase(),'lowercase':s=>s.toLowerCase(),
    'Title Case':s=>s.toLowerCase().replace(/\b\w/g,c=>c.toUpperCase()),
    'Sentence case':s=>s.toLowerCase().replace(/(^\s*\w|[.!?]\s*\w)/g,c=>c.toUpperCase()),
    'camelCase':s=>s.toLowerCase().replace(/[^a-z0-9]+(.)/g,(m,c)=>c.toUpperCase()),
    'snake_case':s=>s.toLowerCase().trim().replace(/[^a-z0-9]+/g,'_'),
    'kebab-case':s=>s.toLowerCase().trim().replace(/[^a-z0-9]+/g,'-')};
  Object.entries(modes).forEach(([name,fn])=>{
    const b=document.createElement('button');b.className='btn';b.textContent=name;
    b.onclick=()=>$('out').textContent=fn($('txt').value);$('btns').appendChild(b);
  });
  $('cp').onclick=e=>copyText($('out').textContent,e.target);
};
LIVE['slug-generator']=t=>{
  panel(t,`<label>Judul</label><input type="text" id="txt" placeholder="Contoh: Cara Membuat Emote Twitch!">
  <div class="out" id="out">slug-kamu-muncul-di-sini</div>
  <div class="btns"><button class="btn" id="cp">Salin slug</button></div>`);
  $('txt').addEventListener('input',e=>{
    $('out').textContent=e.target.value.normalize('NFD').replace(/[\u0300-\u036f]/g,'')
      .toLowerCase().trim().replace(/[^a-z0-9]+/g,'-').replace(/^-+|-+$/g,'')||'slug-kamu-muncul-di-sini';
  });
  $('cp').onclick=e=>copyText($('out').textContent,e.target);
};
LIVE['password-generator']=t=>{
  panel(t,`<label>Panjang: <b id="lenLabel">16</b></label>
  <input type="range" id="len" min="6" max="64" value="16" style="width:100%">
  <div class="checks">
    <label><input type="checkbox" id="cLower" checked> abc</label>
    <label><input type="checkbox" id="cUpper" checked> ABC</label>
    <label><input type="checkbox" id="cNum" checked> 123</label>
    <label><input type="checkbox" id="cSym" checked> !@#</label>
  </div>
  <div class="out big" id="out" style="font-size:22px">—</div>
  <div class="btns"><button class="btn primary" id="gen">Buat password</button>
  <button class="btn" id="cp">Salin</button></div>`);
  const gen=()=>{
    let pool='';
    if($('cLower').checked)pool+='abcdefghjkmnpqrstuvwxyz';
    if($('cUpper').checked)pool+='ABCDEFGHJKMNPQRSTUVWXYZ';
    if($('cNum').checked)pool+='23456789';
    if($('cSym').checked)pool+='!@#$%^&*()-_=+';
    if(!pool){$('out').textContent='Pilih minimal satu jenis karakter.';return;}
    const len=+$('len').value,buf=new Uint32Array(len);crypto.getRandomValues(buf);
    $('out').textContent=[...buf].map(n=>pool[n%pool.length]).join('');
  };
  $('len').addEventListener('input',e=>{$('lenLabel').textContent=e.target.value;gen();});
  document.querySelectorAll('.checks input').forEach(c=>c.addEventListener('change',gen));
  $('gen').onclick=gen;$('cp').onclick=e=>copyText($('out').textContent,e.target);gen();
};
LIVE['uuid-generator']=t=>{
  panel(t,`<label>Jumlah</label><input type="number" id="n" value="5" min="1" max="100">
  <div class="out" id="out"></div>
  <div class="btns"><button class="btn primary" id="gen">Buat UUID</button>
  <button class="btn" id="cp">Salin semua</button></div>`);
  const uuid=()=>{if(crypto.randomUUID)return crypto.randomUUID();
    const b=new Uint8Array(16);
    if(crypto.getRandomValues)crypto.getRandomValues(b);
    else for(let i=0;i<16;i++)b[i]=Math.floor(Math.random()*256);
    b[6]=(b[6]&0x0f)|0x40;b[8]=(b[8]&0x3f)|0x80;
    const h=[...b].map(x=>x.toString(16).padStart(2,'0')).join('');
    return h.slice(0,8)+'-'+h.slice(8,12)+'-'+h.slice(12,16)+'-'+h.slice(16,20)+'-'+h.slice(20);};
  const gen=()=>{$('out').textContent=Array.from({length:Math.min(100,Math.max(1,+$('n').value||1))},uuid).join('\n');};
  $('gen').onclick=gen;$('cp').onclick=e=>copyText($('out').textContent,e.target);gen();
};
LIVE['base64-encode']=t=>{
  panel(t,`<label>Teks</label><textarea id="txt"></textarea>
  <div class="btns"><button class="btn primary" id="enc">Encode</button>
  <button class="btn" id="dec">Decode</button><button class="btn" id="cp">Salin hasil</button></div>
  <div class="out" id="out">Hasil muncul di sini.</div>`);
  $('enc').onclick=()=>{try{$('out').textContent=bytesToB64(new TextEncoder().encode($('txt').value));}catch(e){$('out').textContent='Gagal encode.';}};
  $('dec').onclick=()=>{try{$('out').textContent=new TextDecoder().decode(Uint8Array.from(atob($('txt').value.trim()),c=>c.charCodeAt(0)));}catch(e){$('out').textContent='Base64 tidak valid.';}};
  $('cp').onclick=e=>copyText($('out').textContent,e.target);
};
LIVE['url-encode']=t=>{
  panel(t,`<label>Teks / URL</label><textarea id="txt"></textarea>
  <div class="btns"><button class="btn primary" id="enc">Encode</button>
  <button class="btn" id="dec">Decode</button><button class="btn" id="cp">Salin hasil</button></div>
  <div class="out" id="out">Hasil muncul di sini.</div>`);
  $('enc').onclick=()=>$('out').textContent=encodeURIComponent($('txt').value);
  $('dec').onclick=()=>{try{$('out').textContent=decodeURIComponent($('txt').value);}catch(e){$('out').textContent='Format tidak valid.';}};
  $('cp').onclick=e=>copyText($('out').textContent,e.target);
};
LIVE['json-formatter']=t=>{
  panel(t,`<label>JSON</label><textarea id="txt" placeholder='{"nama":"Airi","level":10}'></textarea>
  <div class="btns"><button class="btn primary" id="fmt">Format</button>
  <button class="btn" id="min">Minify</button><button class="btn" id="cp">Salin hasil</button></div>
  <div class="out" id="out">Hasil muncul di sini.</div>`);
  const run=pretty=>{try{$('out').textContent=JSON.stringify(JSON.parse($('txt').value),null,pretty?2:0);}
    catch(e){$('out').textContent='JSON tidak valid: '+e.message;}};
  $('fmt').onclick=()=>run(true);$('min').onclick=()=>run(false);
  $('cp').onclick=e=>copyText($('out').textContent,e.target);
};
LIVE['hash-generator']=t=>{
  panel(t,`<label>Teks</label><textarea id="txt"></textarea>
  <label>Algoritma</label><select id="algo"><option>SHA-256</option><option>SHA-1</option><option>SHA-384</option><option>SHA-512</option></select>
  <div class="btns"><button class="btn primary" id="gen">Buat hash</button>
  <button class="btn" id="cp">Salin</button></div>
  <div class="out" id="out">Hasil muncul di sini.</div>`);
  $('gen').onclick=async()=>{
    if(!crypto.subtle){$('out').textContent='Browser ini tidak mendukung WebCrypto di konteks ini — buka lewat HTTPS atau localhost.';return;}
    const buf=await crypto.subtle.digest($('algo').value,new TextEncoder().encode($('txt').value));
    $('out').textContent=[...new Uint8Array(buf)].map(b=>b.toString(16).padStart(2,'0')).join('');
  };
  $('cp').onclick=e=>copyText($('out').textContent,e.target);
};
LIVE['timestamp']=t=>{
  panel(t,`<label>Unix timestamp (detik)</label><input type="number" id="ts">
  <div class="out" id="out1">—</div>
  <label>Tanggal & waktu</label><input type="datetime-local" id="dt">
  <div class="out" id="out2">—</div>
  <div class="btns"><button class="btn" id="now">Pakai waktu sekarang</button></div>`);
  const fromTs=()=>{const v=parseFloat($('ts').value);if(!isNaN(v))$('out1').textContent=new Date(v*1000).toLocaleString('id-ID',{dateStyle:'full',timeStyle:'medium'});};
  const fromDt=()=>{const v=$('dt').value;if(v)$('out2').textContent='Timestamp: '+Math.floor(new Date(v).getTime()/1000);};
  $('ts').addEventListener('input',fromTs);$('dt').addEventListener('input',fromDt);
  $('now').onclick=()=>{$('ts').value=Math.floor(Date.now()/1000);fromTs();};
  $('now').click();
};
LIVE['lorem-ipsum']=t=>{
  panel(t,`<div class="row2"><div><label>Jumlah paragraf</label><input type="number" id="n" value="3" min="1" max="20"></div>
  <div><label>Kalimat per paragraf</label><input type="number" id="s" value="4" min="1" max="12"></div></div>
  <div class="out" id="out"></div>
  <div class="btns"><button class="btn primary" id="gen">Buat teks</button>
  <button class="btn" id="cp">Salin</button></div>`);
  const words='lorem ipsum dolor sit amet consectetur adipiscing elit sed do eiusmod tempor incididunt ut labore et dolore magna aliqua enim ad minim veniam quis nostrud exercitation ullamco laboris nisi aliquip ex ea commodo consequat'.split(' ');
  const gen=()=>{
    const paras=[];
    for(let i=0;i<+$('n').value;i++){
      const sents=[];
      for(let j=0;j<+$('s').value;j++){
        const len=6+Math.floor(Math.random()*10),w=[];
        for(let k=0;k<len;k++)w.push(words[Math.floor(Math.random()*words.length)]);
        sents.push(w.join(' ').replace(/^./,c=>c.toUpperCase())+'.');
      }
      paras.push(sents.join(' '));
    }
    $('out').textContent=paras.join('\n\n');
  };
  $('gen').onclick=gen;$('cp').onclick=e=>copyText($('out').textContent,e.target);gen();
};
LIVE['color-picker']=t=>{
  panel(t,`<label>Warna</label><input type="color" id="c" value="#3b82f6" style="width:100%;height:56px;border:1px solid var(--border);border-radius:10px;background:var(--card2)">
  <div class="out" id="out"></div>
  <div class="btns"><button class="btn" id="cp">Salin HEX</button></div>`);
  const upd=()=>{
    const hex=$('c').value,r=parseInt(hex.slice(1,3),16),g=parseInt(hex.slice(3,5),16),b=parseInt(hex.slice(5,7),16);
    const mx=Math.max(r,g,b)/255,mn=Math.min(r,g,b)/255,l=(mx+mn)/2;
    let h=0,s=0;const d=mx-mn;
    if(d){s=l>0.5?d/(2-mx-mn):d/(mx+mn);
      const R=r/255,G=g/255,B=b/255;
      h=mx===R?(G-B)/d+(G<B?6:0):mx===G?(B-R)/d+2:(R-G)/d+4;h*=60;}
    $('out').innerHTML=`<div class="kv"><span>HEX</span><b>${hex.toUpperCase()}</b></div>
    <div class="kv"><span>RGB</span><b>rgb(${r}, ${g}, ${b})</b></div>
    <div class="kv"><span>HSL</span><b>hsl(${Math.round(h)}, ${Math.round(s*100)}%, ${Math.round(l*100)}%)</b></div>`;
  };
  $('c').addEventListener('input',upd);upd();
  $('cp').onclick=e=>copyText($('c').value.toUpperCase(),e.target);
};
LIVE['subnet-calculator']=t=>{
  panel(t,`<div class="row2"><div><label>IP address</label><input type="text" id="ip" value="192.168.1.10"></div>
  <div><label>Prefix / CIDR</label><input type="number" id="cidr" value="24" min="0" max="32"></div></div>
  <div class="out" id="out">—</div>`);
  const ipToInt=s=>s.trim().split('.').reduce((a,p)=>((a<<8)+(parseInt(p)||0))>>>0,0);
  const intToIp=n=>[24,16,8,0].map(s=>(n>>>s)&255).join('.');
  const calc=()=>{
    const parts=$('ip').value.trim().split('.');
    if(parts.length!==4||parts.some(p=>isNaN(p)||p<0||p>255)){$('out').textContent='IP tidak valid.';return;}
    const cidr=Math.min(32,Math.max(0,+$('cidr').value||0));
    const mask=cidr===0?0:(0xFFFFFFFF<<(32-cidr))>>>0;
    const ip=ipToInt($('ip').value),net=(ip&mask)>>>0,bcast=(net|(~mask>>>0))>>>0;
    const hosts=cidr>=31?0:Math.pow(2,32-cidr)-2;
    $('out').innerHTML=`<div class="kv"><span>Subnet mask</span><b>${intToIp(mask)}</b></div>
    <div class="kv"><span>Network</span><b>${intToIp(net)}/${cidr}</b></div>
    <div class="kv"><span>Broadcast</span><b>${intToIp(bcast)}</b></div>
    <div class="kv"><span>Host pertama–terakhir</span><b>${hosts?intToIp(net+1)+' – '+intToIp(bcast-1):'—'}</b></div>
    <div class="kv"><span>Total host</span><b>${hosts.toLocaleString('id-ID')}</b></div>`;
  };
  $('ip').addEventListener('input',calc);$('cidr').addEventListener('input',calc);calc();
};

/* ============ BATCH 1: TEKS, DEVELOPER, SCHEMA/SEO, KEAMANAN DASAR ============ */
function ioTool(t,placeholder,actions){
  panel(t,`<label>Input</label><textarea id="txt" placeholder="${esc(placeholder||'')}"></textarea>
  <div class="btns" id="btns"></div><div class="out" id="out">Hasil muncul di sini.</div>
  <div class="btns"><button class="btn" id="cp">Salin hasil</button></div>`);
  actions.forEach(([name,fn],i)=>{
    const b=document.createElement('button');b.className='btn'+(i===0?' primary':'');b.textContent=name;
    b.onclick=async()=>{try{$('out').textContent=await fn($('txt').value);}catch(e){$('out').textContent='Error: '+e.message;}};
    $('btns').appendChild(b);
  });
  $('cp').onclick=e=>copyText($('out').textContent,e.target);
}
function formTool(t,fields,build){
  const html=fields.map(([id,label,type,ph])=>{
    if(type==='textarea')return `<label>${label}</label><textarea id="f_${id}" placeholder="${esc(ph||'')}"></textarea>`;
    if(type&&type.startsWith('select:')){
      const opts=type.slice(7).split('|').map(o=>`<option>${esc(o)}</option>`).join('');
      return `<label>${label}</label><select id="f_${id}">${opts}</select>`;
    }
    return `<label>${label}</label><input type="${type||'text'}" id="f_${id}" placeholder="${esc(ph||'')}">`;
  }).join('');
  panel(t,html+`<div class="out" id="out">Isi form di atas, hasil otomatis muncul.</div>
  <div class="btns"><button class="btn" id="cp">Salin hasil</button></div>`);
  const run=()=>{
    const v={};fields.forEach(([id])=>v[id]=$('f_'+id).value.trim());
    try{$('out').textContent=build(v);}catch(e){$('out').textContent='Error: '+e.message;}
  };
  fields.forEach(([id])=>$('f_'+id).addEventListener('input',run));run();
  $('cp').onclick=e=>copyText($('out').textContent,e.target);
}
const lines=s=>s.split('\n').map(x=>x.trim()).filter(Boolean);
const ldScript=obj=>'<script type="application/ld+json">\n'+JSON.stringify(obj,null,2)+'\n<'+'/script>';
const cleanObj=o=>{Object.keys(o).forEach(k=>{if(o[k]===''||o[k]==null||(Array.isArray(o[k])&&!o[k].length))delete o[k];});return o;};

/* ---- Developer: viewer & minifier/formatter ---- */
LIVE['html-viewer']=t=>{
  panel(t,`<label>Kode HTML</label><textarea id="txt"><h1 style="font-family:sans-serif">Halo dunia!</h1>
<p>Ubah kode ini, preview-nya langsung berubah.</p></textarea>
  <label>Preview</label>
  <iframe id="frame" sandbox="" style="width:100%;height:320px;border:1px solid var(--border);border-radius:12px;background:#fff"></iframe>`);
  const upd=()=>{$('frame').srcdoc=$('txt').value;};
  $('txt').addEventListener('input',upd);upd();
};
LIVE['json-minifier']=t=>ioTool(t,'{"nama": "Airi", "level": 10}',[
  ['Minify',s=>JSON.stringify(JSON.parse(s))],
  ['Format',s=>JSON.stringify(JSON.parse(s),null,2)],
]);
function stripJsComments(s){
  let out='',i=0,state=null;
  while(i<s.length){
    const c=s[i],n=s[i+1];
    if(state){out+=c;if(c==='\\'){out+=n||'';i+=2;continue;}if(c===state)state=null;i++;continue;}
    if(c==='"'||c==="'"||c==='`'){state=c;out+=c;i++;continue;}
    if(c==='/'&&n==='/'){while(i<s.length&&s[i]!=='\n')i++;continue;}
    if(c==='/'&&n==='*'){i+=2;while(i<s.length&&!(s[i]==='*'&&s[i+1]==='/'))i++;i+=2;continue;}
    out+=c;i++;
  }
  return out;
}
LIVE['javascript-minifier']=t=>ioTool(t,'// komentar\nfunction halo(nama) {\n  return "Halo " + nama;\n}',[
  ['Minify',s=>stripJsComments(s).replace(/\s+/g,' ')
    .replace(/\s*([{}();,:=+\-*\/%<>!&|?\[\]])\s*/g,'$1')
    .replace(/;}/g,'}').trim()],
]);
LIVE['javascript-formatter']=t=>ioTool(t,'function halo(nama){if(nama){return "Halo "+nama;}return "Halo";}',[
  ['Format',s=>{
    const src=stripJsComments(s);let out='',indent=0,state=null,lineStart=true;
    const pad=()=> '  '.repeat(Math.max(0,indent));
    for(let i=0;i<src.length;i++){
      const c=src[i];
      if(state){out+=c;if(c==='\\'){out+=src[++i]||'';}else if(c===state)state=null;continue;}
      if(c==='"'||c==="'"||c==='`'){if(lineStart){out+=pad();lineStart=false;}state=c;out+=c;continue;}
      if(c==='{' ){out+=' {\n';indent++;lineStart=true;continue;}
      if(c==='}'){indent--;out+=(lineStart?'':'\n')+pad()+'}\n';lineStart=true;continue;}
      if(c===';'){out+=';\n';lineStart=true;continue;}
      if(c==='\n'){if(!lineStart){out+='\n';lineStart=true;}continue;}
      if(lineStart&&/\s/.test(c))continue;
      if(lineStart){out+=pad();lineStart=false;}
      out+=c;
    }
    return out.replace(/\n{3,}/g,'\n\n').trim();
  }],
]);
LIVE['css-minifier']=t=>ioTool(t,'body {\n  color: #333;\n  margin: 0;\n}',[
  ['Minify',s=>s.replace(/\/\*[\s\S]*?\*\//g,'').replace(/\s+/g,' ')
    .replace(/\s*([{}:;,>])\s*/g,'$1').replace(/;}/g,'}').trim()],
]);
LIVE['css-formatter']=t=>ioTool(t,'body{color:#333;margin:0}h1{font-size:24px}',[
  ['Format',s=>s.replace(/\/\*[\s\S]*?\*\//g,'')
    .replace(/\s*{\s*/g,' {\n  ').replace(/;\s*/g,';\n  ')
    .replace(/\s*}\s*/g,'\n}\n\n').replace(/  \n/g,'').trim()],
]);

/* ---- Developer: converter data ---- */
function parseCSV(s){
  const rows=[];let row=[],cell='',inQ=false;
  for(let i=0;i<s.length;i++){
    const c=s[i];
    if(inQ){if(c==='"'){if(s[i+1]==='"'){cell+='"';i++;}else inQ=false;}else cell+=c;}
    else if(c==='"')inQ=true;
    else if(c===','){row.push(cell);cell='';}
    else if(c==='\n'){row.push(cell);rows.push(row);row=[];cell='';}
    else if(c!=='\r')cell+=c;
  }
  if(cell!==''||row.length){row.push(cell);rows.push(row);}
  return rows.filter(r=>r.some(c=>c.trim()!==''));
}
const csvCell=v=>{const s=v==null?'':(typeof v==='object'?JSON.stringify(v):String(v));
  return /[",\n]/.test(s)?'"'+s.replace(/"/g,'""')+'"':s;};
LIVE['json-to-csv']=t=>ioTool(t,'[{"nama":"Airi","level":10},{"nama":"Bima","level":7}]',[
  ['Konversi ke CSV',s=>{
    let data=JSON.parse(s);if(!Array.isArray(data))data=[data];
    const keys=[...new Set(data.flatMap(o=>Object.keys(o)))];
    return [keys.join(','),...data.map(o=>keys.map(k=>csvCell(o[k])).join(','))].join('\n');
  }],
]);
LIVE['csv-to-json']=t=>ioTool(t,'nama,level\nAiri,10\nBima,7',[
  ['Konversi ke JSON',s=>{
    const rows=parseCSV(s);if(rows.length<2)throw new Error('Butuh baris header + minimal 1 baris data.');
    const head=rows[0].map(h=>h.trim());
    const infer=v=>{v=v.trim();if(v==='')return null;if(v==='true')return true;if(v==='false')return false;
      const n=Number(v);return isNaN(n)?v:n;};
    return JSON.stringify(rows.slice(1).map(r=>Object.fromEntries(head.map((h,i)=>[h,infer(r[i]??'')]))),null,2);
  }],
]);
function toYAML(v,indent=0){
  const pad='  '.repeat(indent);
  if(v===null)return 'null';
  if(Array.isArray(v)){
    if(!v.length)return '[]';
    return v.map(item=>{
      if(item&&typeof item==='object')return pad+'-\n'+toYAML(item,indent+1);
      return pad+'- '+toYAML(item,0);
    }).join('\n');
  }
  if(typeof v==='object'){
    const ks=Object.keys(v);if(!ks.length)return '{}';
    return ks.map(k=>{
      const val=v[k];
      if(val&&typeof val==='object')return pad+k+':\n'+toYAML(val,indent+1);
      return pad+k+': '+toYAML(val,0);
    }).join('\n');
  }
  if(typeof v==='string')return /[:#\n]|^\s|\s$/.test(v)||v===''?JSON.stringify(v):v;
  return String(v);
}
LIVE['json-to-yaml']=t=>ioTool(t,'{"nama":"Airi","skill":["gambar","animasi"]}',[
  ['Konversi ke YAML',s=>toYAML(JSON.parse(s))],
]);
function parseYAML(s){
  const rows=s.split('\n').filter(r=>r.trim()&&!r.trim().startsWith('#'))
    .map(r=>({indent:r.match(/^ */)[0].length,text:r.trim()}));
  let i=0;
  const scalar=v=>{
    v=v.trim();
    if(v==='null'||v==='~')return null;if(v==='true')return true;if(v==='false')return false;
    if(/^".*"$/.test(v)||/^'.*'$/.test(v))return v.slice(1,-1);
    if(v.startsWith('[')&&v.endsWith(']'))return v.slice(1,-1).split(',').map(x=>scalar(x)).filter(x=>x!=='');
    const n=Number(v);return v!==''&&!isNaN(n)?n:v;
  };
  function block(indent){
    if(i>=rows.length)return null;
    if(rows[i].text.startsWith('- ')){
      const arr=[];
      while(i<rows.length&&rows[i].indent===indent&&rows[i].text.startsWith('- ')){
        const rest=rows[i].text.slice(2);i++;
        if(rest.includes(': ')||rest.endsWith(':')){
          const obj={};const [k,...restV]=rest.split(':');obj[k.trim()]=scalar(restV.join(':'));
          if(i<rows.length&&rows[i].indent>indent)Object.assign(obj,block(rows[i].indent));
          arr.push(obj);
        }else if(rest===''){arr.push(block(rows[i]?rows[i].indent:indent+2));}
        else arr.push(scalar(rest));
      }
      return arr;
    }
    const obj={};
    while(i<rows.length&&rows[i].indent===indent&&!rows[i].text.startsWith('- ')){
      const idx=rows[i].text.indexOf(':');
      if(idx<0)throw new Error('Baris YAML tidak valid: '+rows[i].text);
      const key=rows[i].text.slice(0,idx).trim(),val=rows[i].text.slice(idx+1).trim();i++;
      obj[key]=val===''
        ?(i<rows.length&&rows[i].indent>indent?block(rows[i].indent):null)
        :scalar(val);
    }
    return obj;
  }
  return block(rows.length?rows[0].indent:0);
}
LIVE['yaml-to-json']=t=>ioTool(t,'nama: Airi\nlevel: 10\nskill:\n  - gambar\n  - animasi',[
  ['Konversi ke JSON',s=>JSON.stringify(parseYAML(s),null,2)],
]);
const xmlEsc=s=>String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;');
function jsonToXML(v,name='root',indent=0){
  const pad='  '.repeat(indent),tag=name.replace(/[^A-Za-z0-9_-]/g,'_');
  if(Array.isArray(v))return v.map(item=>jsonToXML(item,tag,indent)).join('\n');
  if(v&&typeof v==='object'){
    const inner=Object.entries(v).map(([k,val])=>jsonToXML(val,k,indent+1)).join('\n');
    return `${pad}<${tag}>\n${inner}\n${pad}</${tag}>`;
  }
  return `${pad}<${tag}>${xmlEsc(v??'')}</${tag}>`;
}
LIVE['json-to-xml']=t=>ioTool(t,'{"produk":{"nama":"Emote Pack","harga":10}}',[
  ['Konversi ke XML',s=>'<?xml version="1.0" encoding="UTF-8"?>\n'+jsonToXML(JSON.parse(s))],
]);
LIVE['xml-to-json']=t=>ioTool(t,'<produk><nama>Emote Pack</nama><harga>10</harga></produk>',[
  ['Konversi ke JSON',s=>{
    const doc=new DOMParser().parseFromString(s,'text/xml');
    if(doc.querySelector('parsererror'))throw new Error('XML tidak valid.');
    const conv=node=>{
      const obj={};
      [...node.attributes].forEach(a=>obj['@'+a.name]=a.value);
      [...node.children].forEach(ch=>{
        const val=conv(ch);
        if(obj[ch.tagName]!==undefined)obj[ch.tagName]=[].concat(obj[ch.tagName],val);
        else obj[ch.tagName]=val;
      });
      const text=[...node.childNodes].filter(n=>n.nodeType===3).map(n=>n.textContent.trim()).join('');
      if(!Object.keys(obj).length)return text;
      if(text)obj['#text']=text;
      return obj;
    };
    return JSON.stringify({[doc.documentElement.tagName]:conv(doc.documentElement)},null,2);
  }],
]);
LIVE['html-to-markdown']=t=>ioTool(t,'<h1>Judul</h1><p>Teks <b>tebal</b> dan <a href="https://example.com">link</a></p>',[
  ['Konversi ke Markdown',s=>{
    const doc=new DOMParser().parseFromString(s,'text/html');
    const walk=node=>{
      if(node.nodeType===3)return node.textContent;
      if(node.nodeType!==1)return '';
      const inner=[...node.childNodes].map(walk).join('');
      const tag=node.tagName.toLowerCase();
      if(/^h[1-6]$/.test(tag))return '\n\n'+'#'.repeat(+tag[1])+' '+inner.trim()+'\n\n';
      if(tag==='p'||tag==='div')return '\n\n'+inner.trim()+'\n\n';
      if(tag==='br')return '\n';
      if(tag==='strong'||tag==='b')return '**'+inner+'**';
      if(tag==='em'||tag==='i')return '*'+inner+'*';
      if(tag==='code')return '`'+inner+'`';
      if(tag==='pre')return '\n\n```\n'+node.textContent+'\n```\n\n';
      if(tag==='a')return '['+inner+']('+(node.getAttribute('href')||'')+')';
      if(tag==='img')return '!['+(node.getAttribute('alt')||'')+']('+(node.getAttribute('src')||'')+')';
      if(tag==='li')return '- '+inner.trim()+'\n';
      if(tag==='ul'||tag==='ol')return '\n'+inner+'\n';
      if(tag==='blockquote')return '\n\n> '+inner.trim()+'\n\n';
      if(tag==='hr')return '\n\n---\n\n';
      return inner;
    };
    return walk(doc.body).replace(/\n{3,}/g,'\n\n').trim();
  }],
]);
LIVE['markdown-to-html']=t=>ioTool(t,'# Judul\n\nTeks **tebal** dan [link](https://example.com)\n\n- item satu\n- item dua',[
  ['Konversi ke HTML',s=>{
    const inline=x=>esc(x)
      .replace(/`([^`]+)`/g,'<code>$1</code>')
      .replace(/\*\*([^*]+)\*\*/g,'<strong>$1</strong>')
      .replace(/\*([^*]+)\*/g,'<em>$1</em>')
      .replace(/!\[([^\]]*)\]\(([^)]+)\)/g,'<img src="$2" alt="$1">')
      .replace(/\[([^\]]+)\]\(([^)]+)\)/g,'<a href="$2">$1</a>');
    const out=[];let inList=false,inCode=false,codeBuf=[];
    for(const raw of s.split('\n')){
      const line=raw.trimEnd();
      if(line.trim().startsWith('```')){
        if(inCode){out.push('<pre><code>'+esc(codeBuf.join('\n'))+'</code></pre>');codeBuf=[];}
        inCode=!inCode;continue;
      }
      if(inCode){codeBuf.push(raw);continue;}
      const h=line.match(/^(#{1,6})\s+(.*)/);
      const li=line.match(/^\s*[-*]\s+(.*)/);
      if(li){if(!inList){out.push('<ul>');inList=true;}out.push('  <li>'+inline(li[1])+'</li>');continue;}
      if(inList){out.push('</ul>');inList=false;}
      if(h)out.push(`<h${h[1].length}>${inline(h[2])}</h${h[1].length}>`);
      else if(line.trim()==='---')out.push('<hr>');
      else if(line.trim().startsWith('> '))out.push('<blockquote>'+inline(line.trim().slice(2))+'</blockquote>');
      else if(line.trim())out.push('<p>'+inline(line.trim())+'</p>');
    }
    if(inList)out.push('</ul>');
    return out.join('\n');
  }],
]);

/* ---- Teks: ASCII art ---- */
LIVE['ascii-art']=t=>{
  panel(t,`<label>Teks (singkat saja, maks ±12 karakter)</label><input type="text" id="txt" value="JAKOWI" maxlength="16">
  <label>Karakter pengisi</label><input type="text" id="ch" value="█" maxlength="2">
  <div class="out" id="out" style="font-family:monospace;font-size:11px;line-height:1.1;white-space:pre;overflow:auto"></div>
  <div class="btns"><button class="btn" id="cp">Salin</button></div>`);
  const gen=()=>{
    const text=($('txt').value||' ').toUpperCase(),fill=$('ch').value||'█';
    const cv=document.createElement('canvas'),ctx=cv.getContext('2d');
    ctx.font='bold 20px monospace';
    const w=Math.ceil(ctx.measureText(text).width)+4,h=26;
    cv.width=w;cv.height=h;
    ctx.font='bold 20px monospace';ctx.fillStyle='#000';ctx.fillText(text,2,20);
    const px=ctx.getImageData(0,0,w,h).data,rows=[];
    for(let y=0;y<h;y++){
      let row='';
      for(let x=0;x<w;x++)row+=px[(y*w+x)*4+3]>100?fill:' ';
      if(row.trim())rows.push(row.replace(/\s+$/,''));
    }
    $('out').textContent=rows.join('\n');
  };
  $('txt').addEventListener('input',gen);$('ch').addEventListener('input',gen);gen();
  $('cp').onclick=e=>copyText($('out').textContent,e.target);
};

/* ---- Keamanan dasar ---- */
LIVE['jwt-decoder']=t=>ioTool(t,'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.…',[
  ['Decode JWT',s=>{
    const parts=s.trim().split('.');
    if(parts.length<2)throw new Error('Format JWT tidak valid (butuh header.payload.signature).');
    const dec=p=>JSON.parse(new TextDecoder().decode(
      Uint8Array.from(atob(p.replace(/-/g,'+').replace(/_/g,'/').padEnd(Math.ceil(p.length/4)*4,'=')),c=>c.charCodeAt(0))));
    const header=dec(parts[0]),payload=dec(parts[1]);
    let extra='';
    if(payload.exp)extra='\n\nKedaluwarsa: '+new Date(payload.exp*1000).toLocaleString('id-ID')
      +(payload.exp*1000<Date.now()?' (SUDAH LEWAT)':' (masih berlaku)');
    return 'HEADER:\n'+JSON.stringify(header,null,2)+'\n\nPAYLOAD:\n'+JSON.stringify(payload,null,2)+extra
      +'\n\nCatatan: decode tidak memverifikasi signature.';
  }],
]);
LIVE['csp-generator']=t=>formTool(t,[
  ['default','default-src','text',"'self'"],
  ['script','script-src','text',"'self' https://cdn.example.com"],
  ['style','style-src','text',"'self' 'unsafe-inline'"],
  ['img','img-src','text',"'self' data: https:"],
  ['font','font-src','text',"'self' https://fonts.gstatic.com"],
  ['connect','connect-src','text',"'self' https://api.example.com"],
  ['frame','frame-ancestors','text',"'none'"],
],v=>{
  const parts=Object.entries(v).filter(([,val])=>val).map(([k,val])=>k+'-src '+val);
  if(!parts.length)return 'Isi minimal satu directive.';
  return '<meta http-equiv="Content-Security-Policy" content="'+parts.join('; ')+'">\n\n'
    +'Atau sebagai header server:\nContent-Security-Policy: '+parts.join('; ');
});
LIVE['hmac-generator']=t=>{
  panel(t,`<label>Pesan</label><textarea id="msg"></textarea>
  <label>Kunci rahasia</label><input type="text" id="key">
  <label>Algoritma</label><select id="algo"><option>SHA-256</option><option>SHA-1</option><option>SHA-384</option><option>SHA-512</option></select>
  <div class="btns"><button class="btn primary" id="gen">Buat HMAC</button>
  <button class="btn" id="cp">Salin</button></div>
  <div class="out" id="out">Hasil muncul di sini.</div>`);
  $('gen').onclick=async()=>{
    if(!$('key').value){$('out').textContent='Isi kunci rahasia dulu ya.';return;}
    try{
      const enc=new TextEncoder();
      const key=await crypto.subtle.importKey('raw',enc.encode($('key').value),
        {name:'HMAC',hash:$('algo').value},false,['sign']);
      const sig=await crypto.subtle.sign('HMAC',key,enc.encode($('msg').value));
      $('out').textContent=[...new Uint8Array(sig)].map(b=>b.toString(16).padStart(2,'0')).join('');
    }catch(e){$('out').textContent='Error: '+e.message;}
  };
  $('cp').onclick=e=>copyText($('out').textContent,e.target);
};
LIVE['encryption']=t=>{
  panel(t,`<label>Teks</label><textarea id="txt"></textarea>
  <label>Password</label><input type="text" id="pw">
  <div class="btns"><button class="btn primary" id="enc">Enkripsi (AES-GCM)</button>
  <button class="btn" id="dec">Dekripsi</button><button class="btn" id="cp">Salin hasil</button></div>
  <div class="out" id="out">Hasil muncul di sini. Semua proses di browser, password tidak dikirim ke mana pun.</div>`);
  const b64=buf=>bytesToB64(new Uint8Array(buf));
  const unb64=s=>Uint8Array.from(atob(s),c=>c.charCodeAt(0));
  async function deriveKey(pw,salt){
    const base=await crypto.subtle.importKey('raw',new TextEncoder().encode(pw),'PBKDF2',false,['deriveKey']);
    return crypto.subtle.deriveKey({name:'PBKDF2',salt,iterations:150000,hash:'SHA-256'},
      base,{name:'AES-GCM',length:256},false,['encrypt','decrypt']);
  }
  $('enc').onclick=async()=>{
    try{
      const salt=crypto.getRandomValues(new Uint8Array(16)),iv=crypto.getRandomValues(new Uint8Array(12));
      const key=await deriveKey($('pw').value,salt);
      const ct=await crypto.subtle.encrypt({name:'AES-GCM',iv},key,new TextEncoder().encode($('txt').value));
      $('out').textContent=JSON.stringify({v:1,salt:b64(salt),iv:b64(iv),data:b64(ct)});
    }catch(e){$('out').textContent='Error: '+e.message;}
  };
  $('dec').onclick=async()=>{
    try{
      const o=JSON.parse($('txt').value);
      const key=await deriveKey($('pw').value,unb64(o.salt));
      const pt=await crypto.subtle.decrypt({name:'AES-GCM',iv:unb64(o.iv)},key,unb64(o.data));
      $('out').textContent=new TextDecoder().decode(pt);
    }catch(e){$('out').textContent='Gagal dekripsi — password salah atau data rusak.';}
  };
  $('cp').onclick=e=>copyText($('out').textContent,e.target);
};
LIVE['security-headers']=t=>ioTool(t,'Tempel header respons website di sini, contoh:\nStrict-Transport-Security: max-age=31536000\nX-Content-Type-Options: nosniff',[
  ['Analisa header',s=>{
    const checks=[
      ['strict-transport-security','HSTS — memaksa HTTPS'],
      ['content-security-policy','CSP — membatasi sumber script/style'],
      ['x-content-type-options','Anti MIME-sniffing (nosniff)'],
      ['x-frame-options','Anti clickjacking (atau CSP frame-ancestors)'],
      ['referrer-policy','Kontrol info referrer'],
      ['permissions-policy','Batasi fitur browser (kamera, lokasi, dll)'],
    ];
    const low=s.toLowerCase();
    return checks.map(([h,desc])=>(low.includes(h)?'✓ ':'✗ ')+h+' — '+desc).join('\n')
      +'\n\nSkor: '+checks.filter(([h])=>low.includes(h)).length+'/'+checks.length;
  }],
]);

/* ---- Schema generator ---- */
LIVE['schema-generator']=t=>formTool(t,[
  ['type','Tipe schema','select:WebSite|Organization|Person|Product|Article|LocalBusiness'],
  ['name','Nama','text','JakowiTools'],
  ['desc','Deskripsi','textarea','Tools online gratis'],
  ['url','URL','text','https://example.com'],
  ['image','URL gambar','text','https://example.com/logo.png'],
],v=>ldScript(cleanObj({'@context':'https://schema.org','@type':v.type,name:v.name,description:v.desc,url:v.url,image:v.image})));
LIVE['product-schema']=t=>formTool(t,[
  ['name','Nama produk','text','Emote Pack Kucing Astronot'],
  ['desc','Deskripsi','textarea','6 emote Twitch & Discord'],
  ['image','URL gambar','text','https://example.com/produk.jpg'],
  ['brand','Brand','text','JAKOWI'],
  ['sku','SKU','text',''],
  ['price','Harga','number','10'],
  ['currency','Mata uang','select:USD|IDR|EUR|SGD|MYR'],
  ['avail','Ketersediaan','select:InStock|OutOfStock|PreOrder'],
],v=>ldScript(cleanObj({'@context':'https://schema.org','@type':'Product',name:v.name,description:v.desc,
  image:v.image,brand:v.brand?{'@type':'Brand',name:v.brand}:undefined,sku:v.sku,
  offers:cleanObj({'@type':'Offer',price:v.price,priceCurrency:v.currency,
    availability:'https://schema.org/'+v.avail})})));
LIVE['faq-schema']=t=>formTool(t,[
  ['pairs','Tanya | Jawab (satu pasang per baris)','textarea','Apakah gratis? | Ya, 100% gratis.\nPerlu daftar? | Tidak perlu.'],
],v=>{
  const items=lines(v.pairs).map(l=>{const [q,...a]=l.split('|');
    return {'@type':'Question',name:(q||'').trim(),
      acceptedAnswer:{'@type':'Answer',text:a.join('|').trim()}};})
    .filter(x=>x.name&&x.acceptedAnswer.text);
  return items.length?ldScript({'@context':'https://schema.org','@type':'FAQPage',mainEntity:items})
    :'Isi minimal satu baris format: Pertanyaan | Jawaban';
});
LIVE['article-schema']=t=>formTool(t,[
  ['headline','Judul artikel','text',''],
  ['desc','Deskripsi','textarea',''],
  ['author','Penulis','text',''],
  ['date','Tanggal terbit','text','2026-12-11'],
  ['image','URL gambar','text',''],
  ['publisher','Penerbit','text',''],
],v=>ldScript(cleanObj({'@context':'https://schema.org','@type':'Article',headline:v.headline,
  description:v.desc,image:v.image,datePublished:v.date,
  author:v.author?{'@type':'Person',name:v.author}:undefined,
  publisher:v.publisher?{'@type':'Organization',name:v.publisher}:undefined})));
LIVE['local-business-schema']=t=>formTool(t,[
  ['name','Nama bisnis','text',''],
  ['desc','Deskripsi','textarea',''],
  ['address','Alamat','text','Jl. Contoh No. 1, Jakarta'],
  ['phone','Telepon','text','+62-812-3456-7890'],
  ['url','URL','text',''],
  ['hours','Jam buka','text','Mo-Fr 09:00-17:00'],
  ['price','Kisaran harga','text','$$'],
],v=>ldScript(cleanObj({'@context':'https://schema.org','@type':'LocalBusiness',name:v.name,
  description:v.desc,address:v.address,telephone:v.phone,url:v.url,
  openingHours:v.hours,priceRange:v.price})));
LIVE['breadcrumb-schema']=t=>formTool(t,[
  ['items','Nama | URL (satu per baris, urut dari beranda)','textarea','Beranda | https://example.com\nTools | https://example.com/tools'],
],v=>{
  const items=lines(v.items).map((l,i)=>{const [name,...u]=l.split('|');
    return {'@type':'ListItem',position:i+1,name:(name||'').trim(),item:u.join('|').trim()};})
    .filter(x=>x.name);
  return items.length?ldScript({'@context':'https://schema.org','@type':'BreadcrumbList',itemListElement:items})
    :'Isi minimal satu baris format: Nama | URL';
});
LIVE['review-schema']=t=>formTool(t,[
  ['item','Yang diulas','text',''],
  ['author','Pengulas','text',''],
  ['rating','Rating (1-5)','number','5'],
  ['body','Isi ulasan','textarea',''],
],v=>ldScript(cleanObj({'@context':'https://schema.org','@type':'Review',
  itemReviewed:v.item?{'@type':'Thing',name:v.item}:undefined,
  author:v.author?{'@type':'Person',name:v.author}:undefined,
  reviewRating:v.rating?{'@type':'Rating',ratingValue:v.rating,bestRating:'5'}:undefined,
  reviewBody:v.body})));
LIVE['video-schema']=t=>formTool(t,[
  ['name','Judul video','text',''],
  ['desc','Deskripsi','textarea',''],
  ['thumb','URL thumbnail','text',''],
  ['date','Tanggal upload','text','2026-12-11'],
  ['duration','Durasi ISO 8601','text','PT1M30S'],
  ['url','URL video','text',''],
],v=>ldScript(cleanObj({'@context':'https://schema.org','@type':'VideoObject',name:v.name,
  description:v.desc,thumbnailUrl:v.thumb,uploadDate:v.date,duration:v.duration,contentUrl:v.url})));
LIVE['event-schema']=t=>formTool(t,[
  ['name','Nama acara','text',''],
  ['desc','Deskripsi','textarea',''],
  ['start','Mulai','text','2026-12-20T19:00'],
  ['end','Selesai','text','2026-12-20T21:00'],
  ['location','Lokasi','text',''],
  ['url','URL acara','text',''],
],v=>ldScript(cleanObj({'@context':'https://schema.org','@type':'Event',name:v.name,description:v.desc,
  startDate:v.start,endDate:v.end,
  location:v.location?{'@type':'Place',name:v.location}:undefined,url:v.url})));
LIVE['recipe-schema']=t=>formTool(t,[
  ['name','Nama resep','text',''],
  ['desc','Deskripsi','textarea',''],
  ['author','Penulis','text',''],
  ['prep','Waktu persiapan','text','PT15M'],
  ['cook','Waktu masak','text','PT30M'],
  ['ingredients','Bahan (satu per baris)','textarea','200g tepung\n2 butir telur'],
  ['steps','Langkah (satu per baris)','textarea','Campur bahan kering\nPanggang 30 menit'],
],v=>ldScript(cleanObj({'@context':'https://schema.org','@type':'Recipe',name:v.name,description:v.desc,
  author:v.author?{'@type':'Person',name:v.author}:undefined,prepTime:v.prep,cookTime:v.cook,
  recipeIngredient:lines(v.ingredients),
  recipeInstructions:lines(v.steps).map(s=>({'@type':'HowToStep',text:s}))})));
LIVE['course-schema']=t=>formTool(t,[
  ['name','Nama kursus','text',''],
  ['desc','Deskripsi','textarea',''],
  ['provider','Penyelenggara','text',''],
  ['url','URL kursus','text',''],
],v=>ldScript(cleanObj({'@context':'https://schema.org','@type':'Course',name:v.name,description:v.desc,
  provider:v.provider?{'@type':'Organization',name:v.provider,sameAs:v.url}:undefined})));
LIVE['howto-schema']=t=>formTool(t,[
  ['name','Judul panduan','text','Cara membuat emote Twitch'],
  ['desc','Deskripsi','textarea',''],
  ['steps','Langkah (satu per baris)','textarea','Gambar karakter\nExport PNG 112x112\nUpload ke Twitch'],
],v=>ldScript(cleanObj({'@context':'https://schema.org','@type':'HowTo',name:v.name,description:v.desc,
  step:lines(v.steps).map((s,i)=>({'@type':'HowToStep',position:i+1,name:s,text:s}))})));
LIVE['job-posting-schema']=t=>formTool(t,[
  ['title','Jabatan','text','Illustrator'],
  ['desc','Deskripsi pekerjaan','textarea',''],
  ['date','Tanggal posting','text','2026-12-11'],
  ['company','Perusahaan','text',''],
  ['location','Lokasi','text','Jakarta, Indonesia'],
  ['type','Tipe','select:FULL_TIME|PART_TIME|CONTRACTOR|INTERN|REMOTE'],
],v=>ldScript(cleanObj({'@context':'https://schema.org','@type':'JobPosting',title:v.title,
  description:v.desc,datePosted:v.date,employmentType:v.type,
  hiringOrganization:v.company?{'@type':'Organization',name:v.company}:undefined,
  jobLocation:v.location?{'@type':'Place',address:v.location}:undefined})));

/* ---- SEO tools ---- */
LIVE['meta-tag-generator']=t=>formTool(t,[
  ['title','Title','text',''],
  ['desc','Meta description','textarea',''],
  ['keywords','Keywords (pisah koma)','text',''],
  ['author','Author','text',''],
  ['robots','Robots','select:index, follow|noindex, follow|index, nofollow|noindex, nofollow'],
  ['canonical','Canonical URL','text','https://example.com/halaman'],
],v=>{
  const tags=[];
  if(v.title)tags.push('<title>'+esc(v.title)+'</title>');
  if(v.desc)tags.push('<meta name="description" content="'+esc(v.desc)+'">');
  if(v.keywords)tags.push('<meta name="keywords" content="'+esc(v.keywords)+'">');
  if(v.author)tags.push('<meta name="author" content="'+esc(v.author)+'">');
  tags.push('<meta name="robots" content="'+v.robots+'">');
  if(v.canonical)tags.push('<link rel="canonical" href="'+esc(v.canonical)+'">');
  tags.push('<meta name="viewport" content="width=device-width, initial-scale=1">');
  return tags.join('\n');
});
LIVE['robots-txt-generator']=t=>formTool(t,[
  ['agent','User-agent','text','*'],
  ['disallow','Disallow (satu path per baris)','textarea','/admin/\n/private/'],
  ['allow','Allow (satu path per baris)','textarea',''],
  ['sitemap','URL sitemap','text','https://example.com/sitemap.xml'],
],v=>{
  let out='User-agent: '+(v.agent||'*')+'\n';
  lines(v.disallow).forEach(p=>out+='Disallow: '+p+'\n');
  lines(v.allow).forEach(p=>out+='Allow: '+p+'\n');
  if(v.sitemap)out+='\nSitemap: '+v.sitemap+'\n';
  return out;
});
LIVE['sitemap-generator']=t=>formTool(t,[
  ['urls','URL (satu per baris)','textarea','https://example.com/\nhttps://example.com/tools'],
  ['freq','Change frequency','select:weekly|daily|monthly|yearly|always|never'],
  ['priority','Priority','select:0.8|1.0|0.5|0.3'],
],v=>{
  const urls=lines(v.urls);
  if(!urls.length)return 'Isi minimal satu URL.';
  const today=new Date().toISOString().slice(0,10);
  return '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n'
    +urls.map(u=>'  <url>\n    <loc>'+esc(u)+'</loc>\n    <lastmod>'+today+'</lastmod>\n    <changefreq>'
      +v.freq+'</changefreq>\n    <priority>'+v.priority+'</priority>\n  </url>').join('\n')
    +'\n</urlset>';
});
LIVE['keyword-density']=t=>{
  panel(t,`<label>Teks / artikel</label><textarea id="txt"></textarea>
  <label>Kata kunci spesifik (opsional)</label><input type="text" id="kw">
  <div class="btns"><button class="btn primary" id="run">Analisa</button></div>
  <div class="out" id="out">Hasil muncul di sini.</div>`);
  $('run').onclick=()=>{
    const words=($('txt').value.toLowerCase().match(/[\p{L}\p{N}]+/gu)||[]);
    if(!words.length){$('out').textContent='Teks kosong.';return;}
    const freq={};words.forEach(w=>{if(w.length>2)freq[w]=(freq[w]||0)+1;});
    const top=Object.entries(freq).sort((a,b)=>b[1]-a[1]).slice(0,15);
    let out='Total kata: '+words.length+'\n\nKata tersering:\n'
      +top.map(([w,n])=>w+': '+n+'x ('+(n/words.length*100).toFixed(2)+'%)').join('\n');
    const kw=$('kw').value.trim().toLowerCase();
    if(kw){
      const count=($('txt').value.toLowerCase().split(kw).length-1);
      out+='\n\nKata kunci "'+kw+'": '+count+'x, densitas '+(count/words.length*100).toFixed(2)+'%'
        +(count/words.length>0.03?' — agak tinggi, hati-hati keyword stuffing.':' — aman.');
    }
    $('out').textContent=out;
  };
};
function lengthChecker(t,idealMin,idealMax,label){
  panel(t,`<label>${label}</label><textarea id="txt"></textarea>
  <div class="out" id="out">Mulai mengetik…</div>`);
  $('txt').addEventListener('input',e=>{
    const n=e.target.value.length;
    const status=n===0?'—':n<idealMin?'Terlalu pendek':n>idealMax?'Terlalu panjang, berisiko terpotong di Google':'Ideal ✓';
    $('out').textContent=n+' karakter (ideal '+idealMin+'–'+idealMax+')\nStatus: '+status;
  });
}
LIVE['title-checker']=t=>lengthChecker(t,30,60,'Title halaman');
LIVE['meta-description-checker']=t=>lengthChecker(t,120,160,'Meta description');
LIVE['og-tag-generator']=t=>formTool(t,[
  ['title','og:title','text',''],
  ['desc','og:description','textarea',''],
  ['image','og:image','text','https://example.com/gambar.jpg'],
  ['url','og:url','text','https://example.com/halaman'],
  ['type','og:type','select:website|article|product|video.other'],
  ['site','og:site_name','text',''],
],v=>Object.entries({title:v.title,description:v.desc,image:v.image,url:v.url,type:v.type,site_name:v.site})
  .filter(([,val])=>val)
  .map(([k,val])=>'<meta property="og:'+k+'" content="'+esc(val)+'">').join('\n')||'Isi form di atas.');
LIVE['twitter-card-generator']=t=>formTool(t,[
  ['card','Card type','select:summary_large_image|summary|app|player'],
  ['title','twitter:title','text',''],
  ['desc','twitter:description','textarea',''],
  ['image','twitter:image','text',''],
  ['site','twitter:site','text','@username'],
],v=>['<meta name="twitter:card" content="'+v.card+'">',
  ...Object.entries({title:v.title,description:v.desc,image:v.image,site:v.site})
    .filter(([,val])=>val)
    .map(([k,val])=>'<meta name="twitter:'+k+'" content="'+esc(val)+'">')].join('\n'));
LIVE['htaccess-generator']=t=>{
  const opts=[
    ['https','Paksa HTTPS','RewriteEngine On\nRewriteCond %{HTTPS} off\nRewriteRule ^(.*)$ https://%{HTTP_HOST}%{REQUEST_URI} [L,R=301]'],
    ['www','Paksa www','RewriteEngine On\nRewriteCond %{HTTP_HOST} !^www\\. [NC]\nRewriteRule ^(.*)$ https://www.%{HTTP_HOST}%{REQUEST_URI} [L,R=301]'],
    ['nonwww','Hilangkan www','RewriteEngine On\nRewriteCond %{HTTP_HOST} ^www\\.(.*)$ [NC]\nRewriteRule ^(.*)$ https://%1%{REQUEST_URI} [L,R=301]'],
    ['gzip','Kompresi GZIP','<IfModule mod_deflate.c>\n  AddOutputFilterByType DEFLATE text/html text/css application/javascript application/json image/svg+xml\n</IfModule>'],
    ['cache','Browser cache','<IfModule mod_expires.c>\n  ExpiresActive On\n  ExpiresByType image/png "access plus 1 year"\n  ExpiresByType image/jpeg "access plus 1 year"\n  ExpiresByType text/css "access plus 1 month"\n  ExpiresByType application/javascript "access plus 1 month"\n</IfModule>'],
    ['nodir','Matikan directory listing','Options -Indexes'],
    ['headers','Header keamanan dasar','<IfModule mod_headers.c>\n  Header set X-Content-Type-Options "nosniff"\n  Header set X-Frame-Options "SAMEORIGIN"\n  Header set Referrer-Policy "strict-origin-when-cross-origin"\n</IfModule>'],
  ];
  panel(t,`<div class="checks" style="flex-direction:column;gap:10px">`
    +opts.map(([id,label])=>`<label><input type="checkbox" id="h_${id}"> ${label}</label>`).join('')
    +`</div><div class="out" id="out">Centang opsi yang kamu butuhkan.</div>
    <div class="btns"><button class="btn" id="cp">Salin .htaccess</button></div>`);
  const run=()=>{
    const picked=opts.filter(([id])=>$('h_'+id).checked).map(([,label,code])=>'# '+label+'\n'+code);
    $('out').textContent=picked.length?picked.join('\n\n'):'Centang opsi yang kamu butuhkan.';
  };
  opts.forEach(([id])=>$('h_'+id).addEventListener('change',run));
  $('cp').onclick=e=>copyText($('out').textContent,e.target);
};
LIVE['google-serp-preview']=t=>{
  panel(t,`<label>Title</label><input type="text" id="title" value="JakowiTools — Tools Online Gratis">
  <label>URL</label><input type="text" id="url" value="https://example.com/tools">
  <label>Meta description</label><textarea id="desc">Kumpulan tools online gratis: PayPal converter, JSON formatter, dan banyak lagi.</textarea>
  <label>Preview di Google</label>
  <div class="out" style="background:#fff;color:#202124;font-family:arial,sans-serif">
    <div id="pUrl" style="font-size:14px;color:#4d5156"></div>
    <div id="pTitle" style="font-size:20px;color:#1a0dab;line-height:1.3"></div>
    <div id="pDesc" style="font-size:14px;color:#4d5156;line-height:1.5"></div>
  </div>
  <p class="muted" id="note"></p>`);
  const upd=()=>{
    $('pTitle').textContent=$('title').value.slice(0,60)+($('title').value.length>60?'…':'');
    $('pUrl').textContent=$('url').value;
    $('pDesc').textContent=$('desc').value.slice(0,160)+($('desc').value.length>160?'…':'');
    $('note').textContent='Title '+$('title').value.length+'/60 karakter · Description '+$('desc').value.length+'/160 karakter';
  };
  ['title','url','desc'].forEach(id=>$(id).addEventListener('input',upd));upd();
};
LIVE['page-speed-tips']=t=>{
  const tips=[
    'Kompres gambar (WebP, ukuran sesuai tampilannya)',
    'Minify CSS & JavaScript',
    'Aktifkan kompresi GZIP/Brotli di server',
    'Pasang browser cache untuk aset statis',
    'Lazy-load gambar di bawah layar pertama',
    'Kurangi plugin/script pihak ketiga',
    'Pakai CDN untuk file statis',
    'Preload font utama, batasi jumlah font',
    'Hindari redirect berantai',
    'Tunda JavaScript non-kritis (defer/async)',
  ];
  panel(t,`<p class="muted">Centang yang sudah kamu terapkan di websitemu:</p>
  <div class="checks" style="flex-direction:column;gap:10px">`
  +tips.map((tip,i)=>`<label><input type="checkbox" id="tip_${i}"> ${tip}</label>`).join('')
  +`</div><div class="out" id="out"></div>`);
  const run=()=>{
    const done=tips.filter((_,i)=>$('tip_'+i).checked).length;
    $('out').textContent='Skor optimasi dasar: '+done+'/'+tips.length
      +(done===tips.length?' — mantap, tinggal ukur pakai PageSpeed Insights.':' — lanjutkan yang belum dicentang, urut dari atas.');
  };
  tips.forEach((_,i)=>$('tip_'+i).addEventListener('change',run));run();
};


/* ============ BATCH GAMBAR (Canvas, lokal di browser) ============ */
const fmtBytes=n=>n<1024?n+' B':n<1048576?(n/1024).toFixed(1)+' KB':(n/1048576).toFixed(2)+' MB';
function loadImgFile(file){return new Promise((res,rej)=>{
  const url=URL.createObjectURL(file),img=new Image();
  img.onload=()=>{res({img,url});};img.onerror=()=>{URL.revokeObjectURL(url);rej(new Error('File gambar tidak bisa dibaca.'));};
  img.src=url;});}
function downloadBlob(blob,name){const a=document.createElement('a');a.href=URL.createObjectURL(blob);
  a.download=name;a.click();setTimeout(()=>URL.revokeObjectURL(a.href),4000);}
function canvasBlob(cv,type,q){return new Promise(r=>cv.toBlob(r,type,q));}
function drawTo(img,w,h,filter){const cv=document.createElement('canvas');cv.width=Math.max(1,Math.round(w));
  cv.height=Math.max(1,Math.round(h));const ctx=cv.getContext('2d');
  if(filter)ctx.filter=filter;ctx.drawImage(img,0,0,cv.width,cv.height);return cv;}
const baseName=f=>(f?f.name.replace(/\.[^.]+$/,''):'gambar');
function imgTool(t,extra,onReady){
  panel(t,`<label>Pilih gambar</label><input type="file" id="file" accept="image/*">
  <div id="prevWrap" style="margin:10px 0"></div>${extra}
  <div class="out" id="out">Pilih gambar dulu — prosesnya lokal, file tidak di-upload ke mana pun.</div>
  <div class="btns"><button class="btn primary" id="go" disabled>Proses &amp; Download</button></div>`);
  let state=null;
  $('file').addEventListener('change',async e=>{
    const f=e.target.files[0];if(!f)return;
    try{const {img,url}=await loadImgFile(f);state={img,file:f};
      $('prevWrap').innerHTML=`<img src="${url}" alt="" style="max-width:100%;max-height:260px;border-radius:8px">`;
      $('out').textContent=`${f.name} · ${img.naturalWidth}×${img.naturalHeight} px · ${fmtBytes(f.size)}`;
      $('go').disabled=false;if(onReady)onReady(state);
    }catch(err){$('out').textContent=err.message;}
  });
  return ()=>state;
}
const formatSelect=`<label>Format output</label><select id="fmt">
  <option value="image/png">PNG</option><option value="image/jpeg">JPG</option>
  <option value="image/webp">WebP</option></select>
  <label>Kualitas (JPG/WebP): <b id="qLabel">90</b>%</label>
  <input type="range" id="q" min="10" max="100" value="90" style="width:100%">`;
function wireQuality(){const q=$('q');if(q)q.addEventListener('input',e=>$('qLabel').textContent=e.target.value);}
const extOf=m=>m==='image/jpeg'?'jpg':m.split('/')[1];

LIVE['image-converter']=t=>{const get=imgTool(t,formatSelect);wireQuality();
  $('go').onclick=async()=>{const s=get();if(!s)return;const fmt=$('fmt').value;
    const cv=drawTo(s.img,s.img.naturalWidth,s.img.naturalHeight);
    if(fmt==='image/jpeg'){const c2=document.createElement('canvas');c2.width=cv.width;c2.height=cv.height;
      const x=c2.getContext('2d');x.fillStyle='#fff';x.fillRect(0,0,c2.width,c2.height);x.drawImage(cv,0,0);
      downloadBlob(await canvasBlob(c2,fmt,+$('q').value/100),baseName(s.file)+'.jpg');}
    else downloadBlob(await canvasBlob(cv,fmt,+$('q').value/100),baseName(s.file)+'.'+extOf(fmt));
    $('out').textContent='Selesai — file hasil sudah di-download.';};};

LIVE['image-resizer']=t=>{const get=imgTool(t,`
  <div class="row2"><div><label>Lebar (px)</label><input type="number" id="w" min="1"></div>
  <div><label>Tinggi (px)</label><input type="number" id="h" min="1"></div></div>
  <div class="checks"><label><input type="checkbox" id="lock" checked> Kunci rasio aspek</label></div>
  ${formatSelect}`,s=>{$('w').value=s.img.naturalWidth;$('h').value=s.img.naturalHeight;});
  wireQuality();let ratio=0;
  const sync=src=>{const s=get();if(!s||!$('lock').checked)return;ratio=s.img.naturalWidth/s.img.naturalHeight;
    if(src==='w')$('h').value=Math.max(1,Math.round((+$('w').value||1)/ratio));
    else $('w').value=Math.max(1,Math.round((+$('h').value||1)*ratio));};
  $('w').addEventListener('input',()=>sync('w'));$('h').addEventListener('input',()=>sync('h'));
  $('go').onclick=async()=>{const s=get();if(!s)return;const fmt=$('fmt').value;
    const cv=drawTo(s.img,+$('w').value||s.img.naturalWidth,+$('h').value||s.img.naturalHeight);
    downloadBlob(await canvasBlob(cv,fmt,+$('q').value/100),baseName(s.file)+'-'+cv.width+'x'+cv.height+'.'+extOf(fmt));
    $('out').textContent=`Selesai: ${cv.width}×${cv.height} px.`;};};

LIVE['image-compressor']=t=>{const get=imgTool(t,`
  <label>Lebar maksimum (px, 0 = ukuran asli)</label><input type="number" id="maxw" value="1600" min="0">
  <label>Format output</label><select id="fmt"><option value="image/jpeg">JPG</option>
  <option value="image/webp">WebP</option><option value="image/png">PNG</option></select>
  <label>Kualitas: <b id="qLabel">80</b>%</label>
  <input type="range" id="q" min="10" max="100" value="80" style="width:100%">`);
  wireQuality();
  $('go').onclick=async()=>{const s=get();if(!s)return;const fmt=$('fmt').value;
    const maxw=+$('maxw').value||0,scale=maxw&&s.img.naturalWidth>maxw?maxw/s.img.naturalWidth:1;
    const cv=drawTo(s.img,s.img.naturalWidth*scale,s.img.naturalHeight*scale);
    const blob=await canvasBlob(cv,fmt,+$('q').value/100);
    downloadBlob(blob,baseName(s.file)+'-compressed.'+extOf(fmt));
    const pct=s.file.size?Math.round((1-blob.size/s.file.size)*100):0;
    $('out').textContent=`${fmtBytes(s.file.size)} → ${fmtBytes(blob.size)} (${pct>=0?'hemat '+pct+'%':'lebih besar '+Math.abs(pct)+'%, coba turunkan kualitas'}) · ${cv.width}×${cv.height} px`;};};

LIVE['image-cropper']=t=>{const get=imgTool(t,`
  <div class="btns"><button class="btn" id="presetSq" type="button">Kotak tengah 1:1</button>
  <button class="btn" id="preset169" type="button">16:9 tengah</button>
  <button class="btn" id="presetFull" type="button">Penuh</button></div>
  <div class="row2"><div><label>X (px)</label><input type="number" id="cx" value="0" min="0"></div>
  <div><label>Y (px)</label><input type="number" id="cy" value="0" min="0"></div></div>
  <div class="row2"><div><label>Lebar crop</label><input type="number" id="cw" min="1"></div>
  <div><label>Tinggi crop</label><input type="number" id="ch" min="1"></div></div>
  ${formatSelect}`,s=>{$('cw').value=s.img.naturalWidth;$('ch').value=s.img.naturalHeight;
    $('cx').value=0;$('cy').value=0;});
  wireQuality();
  const preset=(rw,rh)=>{const s=get();if(!s)return;const W=s.img.naturalWidth,H=s.img.naturalHeight;
    let w=W,h=W*rh/rw;if(h>H){h=H;w=H*rw/rh;}
    $('cw').value=Math.round(w);$('ch').value=Math.round(h);
    $('cx').value=Math.round((W-w)/2);$('cy').value=Math.round((H-h)/2);};
  $('presetSq').onclick=()=>preset(1,1);$('preset169').onclick=()=>preset(16,9);
  $('presetFull').onclick=()=>{const s=get();if(!s)return;$('cx').value=0;$('cy').value=0;$('cw').value=s.img.naturalWidth;$('ch').value=s.img.naturalHeight;};
  $('go').onclick=async()=>{const s=get();if(!s)return;const fmt=$('fmt').value;
    const x=Math.min(Math.max(0,+$('cx').value||0),s.img.naturalWidth-1),
          y=Math.min(Math.max(0,+$('cy').value||0),s.img.naturalHeight-1),
          w=Math.min(Math.max(1,+$('cw').value||1),s.img.naturalWidth-x),
          h=Math.min(Math.max(1,+$('ch').value||1),s.img.naturalHeight-y);
    const cv=document.createElement('canvas');cv.width=w;cv.height=h;
    cv.getContext('2d').drawImage(s.img,x,y,w,h,0,0,w,h);
    downloadBlob(await canvasBlob(cv,fmt,+$('q').value/100),baseName(s.file)+'-crop.'+extOf(fmt));
    $('out').textContent=`Selesai: crop ${w}×${h} px dari (${x}, ${y}).`;};};

LIVE['image-filters']=t=>{const get=imgTool(t,`
  ${[['bri','Brightness',50,150,100],['con','Contrast',50,150,100],['sat','Saturation',0,200,100],
     ['gry','Grayscale',0,100,0],['sep','Sepia',0,100,0],['blr','Blur (px)',0,10,0]]
     .map(([id,label,mn,mx,v])=>`<label>${label}: <b id="${id}Label">${v}</b></label>
     <input type="range" id="${id}" min="${mn}" max="${mx}" value="${v}" style="width:100%">`).join('')}
  ${formatSelect}`);
  wireQuality();
  const filterStr=()=>`brightness(${$('bri').value}%) contrast(${$('con').value}%) saturate(${$('sat').value}%) grayscale(${$('gry').value}%) sepia(${$('sep').value}%) blur(${$('blr').value}px)`;
  ['bri','con','sat','gry','sep','blr'].forEach(id=>$(id).addEventListener('input',e=>{
    $(id+'Label').textContent=e.target.value;
    const im=document.querySelector('#prevWrap img');if(im)im.style.filter=filterStr();}));
  $('go').onclick=async()=>{const s=get();if(!s)return;const fmt=$('fmt').value;
    const cv=drawTo(s.img,s.img.naturalWidth,s.img.naturalHeight,filterStr());
    downloadBlob(await canvasBlob(cv,fmt,+$('q').value/100),baseName(s.file)+'-filtered.'+extOf(fmt));
    $('out').textContent='Selesai — filter diterapkan di file hasil.';};};

LIVE['image-to-base64']=t=>{
  panel(t,`<label>Pilih gambar</label><input type="file" id="file" accept="image/*">
  <label>Data URL (Base64)</label><textarea id="out" readonly placeholder="Hasil muncul di sini…"></textarea>
  <p class="muted" id="note"></p>
  <div class="btns"><button class="btn" id="cp">Salin Base64</button>
  <button class="btn" id="cpCss">Salin sebagai CSS</button></div>`);
  $('file').addEventListener('change',e=>{const f=e.target.files[0];if(!f)return;
    const r=new FileReader();r.onload=()=>{$('out').value=r.result;
      $('note').textContent=`${f.name} · ${fmtBytes(f.size)} → teks ${fmtBytes(r.result.length)}. Base64 ±33% lebih besar dari file aslinya; cocok untuk ikon kecil, bukan foto besar.`;};
    r.readAsDataURL(f);});
  $('cp').onclick=e=>copyText($('out').value,e.target);
  $('cpCss').onclick=e=>copyText(`background-image:url("${$('out').value}");`,e.target);};

LIVE['base64-to-image']=t=>{
  panel(t,`<label>Tempel Base64 / Data URL</label><textarea id="inp" placeholder="data:image/png;base64,iVBOR… atau Base64 mentah"></textarea>
  <div id="prevWrap" style="margin:10px 0"></div><div class="out" id="out">Preview muncul otomatis.</div>
  <div class="btns"><button class="btn primary" id="go" disabled>Download gambar</button></div>`);
  let blob=null,ext='png';
  $('inp').addEventListener('input',async()=>{
    let v=$('inp').value.trim().replace(/\s/g,'');if(!v)return;
    if(!v.startsWith('data:'))v='data:image/png;base64,'+v;
    const m=v.match(/^data:image\/(\w+);base64,/);ext=m?m[1].replace('jpeg','jpg'):'png';
    try{blob=await (await fetch(v)).blob();
      $('prevWrap').innerHTML=`<img src="${v}" alt="" style="max-width:100%;max-height:300px;border-radius:8px">`;
      $('out').textContent='Valid · '+fmtBytes(blob.size);$('go').disabled=false;
    }catch(e){blob=null;$('go').disabled=true;$('out').textContent='Base64 tidak valid / bukan gambar.';}
  });
  $('go').onclick=()=>{if(blob)downloadBlob(blob,'gambar.'+ext);};};

LIVE['svg-to-png']=t=>{
  panel(t,`<label>File SVG</label><input type="file" id="file" accept=".svg,image/svg+xml">
  <label>atau tempel kode SVG</label><textarea id="code" placeholder="<svg …>…</svg>"></textarea>
  <div class="row2"><div><label>Lebar output (px)</label><input type="number" id="w" value="1024" min="1"></div>
  <div><label>Background</label><select id="bg"><option value="">Transparan</option>
  <option value="#ffffff">Putih</option><option value="#000000">Hitam</option></select></div></div>
  <div class="out" id="out">Pilih file atau tempel kode SVG.</div>
  <div class="btns"><button class="btn primary" id="go">Download PNG</button></div>`);
  $('file').addEventListener('change',async e=>{const f=e.target.files[0];if(!f)return;
    $('code').value=await f.text();$('out').textContent=f.name+' dimuat — klik Download PNG.';});
  $('go').onclick=()=>{const code=$('code').value.trim();
    if(!code.includes('<svg')){$('out').textContent='Kode SVG belum ada / tidak valid.';return;}
    const url=URL.createObjectURL(new Blob([code],{type:'image/svg+xml'})),img=new Image();
    img.onload=async()=>{const w=Math.max(1,+$('w').value||1024);
      const ratio=(img.naturalHeight&&img.naturalWidth)?img.naturalHeight/img.naturalWidth:1;
      const cv=document.createElement('canvas');cv.width=w;cv.height=Math.max(1,Math.round(w*ratio));
      const ctx=cv.getContext('2d');
      if($('bg').value){ctx.fillStyle=$('bg').value;ctx.fillRect(0,0,cv.width,cv.height);}
      ctx.drawImage(img,0,0,cv.width,cv.height);URL.revokeObjectURL(url);
      downloadBlob(await canvasBlob(cv,'image/png'),'svg-'+cv.width+'x'+cv.height+'.png');
      $('out').textContent=`Selesai: PNG ${cv.width}×${cv.height} px.`;};
    img.onerror=()=>{$('out').textContent='SVG gagal dirender — cek kodenya (ukuran width/height di <svg> membantu).';};
    img.src=url;};};

LIVE['favicon-generator']=t=>{
  panel(t,`<label>Dari gambar (opsional)</label><input type="file" id="file" accept="image/*">
  <label>atau teks / emoji</label><input type="text" id="txt" value="J" maxlength="4">
  <div class="row2"><div><label>Warna background</label><input type="color" id="bg" value="#2563eb"></div>
  <div><label>Warna teks</label><input type="color" id="fg" value="#ffffff"></div></div>
  <label>Ukuran</label><select id="size"><option value="32">32×32 (favicon)</option>
  <option value="16">16×16</option><option value="180">180×180 (Apple touch)</option>
  <option value="512">512×512 (PWA)</option></select>
  <div id="prevWrap" style="margin:10px 0"></div><div class="out" id="out"></div>
  <div class="btns"><button class="btn primary" id="go">Download favicon PNG</button></div>
  <p class="muted">Pasang dengan: &lt;link rel="icon" type="image/png" href="favicon.png"&gt;</p>`);
  let img=null;
  const render=()=>{const s=+$('size').value,cv=document.createElement('canvas');
    cv.width=s;cv.height=s;const ctx=cv.getContext('2d');
    ctx.fillStyle=$('bg').value;ctx.fillRect(0,0,s,s);
    if(img){const sc=Math.max(s/img.naturalWidth,s/img.naturalHeight);
      const w=img.naturalWidth*sc,h=img.naturalHeight*sc;
      ctx.drawImage(img,(s-w)/2,(s-h)/2,w,h);}
    else{ctx.fillStyle=$('fg').value;ctx.textAlign='center';ctx.textBaseline='middle';
      ctx.font=`bold ${Math.round(s*0.62)}px system-ui,sans-serif`;
      ctx.fillText($('txt').value||'J',s/2,s/2+s*0.03);}
    $('prevWrap').innerHTML=`<img src="${cv.toDataURL()}" alt="" width="64" height="64" style="border-radius:8px;image-rendering:pixelated">`;
    $('out').textContent=`Preview ${s}×${s} px`+(img?' dari gambar (crop tengah).':' dari teks.');
    return cv;};
  $('file').addEventListener('change',async e=>{const f=e.target.files[0];if(!f)return;
    img=(await loadImgFile(f)).img;render();});
  ['txt','bg','fg','size'].forEach(id=>$(id).addEventListener('input',render));render();
  $('go').onclick=async()=>downloadBlob(await canvasBlob(render(),'image/png'),'favicon-'+$('size').value+'.png');};

LIVE['placeholder-image']=t=>{
  panel(t,`<div class="row2"><div><label>Lebar (px)</label><input type="number" id="w" value="800" min="1"></div>
  <div><label>Tinggi (px)</label><input type="number" id="h" value="450" min="1"></div></div>
  <div class="row2"><div><label>Warna background</label><input type="color" id="bg" value="#cbd5e1"></div>
  <div><label>Warna teks</label><input type="color" id="fg" value="#334155"></div></div>
  <label>Teks (kosong = ukuran)</label><input type="text" id="txt" placeholder="800 × 450">
  <div id="prevWrap" style="margin:10px 0"></div><div class="out" id="out"></div>
  <div class="btns"><button class="btn primary" id="go">Download PNG</button></div>`);
  const render=()=>{const w=Math.min(4000,Math.max(1,+$('w').value||800)),
      h=Math.min(4000,Math.max(1,+$('h').value||450));
    const cv=document.createElement('canvas');cv.width=w;cv.height=h;
    const ctx=cv.getContext('2d');ctx.fillStyle=$('bg').value;ctx.fillRect(0,0,w,h);
    ctx.fillStyle=$('fg').value;ctx.textAlign='center';ctx.textBaseline='middle';
    ctx.font=`bold ${Math.max(14,Math.round(Math.min(w,h)/8))}px system-ui,sans-serif`;
    ctx.fillText($('txt').value||(w+' × '+h),w/2,h/2);
    $('prevWrap').innerHTML=`<img src="${cv.toDataURL()}" alt="" style="max-width:100%;max-height:300px;border-radius:8px">`;
    $('out').textContent=`Placeholder ${w}×${h} px.`;return cv;};
  ['w','h','bg','fg','txt'].forEach(id=>$(id).addEventListener('input',render));render();
  $('go').onclick=async()=>downloadBlob(await canvasBlob(render(),'image/png'),
    'placeholder-'+$('w').value+'x'+$('h').value+'.png');};

LIVE['qr-generator']=t=>{
  panel(t,`<label>Teks / URL</label><textarea id="txt" placeholder="https://…">https://example.com</textarea>
  <div class="row2"><div><label>Ukuran (px)</label><input type="number" id="size" value="512" min="128" max="2048" step="64"></div>
  <div><label>Warna</label><input type="color" id="fg" value="#000000"></div></div>
  <div id="qrWrap" style="margin:10px 0;background:#fff;display:inline-block;padding:12px;border-radius:8px"></div>
  <div class="out" id="out">Memuat library QR… (tool ini butuh internet sekali untuk library-nya; teksnya tidak dikirim ke server)</div>
  <div class="btns"><button class="btn primary" id="go" disabled>Download QR PNG</button></div>`);
  const draw=()=>{if(!window.QRCode)return;$('qrWrap').innerHTML='';
    try{new QRCode($('qrWrap'),{text:$('txt').value||' ',width:+$('size').value||512,
      height:+$('size').value||512,colorDark:$('fg').value,colorLight:'#ffffff',
      correctLevel:QRCode.CorrectLevel.M});
      $('out').textContent='QR dibuat lokal di browser.';$('go').disabled=false;
    }catch(e){$('out').textContent='Teks terlalu panjang untuk satu QR code.';$('go').disabled=true;}};
  const ready=()=>{['txt','size','fg'].forEach(id=>$(id).addEventListener('input',draw));draw();};
  if(window.QRCode)ready();
  else{const sc=document.createElement('script');
    sc.src='https://cdnjs.cloudflare.com/ajax/libs/qrcodejs/1.0.0/qrcode.min.js';
    sc.onload=ready;sc.onerror=()=>{$('out').textContent='Library QR gagal dimuat — cek koneksi internet lalu refresh.';};
    document.head.appendChild(sc);}
  $('go').onclick=()=>{const cv=document.querySelector('#qrWrap canvas'),
      im=document.querySelector('#qrWrap img');
    if(cv)cv.toBlob(b=>downloadBlob(b,'qr-code.png'),'image/png');
    else if(im&&im.src){const a=document.createElement('a');a.href=im.src;a.download='qr-code.png';a.click();}};};



/* Background Remover sederhana: flood-fill dari tepi untuk background polos */
LIVE['background-remover']=t=>{
  const get=imgTool(t,`
  <label>Toleransi warna: <b id="tolLabel">40</b></label>
  <input type="range" id="tol" min="5" max="120" value="40" style="width:100%">
  <p class="muted">Versi sederhana untuk background <b>polos/satu warna</b> (misalnya render emote di latar putih).
  Untuk foto background ramai, hasilnya tidak serapi layanan AI. Naikkan toleransi kalau masih ada sisa warna,
  turunkan kalau subjek ikut terhapus.</p>`);
  $('tol').addEventListener('input',e=>$('tolLabel').textContent=e.target.value);
  $('go').textContent='Hapus Background & Download PNG';
  $('go').onclick=()=>{
    const s=get();if(!s)return;
    $('out').textContent='Memproses…';
    setTimeout(async()=>{
      const img=s.img,maxSide=1600;
      const scale=Math.min(1,maxSide/Math.max(img.naturalWidth,img.naturalHeight));
      const w=Math.round(img.naturalWidth*scale),h=Math.round(img.naturalHeight*scale);
      const cv=drawTo(img,w,h),ctx=cv.getContext('2d');
      const imgData=ctx.getImageData(0,0,w,h),px=imgData.data;
      const corner=(x,y)=>{const i=(y*w+x)*4;return [px[i],px[i+1],px[i+2]];};
      const corners=[corner(0,0),corner(w-1,0),corner(0,h-1),corner(w-1,h-1)];
      const bg=[0,1,2].map(c=>corners.reduce((a,p)=>a+p[c],0)/4);
      const tol=+$('tol').value,tolSq=tol*tol*3;
      const distSq=i=>{const dr=px[i]-bg[0],dg=px[i+1]-bg[1],db=px[i+2]-bg[2];
        return dr*dr+dg*dg+db*db;};
      const visited=new Uint8Array(w*h),queue=[];
      const push=(x,y)=>{
        if(x<0||y<0||x>=w||y>=h)return;
        const p=y*w+x;if(visited[p])return;visited[p]=1;
        if(distSq(p*4)<=tolSq)queue.push(p);
      };
      for(let x=0;x<w;x++){push(x,0);push(x,h-1);}
      for(let y=0;y<h;y++){push(0,y);push(w-1,y);}
      let removed=0;
      while(queue.length){
        const p=queue.pop(),x=p%w,y=(p/w)|0;
        px[p*4+3]=0;removed++;
        push(x+1,y);push(x-1,y);push(x,y+1);push(x,y-1);
      }
      ctx.putImageData(imgData,0,0);
      $('prevWrap').innerHTML=`<img src="${cv.toDataURL('image/png')}" alt="" style="max-width:100%;max-height:320px;border-radius:8px;background:repeating-conic-gradient(#888 0% 25%,#ccc 0% 50%) 0 0/20px 20px">`;
      downloadBlob(await canvasBlob(cv,'image/png'),baseName(s.file)+'-no-bg.png');
      $('out').textContent=`Selesai — ${Math.round(removed/(w*h)*100)}% area jadi transparan`
        +(scale<1?`, diproses di ${w}×${h} agar cepat`:'')+'. PNG transparan sudah di-download.';
    },30);
  };
};


/* ---- Quick wins: lokal, tanpa server ---- */
LIVE['coordinate-converter']=t=>{
  panel(t,`<div class="row2">
    <div><label>Latitude (desimal)</label><input type="number" id="lat" step="any" value="-6.2088"></div>
    <div><label>Longitude (desimal)</label><input type="number" id="lng" step="any" value="106.8456"></div></div>
  <div class="out" id="out"></div>
  <div class="btns"><button class="btn" id="cp">Salin hasil</button></div>`);
  const dms=(v,pos,neg)=>{const h=v>=0?pos:neg,a=Math.abs(v),d=Math.floor(a),mF=(a-d)*60,m=Math.floor(mF),sec=((mF-m)*60).toFixed(2);
    return `${d}° ${m}' ${sec}" ${h}`;};
  const ddm=(v,pos,neg)=>{const h=v>=0?pos:neg,a=Math.abs(v),d=Math.floor(a);
    return `${d}° ${((a-d)*60).toFixed(4)}' ${h}`;};
  const calc=()=>{const lat=parseFloat($('lat').value),lng=parseFloat($('lng').value);
    if(isNaN(lat)||isNaN(lng)||Math.abs(lat)>90||Math.abs(lng)>180){
      $('out').textContent='Masukkan latitude -90 s.d. 90 dan longitude -180 s.d. 180.';return;}
    $('out').textContent=
`Decimal Degrees : ${lat.toFixed(6)}, ${lng.toFixed(6)}
Degrees Decimal Minutes : ${ddm(lat,'N','S')}, ${ddm(lng,'E','W')}
Degrees Minutes Seconds : ${dms(lat,'N','S')}, ${dms(lng,'E','W')}
Google Maps : https://www.google.com/maps?q=${lat},${lng}`;};
  ['lat','lng'].forEach(id=>$(id).addEventListener('input',calc));calc();
  $('cp').onclick=e=>copyText($('out').textContent,e.target);
};
LIVE['csv-to-markdown-table']=t=>ioTool(t,'nama,level\nAiri,10\nBima,7',[
  ['Konversi ke tabel Markdown',s=>{
    const rows=parseCSV(s);if(!rows.length)throw new Error('CSV kosong.');
    const w=Math.max(...rows.map(r=>r.length));
    const norm=rows.map(r=>Array.from({length:w},(_,i)=>(r[i]??'').trim().replace(/\|/g,'\\|')));
    const line=r=>'| '+r.join(' | ')+' |';
    return [line(norm[0]),line(Array(w).fill('---')),...norm.slice(1).map(line)].join('\n');
  }],
]);
LIVE['markdown-table-to-csv']=t=>ioTool(t,'| nama | level |\n| --- | --- |\n| Airi | 10 |',[
  ['Konversi ke CSV',s=>{
    const rows=s.split('\n').map(l=>l.trim()).filter(l=>l.includes('|'))
      .map(l=>l.replace(/^\||\|$/g,'').split('|').map(c=>c.trim().replace(/\\\|/g,'|')))
      .filter(r=>!r.every(c=>/^:?-{3,}:?$/.test(c)));
    if(!rows.length)throw new Error('Tidak ada baris tabel Markdown yang terbaca.');
    return rows.map(r=>r.map(csvCell).join(',')).join('\n');
  }],
]);
LIVE['user-agent-parser']=t=>{
  panel(t,`<label>User Agent</label><textarea id="txt"></textarea>
  <div class="btns"><button class="btn primary" id="go">Bedah</button>
  <button class="btn" id="mine">Pakai UA browser ini</button></div>
  <div class="out" id="out">Hasil muncul di sini.</div>`);
  const parse=ua=>{
    const pick=(re)=>{const m=ua.match(re);return m?m[1]:null;};
    let browser='Tidak dikenal',ver='';
    if(/Edg\//.test(ua)){browser='Microsoft Edge';ver=pick(/Edg\/([\d.]+)/);}
    else if(/OPR\//.test(ua)){browser='Opera';ver=pick(/OPR\/([\d.]+)/);}
    else if(/Chrome\//.test(ua)){browser='Google Chrome';ver=pick(/Chrome\/([\d.]+)/);}
    else if(/Firefox\//.test(ua)){browser='Mozilla Firefox';ver=pick(/Firefox\/([\d.]+)/);}
    else if(/Safari\//.test(ua)){browser='Safari';ver=pick(/Version\/([\d.]+)/);}
    let os='Tidak dikenal';
    if(/Windows NT 10/.test(ua))os='Windows 10/11';
    else if(/Windows/.test(ua))os='Windows';
    else if(/Android ([\d.]+)/.test(ua))os='Android '+pick(/Android ([\d.]+)/);
    else if(/iPhone|iPad/.test(ua))os='iOS '+(pick(/OS ([\d_]+)/)||'').replace(/_/g,'.');
    else if(/Mac OS X/.test(ua))os='macOS '+(pick(/Mac OS X ([\d_]+)/)||'').replace(/_/g,'.');
    else if(/Linux/.test(ua))os='Linux';
    const device=/iPad|Tablet/.test(ua)?'Tablet':/Mobi|Android|iPhone/.test(ua)?'Mobile':'Desktop';
    const engine=/Gecko\/|Firefox\//.test(ua)&&!/Chrome/.test(ua)?'Gecko':/AppleWebKit/.test(ua)?'WebKit/Blink':'Tidak dikenal';
    return `Browser : ${browser}${ver?' '+ver:''}\nSistem operasi : ${os}\nPerangkat : ${device}\nEngine : ${engine}`;
  };
  $('txt').value=navigator.userAgent;
  $('go').onclick=()=>$('out').textContent=parse($('txt').value.trim());
  $('mine').onclick=()=>{$('txt').value=navigator.userAgent;$('go').click();};
  $('go').click();
};
LIVE['sample-files']=t=>{
  panel(t,`<p class="muted">File contoh kecil untuk testing upload/parser. Dibuat langsung di browser, tidak di-upload ke mana pun.</p>
  <div class="btns" id="btns"></div><div class="out" id="out">Pilih format untuk download.</div>`);
  const files={
    'sample.txt':'Halo dari JakowiTools!\nIni file teks contoh untuk testing.\n',
    'sample.csv':'nama,level,kota\nAiri,10,Jakarta\nBima,7,Bandung\n',
    'sample.json':JSON.stringify({nama:'Airi',level:10,kota:'Jakarta'},null,2)+'\n',
    'sample.xml':'<?xml version="1.0" encoding="UTF-8"?>\n<user><nama>Airi</nama><level>10</level></user>\n',
    'sample.md':'# Contoh Markdown\n\nHalo dari **JakowiTools**.\n',
  };
  Object.entries(files).forEach(([name,content])=>{
    const b=document.createElement('button');b.className='btn';b.textContent='Download '+name;
    b.onclick=()=>{downloadBlob(new Blob([content],{type:'text/plain;charset=utf-8'}),name);
      $('out').textContent=name+' ('+content.length+' byte) sudah di-download.';};
    $('btns').appendChild(b);
  });
};

/* ============ BATCH 3: PDF & DOKUMEN (library CDN dimuat saat tool dibuka) ============ */
const LIB_URLS={
  pdfLib:'https://cdnjs.cloudflare.com/ajax/libs/pdf-lib/1.17.1/pdf-lib.min.js',
  pdfJs:'https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.min.js',
  pdfWorker:'https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.worker.min.js',
  mammoth:'https://cdnjs.cloudflare.com/ajax/libs/mammoth/1.6.0/mammoth.browser.min.js',
  xlsx:'https://cdnjs.cloudflare.com/ajax/libs/xlsx/0.18.5/xlsx.full.min.js',
  jszip:'https://cdnjs.cloudflare.com/ajax/libs/jszip/3.10.1/jszip.min.js',
  bcrypt:'https://cdn.jsdelivr.net/npm/bcryptjs@2.4.3/dist/bcrypt.js',
  forge:'https://cdn.jsdelivr.net/npm/node-forge@1.0.0/dist/forge.min.js',
  lame:'https://cdn.jsdelivr.net/npm/lamejs@1.2.0/lame.min.js',
};
const libCache={};
function loadLib(key,globalName){
  if(window[globalName])return Promise.resolve(window[globalName]);
  if(libCache[key])return libCache[key];
  libCache[key]=new Promise((resolve,reject)=>{
    const s=document.createElement('script');s.src=LIB_URLS[key];
    s.onload=()=>window[globalName]?resolve(window[globalName])
      :reject(new Error('Library '+key+' gagal dimuat.'));
    s.onerror=()=>{delete libCache[key];
      reject(new Error('Gagal memuat library dari CDN — cek koneksi internet, lalu coba lagi.'));};
    document.head.appendChild(s);
  });
  return libCache[key];
}
const loadPdfLib=()=>loadLib('pdfLib','PDFLib');
const loadMammoth=()=>loadLib('mammoth','mammoth');
const loadXLSX=()=>loadLib('xlsx','XLSX');
const loadJSZip=()=>loadLib('jszip','JSZip');
async function loadPdfJs(){
  const lib=await loadLib('pdfJs','pdfjsLib');
  lib.GlobalWorkerOptions.workerSrc=LIB_URLS.pdfWorker;
  return lib;
}
function docTool(t,{accept,multiple=false,extra='',btn='Proses & Download',note=''}={}){
  panel(t,`<label>Pilih file${multiple?' (bisa banyak)':''}</label>
  <input type="file" id="file" accept="${accept}" ${multiple?'multiple':''}>
  ${extra}
  <div class="out" id="out">Pilih file dulu — prosesnya lokal di browser, file tidak di-upload ke mana pun.${note?' '+note:''}</div>
  <div class="btns"><button class="btn primary" id="go" disabled>${btn}</button></div>`);
  let files=[];
  $('file').addEventListener('change',e=>{
    files=[...e.target.files];
    $('go').disabled=!files.length;
    if(files.length)$('out').textContent=files.map(f=>`${f.name} · ${fmtBytes(f.size)}`).join('\n');
  });
  return {
    get files(){return files;},
    onGo(fn){$('go').onclick=async()=>{
      if(!files.length)return;
      $('go').disabled=true;
      try{await fn(files);}catch(e){$('out').textContent='Error: '+e.message;}
      $('go').disabled=false;
    };}
  };
}
const setOut=s=>{$('out').textContent=s;};
function parsePageRange(str,total){
  str=(str||'').trim();
  if(!str)return Array.from({length:total},(_,i)=>i);
  const pages=new Set();
  str.split(',').forEach(part=>{
    const m=part.trim().match(/^(\d+)(?:\s*-\s*(\d+))?$/);
    if(!m)throw new Error('Format rentang halaman tidak valid: "'+part.trim()+'" (contoh: 1-3,5)');
    let a=+m[1],b=m[2]?+m[2]:a;
    if(a>b)[a,b]=[b,a];
    for(let p=a;p<=b;p++)if(p>=1&&p<=total)pages.add(p-1);
  });
  if(!pages.size)throw new Error('Tidak ada halaman valid dalam rentang itu (total '+total+' halaman).');
  return [...pages].sort((a,b)=>a-b);
}
async function pdfExtract(file){
  const pdfjs=await loadPdfJs();
  const data=new Uint8Array(await file.arrayBuffer());
  const pdf=await pdfjs.getDocument({data}).promise;
  const pages=[];
  for(let n=1;n<=pdf.numPages;n++){
    const page=await pdf.getPage(n);
    const tc=await page.getTextContent();
    const lineMap=new Map();
    tc.items.forEach(item=>{
      if(!('str' in item))return;
      const y=Math.round(item.transform[5]);
      const h=Math.round(item.height||Math.abs(item.transform[3])||12);
      const key=[...lineMap.keys()].find(k=>Math.abs(k-y)<=2);
      const useKey=key===undefined?y:key;
      if(!lineMap.has(useKey))lineMap.set(useKey,{y:useKey,height:h,parts:[]});
      const line=lineMap.get(useKey);
      line.height=Math.max(line.height,h);
      line.parts.push({x:item.transform[4],str:item.str});
    });
    const pageLines=[...lineMap.values()].sort((a,b)=>b.y-a.y)
      .map(l=>({height:l.height,
        text:l.parts.sort((a,b)=>a.x-b.x).map(p=>p.str).join(' ').replace(/\s+/g,' ').trim()}))
      .filter(l=>l.text);
    pages.push({page:n,lines:pageLines,text:pageLines.map(l=>l.text).join('\n')});
  }
  return pages;
}
const pdfTextOut=(t,accept,btn,process)=>{
  const tool=docTool(t,{accept,btn,
    extra:`<label>Hasil</label><textarea id="result" readonly placeholder="Hasil ekstraksi muncul di sini…"></textarea>
    <div class="btns"><button class="btn" id="cpResult">Salin hasil</button></div>`});
  $('cpResult').onclick=e=>copyText($('result').value,e.target);
  tool.onGo(async files=>{
    setOut('Memuat library & membaca PDF…');
    const pages=await pdfExtract(files[0]);
    await process(files[0],pages);
  });
};

/* ---- PDF: ekstrak teks ---- */
LIVE['pdf-to-text']=t=>pdfTextOut(t,'.pdf,application/pdf','Ekstrak & Download .txt',
  async(file,pages)=>{
    const text=pages.map(p=>p.text).join('\n\n');
    $('result').value=text;
    downloadBlob(new Blob([text],{type:'text/plain;charset=utf-8'}),baseName(file)+'.txt');
    setOut(`Selesai — ${pages.length} halaman, ${text.length.toLocaleString('id-ID')} karakter. File .txt sudah di-download.`);
  });
LIVE['pdf-to-markdown']=t=>pdfTextOut(t,'.pdf,application/pdf','Konversi & Download .md',
  async(file,pages)=>{
    const md=pages.map(p=>p.lines.map(l=>{
      if(l.height>=20)return '# '+l.text;
      if(l.height>=16)return '## '+l.text;
      if(l.height>=14)return '### '+l.text;
      return l.text;
    }).join('\n\n')).join('\n\n---\n\n');
    $('result').value=md;
    downloadBlob(new Blob([md],{type:'text/markdown;charset=utf-8'}),baseName(file)+'.md');
    setOut(`Selesai — ${pages.length} halaman jadi Markdown (judul ditebak dari ukuran font).`);
  });
LIVE['pdf-to-html']=t=>pdfTextOut(t,'.pdf,application/pdf','Konversi & Download .html',
  async(file,pages)=>{
    const body=pages.map(p=>p.lines.map(l=>{
      if(l.height>=20)return '<h1>'+esc(l.text)+'</h1>';
      if(l.height>=16)return '<h2>'+esc(l.text)+'</h2>';
      if(l.height>=14)return '<h3>'+esc(l.text)+'</h3>';
      return '<p>'+esc(l.text)+'</p>';
    }).join('\n')).join('\n<hr>\n');
    const html='<!DOCTYPE html>\n<html lang="id">\n<head><meta charset="UTF-8"><title>'
      +esc(baseName(file))+'</title></head>\n<body>\n'+body+'\n</body>\n</html>';
    $('result').value=html;
    downloadBlob(new Blob([html],{type:'text/html;charset=utf-8'}),baseName(file)+'.html');
    setOut(`Selesai — ${pages.length} halaman jadi HTML sederhana (teks saja, layout asli tidak dipertahankan).`);
  });
async function makeDocxBlob(paragraphs){
  const JSZip=await loadJSZip();
  const zip=new JSZip();
  zip.file('[Content_Types].xml',
    '<?xml version="1.0" encoding="UTF-8" standalone="yes"?>'
    +'<Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types">'
    +'<Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/>'
    +'<Default Extension="xml" ContentType="application/xml"/>'
    +'<Override PartName="/word/document.xml" ContentType="application/vnd.openxmlformats-officedocument.wordprocessingml.document.main+xml"/>'
    +'<Override PartName="/word/styles.xml" ContentType="application/vnd.openxmlformats-officedocument.wordprocessingml.styles+xml"/>'
    +'</Types>');
  zip.folder('_rels').file('.rels',
    '<?xml version="1.0" encoding="UTF-8" standalone="yes"?>'
    +'<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">'
    +'<Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/officeDocument" Target="word/document.xml"/>'
    +'</Relationships>');
  const styleXml=(id,name,size,bold)=>
    `<w:style w:type="paragraph" w:styleId="${id}"><w:name w:val="${name}"/><w:rPr>`
    +(bold?'<w:b/>':'')+`<w:sz w:val="${size}"/></w:rPr></w:style>`;
  zip.folder('word').file('styles.xml',
    '<?xml version="1.0" encoding="UTF-8" standalone="yes"?>'
    +'<w:styles xmlns:w="http://schemas.openxmlformats.org/wordprocessingml/2006/main">'
    +styleXml('Normal','Normal',24,false)
    +styleXml('Heading1','Heading 1',36,true)
    +styleXml('Heading2','Heading 2',30,true)
    +styleXml('Heading3','Heading 3',26,true)
    +'</w:styles>');
  const body=paragraphs.map(p=>
    '<w:p>'+(p.style?`<w:pPr><w:pStyle w:val="${p.style}"/></w:pPr>`:'')
    +'<w:r><w:t xml:space="preserve">'+xmlEsc(p.text)+'</w:t></w:r></w:p>').join('');
  zip.folder('word').file('document.xml',
    '<?xml version="1.0" encoding="UTF-8" standalone="yes"?>'
    +'<w:document xmlns:w="http://schemas.openxmlformats.org/wordprocessingml/2006/main"><w:body>'
    +body+'</w:body></w:document>');
  return zip.generateAsync({type:'blob',
    mimeType:'application/vnd.openxmlformats-officedocument.wordprocessingml.document'});
}
LIVE['pdf-to-docx']=t=>{
  const tool=docTool(t,{accept:'.pdf,application/pdf',btn:'Konversi & Download .docx',
    note:'Hasilnya dokumen teks yang bisa diedit; layout/gambar asli tidak dipertahankan.'});
  tool.onGo(async files=>{
    setOut('Membaca teks PDF…');
    const pages=await pdfExtract(files[0]);
    const paras=[];
    pages.forEach((p,i)=>{
      if(i>0)paras.push({text:'— Halaman '+(i+1)+' —',style:'Heading3'});
      p.lines.forEach(l=>paras.push({text:l.text,
        style:l.height>=20?'Heading1':l.height>=16?'Heading2':l.height>=14?'Heading3':null}));
    });
    downloadBlob(await makeDocxBlob(paras),baseName(files[0])+'.docx');
    setOut(`Selesai — ${pages.length} halaman jadi .docx yang bisa diedit di Word/Google Docs.`);
  });
};

/* ---- PDF: halaman & gambar ---- */
LIVE['pdf-to-image']=t=>{
  const tool=docTool(t,{accept:'.pdf,application/pdf',btn:'Konversi & Download',
    extra:`<div class="row3">
      <div><label>Format</label><select id="fmt"><option value="image/png">PNG</option><option value="image/jpeg">JPG</option></select></div>
      <div><label>Resolusi</label><select id="scale"><option value="1">72 DPI</option><option value="2" selected>144 DPI</option><option value="3">216 DPI</option><option value="4">288 DPI</option></select></div>
      <div><label>Halaman (kosong = semua)</label><input type="text" id="range" placeholder="1-3,5"></div>
    </div>
    <p class="muted">Banyak halaman akan di-download sebagai satu file ZIP.</p>`});
  tool.onGo(async files=>{
    setOut('Memuat library & me-render halaman…');
    const pdfjs=await loadPdfJs();
    const pdf=await pdfjs.getDocument({data:new Uint8Array(await files[0].arrayBuffer())}).promise;
    const pages=parsePageRange($('range').value,pdf.numPages);
    const type=$('fmt').value,ext=type==='image/jpeg'?'jpg':'png',scale=+$('scale').value;
    const images=[];
    for(const idx of pages){
      const page=await pdf.getPage(idx+1);
      const viewport=page.getViewport({scale});
      const cv=document.createElement('canvas');
      cv.width=viewport.width;cv.height=viewport.height;
      const ctx=cv.getContext('2d');
      if(type==='image/jpeg'){ctx.fillStyle='#fff';ctx.fillRect(0,0,cv.width,cv.height);}
      await page.render({canvasContext:ctx,viewport}).promise;
      images.push({name:`${baseName(files[0])}-halaman-${idx+1}.${ext}`,
        blob:await canvasBlob(cv,type,0.92)});
      setOut(`Me-render halaman ${idx+1} dari ${pdf.numPages}…`);
    }
    if(images.length===1)downloadBlob(images[0].blob,images[0].name);
    else{
      const JSZip=await loadJSZip();const zip=new JSZip();
      images.forEach(im=>zip.file(im.name,im.blob));
      downloadBlob(await zip.generateAsync({type:'blob'}),baseName(files[0])+'-gambar.zip');
    }
    setOut(`Selesai — ${images.length} halaman jadi gambar ${ext.toUpperCase()}.`);
  });
};
LIVE['image-to-pdf']=t=>{
  const tool=docTool(t,{accept:'image/*',multiple:true,btn:'Buat PDF & Download',
    extra:`<label>Ukuran halaman</label><select id="pageSize">
      <option value="fit">Sesuai ukuran gambar</option>
      <option value="a4">A4 (gambar dipaskan)</option></select>`});
  tool.onGo(async files=>{
    setOut('Membuat PDF…');
    const {PDFDocument}=await loadPdfLib();
    const pdf=await PDFDocument.create();
    for(const file of files){
      let bytes=new Uint8Array(await file.arrayBuffer()),isPng=file.type==='image/png';
      if(!isPng&&file.type!=='image/jpeg'){
        const {img}=await loadImgFile(file);
        const cv=drawTo(img,img.naturalWidth,img.naturalHeight);
        bytes=new Uint8Array(await (await canvasBlob(cv,'image/png')).arrayBuffer());
        isPng=true;
      }
      const embedded=isPng?await pdf.embedPng(bytes):await pdf.embedJpg(bytes);
      if($('pageSize').value==='a4'){
        const page=pdf.addPage([595.28,841.89]);
        const scale=Math.min((595.28-72)/embedded.width,(841.89-72)/embedded.height);
        const w=embedded.width*scale,h=embedded.height*scale;
        page.drawImage(embedded,{x:(595.28-w)/2,y:(841.89-h)/2,width:w,height:h});
      }else{
        const page=pdf.addPage([embedded.width,embedded.height]);
        page.drawImage(embedded,{x:0,y:0,width:embedded.width,height:embedded.height});
      }
    }
    downloadBlob(new Blob([await pdf.save()],{type:'application/pdf'}),
      files.length===1?baseName(files[0])+'.pdf':'gambar.pdf');
    setOut(`Selesai — ${files.length} gambar jadi PDF ${files.length} halaman.`);
  });
};
LIVE['merge-pdf']=t=>{
  const tool=docTool(t,{accept:'.pdf,application/pdf',multiple:true,btn:'Gabung & Download PDF',
    note:'Urutan gabungan mengikuti urutan file yang dipilih.'});
  tool.onGo(async files=>{
    if(files.length<2)throw new Error('Pilih minimal 2 file PDF untuk digabung.');
    setOut('Menggabungkan…');
    const {PDFDocument}=await loadPdfLib();
    const out=await PDFDocument.create();let total=0;
    for(const file of files){
      const src=await PDFDocument.load(await file.arrayBuffer(),{ignoreEncryption:true});
      const copied=await out.copyPages(src,src.getPageIndices());
      copied.forEach(p=>out.addPage(p));total+=copied.length;
    }
    downloadBlob(new Blob([await out.save()],{type:'application/pdf'}),'gabungan.pdf');
    setOut(`Selesai — ${files.length} PDF digabung jadi ${total} halaman.`);
  });
};
LIVE['split-pdf']=t=>{
  const tool=docTool(t,{accept:'.pdf,application/pdf',btn:'Pisah & Download',
    extra:`<label>Halaman yang diambil (kosong = semua)</label>
    <input type="text" id="range" placeholder="Contoh: 1-3,5">
    <div class="checks"><label><input type="checkbox" id="each"> Pisah tiap halaman jadi file sendiri (ZIP)</label></div>`});
  tool.onGo(async files=>{
    setOut('Memisahkan halaman…');
    const {PDFDocument}=await loadPdfLib();
    const src=await PDFDocument.load(await files[0].arrayBuffer(),{ignoreEncryption:true});
    const pages=parsePageRange($('range').value,src.getPageCount());
    if($('each').checked){
      const JSZip=await loadJSZip();const zip=new JSZip();
      for(const idx of pages){
        const out=await PDFDocument.create();
        const [p]=await out.copyPages(src,[idx]);out.addPage(p);
        zip.file(`${baseName(files[0])}-halaman-${idx+1}.pdf`,await out.save());
      }
      downloadBlob(await zip.generateAsync({type:'blob'}),baseName(files[0])+'-terpisah.zip');
      setOut(`Selesai — ${pages.length} file PDF dalam satu ZIP.`);
    }else{
      const out=await PDFDocument.create();
      const copied=await out.copyPages(src,pages);
      copied.forEach(p=>out.addPage(p));
      downloadBlob(new Blob([await out.save()],{type:'application/pdf'}),
        baseName(files[0])+'-pilihan.pdf');
      setOut(`Selesai — ${pages.length} halaman diambil dari ${src.getPageCount()} halaman.`);
    }
  });
};
LIVE['compress-pdf']=t=>{
  const tool=docTool(t,{accept:'.pdf,application/pdf',btn:'Kompres & Download PDF',
    extra:`<div class="row2">
      <div><label>Mode</label><select id="mode">
        <option value="safe">Aman — struktur ulang (teks tetap bisa dipilih)</option>
        <option value="strong">Kuat — halaman jadi gambar (lebih kecil, teks tidak bisa dipilih)</option>
      </select></div>
      <div><label>Kualitas gambar mode kuat: <b id="qLabel">70</b></label>
      <input type="range" id="q" min="30" max="95" value="70" style="width:100%"></div>
    </div>`});
  $('q').addEventListener('input',e=>$('qLabel').textContent=e.target.value);
  tool.onGo(async files=>{
    const file=files[0];let bytes;
    if($('mode').value==='safe'){
      setOut('Menulis ulang struktur PDF…');
      const {PDFDocument}=await loadPdfLib();
      const pdf=await PDFDocument.load(await file.arrayBuffer(),{ignoreEncryption:true});
      pdf.setProducer('JakowiTools');
      bytes=await pdf.save({useObjectStreams:true});
    }else{
      setOut('Me-render halaman jadi gambar terkompres…');
      const pdfjs=await loadPdfJs();const {PDFDocument}=await loadPdfLib();
      const src=await pdfjs.getDocument({data:new Uint8Array(await file.arrayBuffer())}).promise;
      const out=await PDFDocument.create();
      for(let n=1;n<=src.numPages;n++){
        const page=await src.getPage(n);
        const base=page.getViewport({scale:1});
        const viewport=page.getViewport({scale:2});
        const cv=document.createElement('canvas');
        cv.width=viewport.width;cv.height=viewport.height;
        const ctx=cv.getContext('2d');
        ctx.fillStyle='#fff';ctx.fillRect(0,0,cv.width,cv.height);
        await page.render({canvasContext:ctx,viewport}).promise;
        const jpg=new Uint8Array(await (await canvasBlob(cv,'image/jpeg',+$('q').value/100)).arrayBuffer());
        const embedded=await out.embedJpg(jpg);
        const p=out.addPage([base.width,base.height]);
        p.drawImage(embedded,{x:0,y:0,width:base.width,height:base.height});
        setOut(`Memproses halaman ${n} dari ${src.numPages}…`);
      }
      bytes=await out.save({useObjectStreams:true});
    }
    downloadBlob(new Blob([bytes],{type:'application/pdf'}),baseName(file)+'-compressed.pdf');
    const saved=Math.round((1-bytes.length/file.size)*100);
    setOut(`Selesai — ${fmtBytes(file.size)} → ${fmtBytes(bytes.length)}`
      +(saved>0?`, hemat ${saved}%.`:'. Ukuran tidak mengecil (PDF ini mungkin sudah optimal); coba mode Kuat.'));
  });
};

/* ---- Buat PDF dari teks (Markdown / DOCX) ---- */
const pdfSafeText=s=>s.replace(/•/g,'-').replace(/[—–]/g,'-').replace(/[^\x20-\x7E\u00A0-\u00FF]/g,'?');
async function blocksToPdf(blocks){
  const {PDFDocument,StandardFonts,rgb}=await loadPdfLib();
  const pdf=await PDFDocument.create();
  const fonts={
    normal:await pdf.embedFont(StandardFonts.Helvetica),
    bold:await pdf.embedFont(StandardFonts.HelveticaBold),
    mono:await pdf.embedFont(StandardFonts.Courier),
  };
  const W=595.28,H=841.89,M=56,maxW=W-M*2;
  let page=pdf.addPage([W,H]),y=H-M;
  const newPage=()=>{page=pdf.addPage([W,H]);y=H-M;};
  for(const block of blocks){
    const size=block.size||11,font=fonts[block.font||'normal'];
    const indent=block.indent||0,lineH=size*1.45;
    const words=pdfSafeText(block.text).split(/\s+/).filter(Boolean);
    if(!words.length){y-=lineH*0.6;continue;}
    let line='';
    const flush=()=>{
      if(y<M+lineH)newPage();
      page.drawText(line,{x:M+indent,y,size,font,color:rgb(0.09,0.11,0.16)});
      y-=lineH;line='';
    };
    for(const word of words){
      const test=line?line+' '+word:word;
      if(font.widthOfTextAtSize(test,size)>maxW-indent&&line){flush();line=word;}
      else line=test;
    }
    if(line)flush();
    y-=(block.spaceAfter??6);
    if(y<M)newPage();
  }
  return pdf.save();
}
function markdownBlocks(md){
  const blocks=[];let inCode=false;
  md.split('\n').forEach(raw=>{
    const line=raw.trimEnd();
    if(line.trim().startsWith('```')){inCode=!inCode;return;}
    if(inCode){blocks.push({text:line||' ',font:'mono',size:9,spaceAfter:0});return;}
    const strip=s=>s.replace(/\*\*([^*]+)\*\*/g,'$1').replace(/\*([^*]+)\*/g,'$1')
      .replace(/`([^`]+)`/g,'$1').replace(/\[([^\]]+)\]\([^)]+\)/g,'$1');
    const h=line.match(/^(#{1,6})\s+(.*)/);
    if(h){blocks.push({text:strip(h[2]),font:'bold',
      size:[22,18,15,13,12,11][h[1].length-1],spaceAfter:8});return;}
    if(/^\s*[-*]\s+/.test(line)){blocks.push({text:'• '+strip(line.replace(/^\s*[-*]\s+/,'')),indent:14,spaceAfter:3});return;}
    if(/^\s*\d+\.\s+/.test(line)){blocks.push({text:strip(line.trim()),indent:14,spaceAfter:3});return;}
    if(line.trim().startsWith('> ')){blocks.push({text:strip(line.trim().slice(2)),indent:18,spaceAfter:6});return;}
    if(line.trim()==='---'){blocks.push({text:'— — —',spaceAfter:8});return;}
    if(line.trim())blocks.push({text:strip(line.trim()),spaceAfter:6});
  });
  return blocks;
}
LIVE['markdown-to-pdf']=t=>{
  panel(t,`<label>Markdown</label><textarea id="txt" placeholder="# Judul&#10;&#10;Tulis **Markdown** di sini…"></textarea>
  <label>Atau pilih file .md</label><input type="file" id="file" accept=".md,.markdown,.txt">
  <div class="out" id="out">Layout sederhana A4: judul, paragraf, list, dan kode. Gambar tidak ikut.</div>
  <div class="btns"><button class="btn primary" id="go">Buat PDF & Download</button></div>`);
  $('file').addEventListener('change',async()=>{
    const f=$('file').files[0];if(f)$('txt').value=await f.text();
  });
  $('go').onclick=async()=>{
    const md=$('txt').value.trim();
    if(!md){$('out').textContent='Tulis Markdown dulu atau pilih file .md.';return;}
    $('out').textContent='Membuat PDF…';
    try{
      downloadBlob(new Blob([await blocksToPdf(markdownBlocks(md))],{type:'application/pdf'}),'dokumen.pdf');
      $('out').textContent='Selesai — PDF sudah di-download.';
    }catch(e){$('out').textContent='Error: '+e.message;}
  };
};

/* ---- DOCX ---- */
function docxTool(t,btn,process,extra=''){
  const tool=docTool(t,{accept:'.docx,application/vnd.openxmlformats-officedocument.wordprocessingml.document',
    btn,note:'Hanya .docx modern, bukan .doc lama.',extra});
  tool.onGo(async files=>{
    setOut('Memuat library & membaca dokumen…');
    const mammoth=await loadMammoth();
    await process(files[0],await files[0].arrayBuffer(),mammoth);
  });
}
LIVE['docx-to-html']=t=>docxTool(t,'Konversi & Download .html',async(file,buf,mammoth)=>{
  const {value:html,messages}=await mammoth.convertToHtml({arrayBuffer:buf});
  const full='<!DOCTYPE html>\n<html lang="id">\n<head><meta charset="UTF-8"><title>'
    +esc(baseName(file))+'</title></head>\n<body>\n'+html+'\n</body>\n</html>';
  downloadBlob(new Blob([full],{type:'text/html;charset=utf-8'}),baseName(file)+'.html');
  setOut('Selesai — HTML semantik (judul, list, tabel, gambar) sudah di-download.'
    +(messages.length?` ${messages.length} catatan konversi dari mammoth.`:''));
});
LIVE['docx-to-text']=t=>docxTool(t,'Ekstrak & Download .txt',async(file,buf,mammoth)=>{
  const {value:text}=await mammoth.extractRawText({arrayBuffer:buf});
  downloadBlob(new Blob([text],{type:'text/plain;charset=utf-8'}),baseName(file)+'.txt');
  setOut(`Selesai — ${text.length.toLocaleString('id-ID')} karakter teks diekstrak.`);
});
LIVE['docx-to-markdown']=t=>docxTool(t,'Konversi & Download .md',async(file,buf,mammoth)=>{
  let md;
  if(mammoth.convertToMarkdown)md=(await mammoth.convertToMarkdown({arrayBuffer:buf})).value;
  else md=(await mammoth.extractRawText({arrayBuffer:buf})).value;
  downloadBlob(new Blob([md],{type:'text/markdown;charset=utf-8'}),baseName(file)+'.md');
  setOut('Selesai — Markdown sudah di-download.');
});
LIVE['docx-to-pdf']=t=>docxTool(t,'Konversi & Download PDF',async(file,buf,mammoth)=>{
  const {value:html}=await mammoth.convertToHtml({arrayBuffer:buf});
  const doc=new DOMParser().parseFromString(html,'text/html');
  const blocks=[];
  doc.body.querySelectorAll('h1,h2,h3,h4,p,li,tr').forEach(el=>{
    const text=el.textContent.replace(/\s+/g,' ').trim();
    if(!text)return;
    const tag=el.tagName.toLowerCase();
    if(tag==='h1')blocks.push({text,font:'bold',size:20,spaceAfter:10});
    else if(tag==='h2')blocks.push({text,font:'bold',size:16,spaceAfter:8});
    else if(tag==='h3'||tag==='h4')blocks.push({text,font:'bold',size:13,spaceAfter:6});
    else if(tag==='li')blocks.push({text:'• '+text,indent:14,spaceAfter:3});
    else if(tag==='tr')blocks.push({text:[...el.children].map(c=>c.textContent.trim()).join('  |  '),size:10,spaceAfter:3});
    else blocks.push({text,spaceAfter:6});
  });
  if(!blocks.length)throw new Error('Dokumen kosong atau tidak terbaca.');
  downloadBlob(new Blob([await blocksToPdf(blocks)],{type:'application/pdf'}),baseName(file)+'.pdf');
  setOut('Selesai — PDF layout sederhana A4 (judul, paragraf, list, tabel sebagai teks). Gambar tidak ikut.');
});

/* ---- Excel ---- */
function excelTool(t,btn,process){
  const tool=docTool(t,{accept:'.xlsx,.xls,.csv,.ods',btn,
    extra:`<label>Sheet</label><select id="sheet"><option value="">(pilih file dulu)</option></select>`});
  let wb=null;
  $('file').addEventListener('change',async()=>{
    const f=tool.files[0];if(!f)return;
    try{
      const XLSX=await loadXLSX();
      wb=XLSX.read(new Uint8Array(await f.arrayBuffer()),{type:'array'});
      $('sheet').innerHTML=wb.SheetNames.map(n=>`<option>${esc(n)}</option>`).join('');
      setOut(`${f.name} · ${wb.SheetNames.length} sheet: ${wb.SheetNames.join(', ')}`);
    }catch(e){setOut('Error membaca file: '+e.message);}
  });
  tool.onGo(async files=>{
    const XLSX=await loadXLSX();
    if(!wb)wb=XLSX.read(new Uint8Array(await files[0].arrayBuffer()),{type:'array'});
    const name=$('sheet').value||wb.SheetNames[0];
    await process(files[0],XLSX,wb.Sheets[name],name);
  });
}
LIVE['excel-to-csv']=t=>excelTool(t,'Konversi & Download CSV',async(file,XLSX,ws)=>{
  const csv=XLSX.utils.sheet_to_csv(ws);
  downloadBlob(new Blob([csv],{type:'text/csv;charset=utf-8'}),baseName(file)+'.csv');
  setOut('Selesai — CSV sudah di-download.\n\n'+csv.split('\n').slice(0,6).join('\n'));
});
LIVE['excel-to-json']=t=>excelTool(t,'Konversi & Download JSON',async(file,XLSX,ws)=>{
  const rows=XLSX.utils.sheet_to_json(ws,{defval:null});
  const json=JSON.stringify(rows,null,2);
  downloadBlob(new Blob([json],{type:'application/json'}),baseName(file)+'.json');
  setOut(`Selesai — ${rows.length} baris jadi JSON.\n\n`+json.slice(0,600));
});
LIVE['excel-to-html']=t=>excelTool(t,'Konversi & Download HTML',async(file,XLSX,ws)=>{
  const full=XLSX.utils.sheet_to_html(ws);
  const table=(full.match(/<table[\s\S]*<\/table>/i)||[full])[0];
  const html='<!DOCTYPE html>\n<html lang="id">\n<head><meta charset="UTF-8"><title>'
    +esc(baseName(file))+'</title><style>table{border-collapse:collapse}td,th{border:1px solid #999;padding:6px 10px}</style></head>\n<body>\n'
    +table+'\n</body>\n</html>';
  downloadBlob(new Blob([html],{type:'text/html;charset=utf-8'}),baseName(file)+'.html');
  setOut('Selesai — tabel HTML sudah di-download.');
});
async function downloadXlsx(rows,name){
  const XLSX=await loadXLSX();
  const ws=Array.isArray(rows[0])?XLSX.utils.aoa_to_sheet(rows):XLSX.utils.json_to_sheet(rows);
  const wb=XLSX.utils.book_new();
  XLSX.utils.book_append_sheet(wb,ws,'Sheet1');
  const out=XLSX.write(wb,{bookType:'xlsx',type:'array'});
  downloadBlob(new Blob([out],{type:'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet'}),name);
}
LIVE['csv-to-excel']=t=>{
  panel(t,`<label>CSV</label><textarea id="txt" placeholder="nama,level&#10;Airi,10&#10;Bima,7"></textarea>
  <label>Atau pilih file .csv</label><input type="file" id="file" accept=".csv,text/csv">
  <div class="out" id="out">Baris pertama jadi header.</div>
  <div class="btns"><button class="btn primary" id="go">Buat Excel & Download</button></div>`);
  $('file').addEventListener('change',async()=>{
    const f=$('file').files[0];if(f)$('txt').value=await f.text();
  });
  $('go').onclick=async()=>{
    try{
      const rows=parseCSV($('txt').value);
      if(rows.length<1)throw new Error('CSV kosong.');
      const typed=rows.map((r,i)=>r.map(v=>{
        if(i===0)return v;
        const n=Number(v);return v.trim()!==''&&!isNaN(n)?n:v;
      }));
      await downloadXlsx(typed,'data.xlsx');
      $('out').textContent=`Selesai — ${rows.length-1} baris data jadi file Excel.`;
    }catch(e){$('out').textContent='Error: '+e.message;}
  };
};
LIVE['json-to-excel']=t=>{
  panel(t,`<label>JSON (array of object / array of array)</label>
  <textarea id="txt" placeholder='[{"nama":"Airi","level":10},{"nama":"Bima","level":7}]'></textarea>
  <label>Atau pilih file .json</label><input type="file" id="file" accept=".json,application/json">
  <div class="out" id="out">Setiap object jadi satu baris, key jadi kolom.</div>
  <div class="btns"><button class="btn primary" id="go">Buat Excel & Download</button></div>`);
  $('file').addEventListener('change',async()=>{
    const f=$('file').files[0];if(f)$('txt').value=await f.text();
  });
  $('go').onclick=async()=>{
    try{
      let data=JSON.parse($('txt').value);
      if(!Array.isArray(data))data=[data];
      if(!data.length)throw new Error('JSON kosong.');
      await downloadXlsx(data,'data.xlsx');
      $('out').textContent=`Selesai — ${data.length} baris jadi file Excel.`;
    }catch(e){$('out').textContent='Error: '+e.message;}
  };
};



/* ============ BATCH 4: NETWORK VIA API PUBLIK + BCRYPT/CERT (CDN) ============ */
/* Tool network: yang CORS-nya sehat (ipify, dns.google, kurs) dipanggil
   langsung dari browser. Yang rapuh/diblokir CORS (MAC vendor, RDAP, IP geo)
   lewat API same-domain /api/* (Cloudflare Pages Functions) supaya bisa
   di-cache, diberi rate-limit, dan tidak bergantung header CORS pihak ketiga. */
const netEsc=s=>esc(String(s==null?'':s));
function netTool(t,{label,placeholder,btn,extra='',note=''}){
  panel(t,`<label>${label}</label>
  <input type="text" id="q" placeholder="${placeholder}" autocomplete="off" spellcheck="false">
  ${extra}
  <div class="out" id="out">${note||'Hasil muncul di sini.'}</div>
  <div class="btns"><button class="btn primary" id="go">${btn}</button>
  <button class="btn" id="cp">Salin hasil</button></div>`);
  $('cp').onclick=e=>copyText($('out').textContent,e.target);
  return {q:()=>$('q').value.trim(),
    onGo(fn){const run=async()=>{$('go').disabled=true;
      try{await fn();}catch(e){$('out').textContent='Error: '+e.message;}
      $('go').disabled=false;};
      $('go').onclick=run;
      $('q').addEventListener('keydown',e=>{if(e.key==='Enter')run();});}};
}
const kvRows=rows=>rows.filter(r=>r[1]!=null&&r[1]!=='')
  .map(r=>`<div class="kv"><span>${netEsc(r[0])}</span><b>${netEsc(r[1])}</b></div>`).join('');
const cleanDomain=s=>s.trim().toLowerCase()
  .replace(/^https?:\/\//,'').replace(/\/.*$/,'').replace(/^www\./,'').replace(/\.$/,'');
function assertDomain(d){
  if(!/^(?=.{1,253}$)([a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?\.)+[a-z]{2,}$/.test(d))
    throw new Error('Format domain tidak valid, contoh: example.com');
  return d;
}
async function fetchJson(url,opts){
  const ctrl=new AbortController();const timer=setTimeout(()=>ctrl.abort(),15000);
  try{
    const r=await fetch(url,{...opts,signal:ctrl.signal});
    let data=null;try{data=await r.json();}catch(e){}
    return {status:r.status,ok:r.ok,data};
  }catch(e){
    if(e.name==='AbortError')throw new Error('Permintaan timeout (15 detik). Coba lagi.');
    throw new Error('Gagal menghubungi API publik — cek koneksi, atau API-nya sedang membatasi/menolak permintaan dari browser (CORS/rate limit).');
  }finally{clearTimeout(timer);}
}

LIVE['my-ip']=t=>{
  panel(t,`<div class="out" id="out">Mengambil IP publik kamu…</div>
  <div class="btns"><button class="btn primary" id="go">Cek lagi</button>
  <button class="btn" id="cp">Salin IP</button></div>
  <p class="muted">IP diambil dari api.ipify.org langsung dari browser kamu.
  Kalau pakai VPN/proxy, yang tampil IP VPN/proxy itu.</p>`);
  let lastIp='';
  const run=async()=>{
    $('out').textContent='Mengambil IP publik kamu…';
    const [v4,v6]=await Promise.allSettled([
      fetchJson('https://api.ipify.org?format=json'),
      fetchJson('https://api64.ipify.org?format=json')]);
    const ip4=v4.status==='fulfilled'&&v4.value.data?v4.value.data.ip:null;
    const ip6=v6.status==='fulfilled'&&v6.value.data?v6.value.data.ip:null;
    if(!ip4&&!ip6){$('out').textContent='Gagal mengambil IP — cek koneksi internet lalu coba lagi.';return;}
    lastIp=ip4||ip6;
    $('out').innerHTML=`<div class="muted">IP publik kamu</div><div class="big">${netEsc(lastIp)}</div>`
      +kvRows([['IPv4',ip4],['IPv6 / dual-stack',ip6&&ip6!==ip4?ip6:null],
        ['Browser',navigator.userAgent]]);
  };
  $('go').onclick=run;
  $('cp').onclick=e=>copyText(lastIp,e.target);
  run();
};

LIVE['ip-lookup']=t=>{
  const tool=netTool(t,{label:'Alamat IP (kosongkan untuk IP kamu sendiri)',
    placeholder:'Contoh: 8.8.8.8',btn:'Cari lokasi IP',
    note:'Lokasi perkiraan dari database ipwho.is — akuratnya sebatas kota/ISP, bukan alamat persis.'});
  tool.onGo(async()=>{
    const ip=tool.q();
    if(ip&&!/^[0-9a-fA-F:.]+$/.test(ip))throw new Error('Format IP tidak valid.');
    setOut('Mencari…');
    const {status,data}=await fetchJson('/api/ip'+(ip?'?ip='+encodeURIComponent(ip):''));
    if(status===429)throw new Error('Kuota gratis ipwho.is untuk situs ini habis hari ini (1.000/hari). Coba lagi besok.');
    if(!data||data.success===false)
      throw new Error((data&&data.message)||'IP tidak ditemukan / tidak valid.');
    const c=data.connection||{},tz=data.timezone||{};
    $('out').innerHTML=`<div class="big" style="font-size:24px">${netEsc(data.ip)}</div>`+kvRows([
      ['Negara',(data.country||'')+(data.country_code?' ('+data.country_code+')':'')],
      ['Wilayah',data.region],['Kota',data.city],['Kode pos',data.postal],
      ['Koordinat',(data.latitude!=null?data.latitude+', '+data.longitude:null)],
      ['ISP',c.isp],['Organisasi',c.org],['ASN',c.asn?'AS'+c.asn:null],
      ['Zona waktu',tz.id],['Kode telepon',data.calling_code?'+'+data.calling_code:null]]);
    if(data.latitude!=null)$('out').innerHTML+=
      `<p class="muted"><a href="https://www.openstreetmap.org/?mlat=${data.latitude}&mlon=${data.longitude}#map=11/${data.latitude}/${data.longitude}" target="_blank" rel="noopener">Lihat di peta (OpenStreetMap)</a></p>`;
  });
};

const DNS_TYPES={1:'A',2:'NS',5:'CNAME',6:'SOA',15:'MX',16:'TXT',28:'AAAA',33:'SRV',257:'CAA'};
LIVE['dns-lookup']=t=>{
  const tool=netTool(t,{label:'Domain',placeholder:'Contoh: example.com',btn:'Cek DNS',
    extra:`<label>Tipe record</label><select id="type">
      <option value="ALL">Semua (A, AAAA, CNAME, MX, TXT, NS, SOA, CAA, SRV)</option>
      ${['A','AAAA','CNAME','MX','TXT','NS','SOA','CAA','SRV'].map(x=>`<option>${x}</option>`).join('')}
      </select>`,
    note:'Record diambil dari Google Public DNS (dns.google) lewat DNS-over-HTTPS.'});
  tool.onGo(async()=>{
    const domain=assertDomain(cleanDomain(tool.q()));
    const types=$('type').value==='ALL'
      ?['A','AAAA','CNAME','MX','TXT','NS','SOA','CAA','SRV']:[$('type').value];
    setOut('Menghubungi dns.google…');
    const results=await Promise.all(types.map(async type=>{
      const {data}=await fetchJson('https://dns.google/resolve?name='
        +encodeURIComponent(domain)+'&type='+type);
      return {type,data};
    }));
    const nx=results.some(r=>r.data&&r.data.Status===3);
    if(nx){setOut(domain+' tidak ditemukan (NXDOMAIN) — domainnya mungkin belum terdaftar atau salah ketik.');return;}
    const lines=[];
    results.forEach(({type,data})=>{
      const answers=(data&&data.Answer)||[];
      if(!answers.length){lines.push(type.padEnd(6)+'— tidak ada record');return;}
      answers.forEach(a=>lines.push(
        (DNS_TYPES[a.type]||type).padEnd(6)+'TTL '+String(a.TTL).padEnd(7)+a.data));
    });
    const ad=results.some(r=>r.data&&r.data.AD);
    setOut(domain+(ad?' · DNSSEC tervalidasi (AD)':'')+'\n\n'+lines.join('\n'));
  });
};

async function rdapLookup(kind,name){
  return fetchJson('/api/rdap?kind='+kind+'&name='+encodeURIComponent(name));
}
const rdapEvent=(data,action)=>{
  const ev=((data&&data.events)||[]).find(e=>e.eventAction===action);
  return ev?new Date(ev.eventDate).toLocaleDateString('id-ID',
    {day:'numeric',month:'long',year:'numeric'}):null;
};
const rdapRegistrar=data=>{
  const ent=((data&&data.entities)||[]).find(e=>(e.roles||[]).includes('registrar'));
  if(!ent||!ent.vcardArray)return null;
  const fn=ent.vcardArray[1].find(v=>v[0]==='fn');
  return fn?fn[3]:null;
};

LIVE['domain-checker']=t=>{
  const tool=netTool(t,{label:'Nama domain (boleh tanpa ekstensi)',
    placeholder:'Contoh: jakowitools atau jakowitools.com',btn:'Cek ketersediaan',
    note:'Dicek lewat RDAP (pengganti WHOIS). "Kemungkinan tersedia" bukan jaminan — '
      +'nama bisa saja premium, reserved, atau TLD-nya tidak punya RDAP. Konfirmasi akhir tetap di registrar.'});
  tool.onGo(async()=>{
    let name=cleanDomain(tool.q());
    if(!name)throw new Error('Isi nama domain dulu.');
    const candidates=name.includes('.')?[assertDomain(name)]
      :['.com','.id','.co.id','.net','.org','.io','.dev','.app'].map(ext=>name+ext);
    const rows=[];
    for(const domain of candidates){
      setOut('Mengecek '+domain+'…');
      try{
        const {status,data}=await rdapLookup('domain',domain);
        if(status===200)rows.push([domain,'Sudah terdaftar'
          +(rdapEvent(data,'expiration')?' · kedaluwarsa '+rdapEvent(data,'expiration'):'')]);
        else if(status===404)rows.push([domain,'Kemungkinan tersedia ✓']);
        else rows.push([domain,'Tidak pasti (RDAP menjawab '+status+')']);
      }catch(e){rows.push([domain,'Tidak bisa dicek saat ini (registry/API tidak menjawab)']);}
      await new Promise(r=>setTimeout(r,350));
    }
    $('out').innerHTML=kvRows(rows)
      +'<p class="muted">Konfirmasi & beli tetap lewat registrar pilihanmu.</p>';
  });
};

LIVE['whois-lookup']=t=>{
  const tool=netTool(t,{label:'Domain atau alamat IP',placeholder:'Contoh: example.com atau 8.8.8.8',
    btn:'Cek WHOIS (RDAP)',
    note:'Data registrasi resmi dari registry lewat RDAP (rdap.org). Sebagian ccTLD tidak mengizinkan '
      +'permintaan lewat server JakowiTools. Sebagian TLD memang tidak menyediakan RDAP.'});
  tool.onGo(async()=>{
    const q=tool.q().toLowerCase();
    if(!q)throw new Error('Isi domain atau IP dulu.');
    const isIp=/^[0-9a-fA-F:.]+$/.test(q)&&/[0-9]/.test(q)&&!/[g-z]/.test(q);
    setOut('Menghubungi registry RDAP…');
    const {status,data}=await rdapLookup(isIp?'ip':'domain',isIp?q:assertDomain(cleanDomain(q)));
    if(status===404)throw new Error('Tidak ada record RDAP untuk "'+q+'" — kemungkinan belum terdaftar, atau TLD-nya tidak menyediakan RDAP.');
    if(status!==200||!data)throw new Error('RDAP menjawab status '+status+'. Coba lagi sebentar lagi.');
    if(isIp){
      $('out').innerHTML=kvRows([
        ['IP / blok',q],['Nama blok',data.name],['Handle',data.handle],
        ['Rentang',(data.startAddress||'')+' – '+(data.endAddress||'')],
        ['Negara',data.country],['Status',(data.status||[]).join(', ')],
        ['Terdaftar',rdapEvent(data,'registration')],['Terakhir diubah',rdapEvent(data,'last changed')]]);
    }else{
      $('out').innerHTML=kvRows([
        ['Domain',data.ldhName||q],['Registrar',rdapRegistrar(data)],
        ['Status',(data.status||[]).join(', ')],
        ['Terdaftar',rdapEvent(data,'registration')],
        ['Kedaluwarsa',rdapEvent(data,'expiration')],
        ['Terakhir diubah',rdapEvent(data,'last changed')],
        ['Nameserver',((data.nameservers||[]).map(n=>n.ldhName).join(', '))||null],
        ['DNSSEC',data.secureDNS?(data.secureDNS.delegationSigned?'Aktif':'Tidak aktif'):null]]);
    }
    $('out').innerHTML+='<details style="margin-top:10px"><summary class="muted">JSON mentah RDAP</summary>'
      +'<pre style="white-space:pre-wrap;font-size:12px">'+netEsc(JSON.stringify(data,null,2))+'</pre></details>';
  });
};

LIVE['mac-lookup']=t=>{
  const tool=netTool(t,{label:'MAC address',placeholder:'Contoh: 00:1B:44:11:3A:B7',btn:'Cari vendor',
    note:'Hanya 3 oktet pertama (prefix vendor/OUI) yang dikirim — MAC lengkapmu tidak dikirim. Dicek lewat server JakowiTools karena API vendor aslinya memblokir browser (CORS).'});
  tool.onGo(async()=>{
    const hex=tool.q().replace(/[^0-9a-fA-F]/g,'').toUpperCase();
    if(hex.length<6)throw new Error('MAC address minimal 3 oktet, contoh 00:1B:44.');
    const oui=hex.slice(0,6).match(/../g).join(':');
    setOut('Mencari vendor untuk prefix '+oui+'…');
    const {status,data}=await fetchJson('/api/mac?oui='+encodeURIComponent(oui));
    if(status===404){setOut('Prefix '+oui+' tidak ditemukan di database vendor (mungkin MAC acak/privasi dari HP).');return;}
    if(status===429)throw new Error('Terlalu banyak permintaan, tunggu sebentar lalu coba lagi.');
    if(status!==200||!data||!data.vendor)throw new Error((data&&data.error)||'Server menjawab status '+status+'.');
    const text=data.vendor;
    $('out').innerHTML=`<div class="big" style="font-size:24px">${netEsc(text)}</div>`
      +kvRows([['Prefix (OUI)',oui],
        ['MAC yang dicek',hex.match(/../g).join(':')],
        ['Jenis',(parseInt(hex.slice(0,2),16)&2)?'Locally administered (sering MAC acak/privasi)':'Universally administered (dari pabrik)']]);
  });
};

function netTargetUrl(raw){
  let s=raw.trim();
  if(!s)throw new Error('Isi alamat website dulu.');
  if(!/^https?:\/\//i.test(s))s='https://'+s;
  let u;try{u=new URL(s);}catch(e){throw new Error('Alamat tidak valid, contoh: example.com');}
  return u;
}
async function timedFetch(url,timeoutMs){
  const ctrl=new AbortController();const timer=setTimeout(()=>ctrl.abort(),timeoutMs);
  const start=performance.now();
  try{
    await fetch(url,{mode:'no-cors',cache:'no-store',signal:ctrl.signal});
    return Math.round(performance.now()-start);
  }finally{clearTimeout(timer);}
}

LIVE['website-status']=t=>{
  const tool=netTool(t,{label:'Alamat website',placeholder:'Contoh: example.com',btn:'Cek status',
    note:'Dicek langsung dari browser kamu. Karena batas CORS, kode status persis (200/404/500) '
      +'tidak bisa dibaca — yang terdeteksi: server menjawab atau tidak.'});
  tool.onGo(async()=>{
    const u=netTargetUrl(tool.q());
    setOut('Menghubungi '+u.hostname+'…');
    try{
      const ms=await timedFetch(u.href,10000);
      $('out').innerHTML=`<div class="big" style="font-size:24px">🟢 ${netEsc(u.hostname)} menjawab</div>`
        +kvRows([['Waktu respons','±'+ms+' ms'],['URL dicek',u.href],
          ['Catatan','Server merespons dari jaringan kamu. Halaman bisa saja error 404/500 — itu tidak terbaca dari browser.']]);
    }catch(e){
      $('out').innerHTML=`<div class="big" style="font-size:24px">🔴 ${netEsc(u.hostname)} tidak menjawab</div>`
        +kvRows([['URL dicek',u.href],
          ['Kemungkinan','Situs down, DNS gagal, sertifikat bermasalah, atau jaringan kamu yang bermasalah. Coba buka langsung di tab baru untuk memastikan.']]);
    }
  });
};

LIVE['ping-test']=t=>{
  const tool=netTool(t,{label:'Host / alamat website',placeholder:'Contoh: example.com',btn:'Ping 4x',
    note:'Browser tidak bisa ICMP ping asli. Ini estimasi dari waktu respons HTTP ke host-nya — '
      +'cukup untuk membandingkan cepat/lambat, bukan angka ping jaringan persis.'});
  tool.onGo(async()=>{
    const u=netTargetUrl(tool.q());
    const times=[];
    for(let i=1;i<=4;i++){
      setOut('Ping '+u.hostname+'… ('+i+'/4)');
      try{times.push(await timedFetch(u.origin+'/favicon.ico?jakowi-ping='+Date.now()+'-'+i,8000));}
      catch(e){times.push(null);}
      await new Promise(r=>setTimeout(r,300));
    }
    const ok=times.filter(x=>x!=null);
    if(!ok.length){setOut('🔴 '+u.hostname+' tidak menjawab sama sekali (4/4 gagal).');return;}
    const avg=Math.round(ok.reduce((a,b)=>a+b,0)/ok.length);
    setOut('Estimasi respons HTTP ke '+u.hostname+':\n\n'
      +times.map((x,i)=>'Percobaan '+(i+1)+': '+(x==null?'gagal/timeout':'±'+x+' ms')).join('\n')
      +'\n\nRata-rata ±'+avg+' ms · tercepat ±'+Math.min(...ok)+' ms · terlambat ±'+Math.max(...ok)
      +' ms · gagal '+(4-ok.length)+'/4');
  });
};

/* Speed Test versi web (terinspirasi blip): ping, download, upload diukur
   langsung dari browser pengunjung ke speed.cloudflare.com (endpoint publik
   Cloudflare, CORS terbuka). Metadata koneksi dibaca dari header cf-meta-*
   pada respons download. Riwayat hanya di localStorage browser pengunjung. */
LIVE['speed-test']=t=>{
  panel(t,`
  <div class="spTerm" id="spTerm" data-theme="cyber">
    <div class="spHead">
      <div class="spLogo" aria-hidden="true">SPEED<span>_TEST</span></div>
      <div class="spHeadMeta">
        <span class="spBadge" id="spPrivBadge">PRIVACY OFF</span>
        <span>bandwidth &amp; latency monitor · v1.1</span>
        <span>Payload&nbsp;: <b id="spPayload">25 MB ↓ / 10 MB ↑</b></span>
        <span>Server&nbsp;&nbsp;: <b>speed.cloudflare.com</b></span>
      </div>
      <div class="spTrends" aria-hidden="true">
        <div class="spTrendsTitle">SPEED TRENDS</div>
        <div>↓ <span id="spTrendDown">░░░░░░░░░░</span> <b id="spPeakDown">max —</b></div>
        <div>↑ <span id="spTrendUp">░░░░░░░░░░</span> <b id="spPeakUp">max —</b></div>
        <div>◷ <span id="spTrendPing">░░░░░░░░░░</span> <b id="spPeakPing">ping —</b></div>
      </div>
    </div>
    <div class="spPanels">
      <fieldset class="spBox"><legend>CONNECTION PROFILE</legend><div id="spProfile"></div></fieldset>
      <fieldset class="spBox"><legend>EDGE &amp; ROUTE</legend><div id="spEdge"></div></fieldset>
    </div>
    <div class="spMetrics2">
      <fieldset class="spBox spMetric2 ping" id="spCardPing"><legend>LATENCY</legend>
        <div class="spMetricVal"><span id="spPing">–</span><small>ms</small></div>
        <div class="spBlocks"><i id="spPingBar"></i></div></fieldset>
      <fieldset class="spBox spMetric2 down" id="spCardDown"><legend>DOWNLOAD</legend>
        <div class="spMetricVal"><span id="spDown">–</span><small>Mbps</small></div>
        <div class="spBlocks"><i id="spDownBar"></i></div></fieldset>
      <fieldset class="spBox spMetric2 up" id="spCardUp"><legend>UPLOAD</legend>
        <div class="spMetricVal"><span id="spUp">–</span><small>Mbps</small></div>
        <div class="spBlocks"><i id="spUpBar"></i></div></fieldset>
    </div>
    <div class="spProgressRow">
      <div class="spProgress"><i id="spProgressBar"></i></div>
      <span id="spProgressPct">0%</span>
    </div>
    <div class="spWave" id="spWave" aria-hidden="true"></div>
    <div class="spStatus" id="spStatus">● Ready — press [R] or hit RUN_TEST</div>
    <div class="out spOut2" id="out">Tekan <b>RUN_TEST</b> untuk mengukur ping, download, dan upload koneksimu ke server Cloudflare terdekat.</div>
    <div class="spControls2">
      <div class="spSeg2" id="spSeg" role="group" aria-label="Ukuran tes">
        <button type="button" data-size="hemat">HEMAT<small>10/5 MB</small></button>
        <button type="button" data-size="standar" class="active">STANDAR<small>25/10 MB</small></button>
        <button type="button" data-size="akurat">AKURAT<small>50/20 MB</small></button>
        <button type="button" data-size="turbo">TURBO<small>100/25 MB</small></button>
      </div>
      <label class="spSwitch2"><input type="checkbox" id="spPrivacy"><span class="spSwitchTrack"></span>PRIVACY</label>
    </div>
    <div class="btns spBtns2">
      <button class="btn spRun" id="go">[R] RUN_TEST</button>
      <button class="btn spGhost" id="spStop" disabled>[Esc] STOP</button>
      <button class="btn spGhost" id="cp">COPY_RESULT</button>
      <button class="btn spGhost" id="spCopyJson">COPY_JSON</button>
      <button class="btn spGhost" id="spCopyCsv">COPY_CSV</button>
      <button class="btn spGhost" id="spTheme">[C] THEME: CYBER</button>
    </div>
    <div id="spHist"></div>
    <div class="spKeys" aria-hidden="true">
      <span><b>R</b> Run</span><span><b>S</b> Size</span><span><b>P</b> Privacy</span><span><b>C</b> Theme</span><span><b>Esc</b> Stop</span><span><b>Q</b> Semua tools</span>
    </div>
  </div>
  <p class="muted">Diukur langsung dari browser kamu — yang terukur kecepatan perangkat ini,
  termasuk pengaruh WiFi, VPN, dan jaringanmu saat ini. Riwayat tes hanya tersimpan
  di browser ini, tidak dikirim ke server JakowiTools.</p>`);
  const PRESETS={hemat:[10,5],standar:[25,10],akurat:[50,20],turbo:[100,25]};
  const spCfg=(()=>{try{return JSON.parse(localStorage.getItem('jakowi-speed-config')||'{}');}catch(e){return{};}})();
  const saveCfg=()=>{try{localStorage.setItem('jakowi-speed-config',JSON.stringify({size:sizeKey,theme:THEMES[themeIdx][0],privacy:$('spPrivacy').checked}));}catch(e){}};
  const BASE='https://speed.cloudflare.com';
  let ctrl=null,xhrs=[],lastResult=null,lastText='';
  const fmtMbps=v=>v>=100?String(Math.round(v)):v>=10?v.toFixed(1):v.toFixed(2);
  const barPct=mbps=>Math.min(100,Math.log10(mbps+1)/Math.log10(1001)*100);
  const setStat=(id,barId,text,pct)=>{
    $(id).textContent=text;
    if(barId)$(barId).style.width=Math.max(0,Math.min(100,pct||0))+'%';
  };
  let sizeKey='standar';
  const setProgress=(pct,status)=>{
    const p=Math.max(0,Math.min(100,Math.round(pct||0)));
    $('spProgressBar').style.width=p+'%';
    $('spProgressPct').textContent=p+'%';
    if(status)$('spStatus').textContent=status;
  };
  let waveSamples=[];
  const pushWave=mbps=>{
    waveSamples.push(mbps);if(waveSamples.length>48)waveSamples.shift();
    const max=Math.max(...waveSamples,1),blocks='▁▂▃▄▅▆▇█';
    $('spWave').textContent=waveSamples.map(v=>blocks[Math.min(7,Math.floor(v/max*8))]).join('');
  };
  const setActiveCard=id=>{
    ['spCardPing','spCardDown','spCardUp'].forEach(c=>$(c).classList.toggle('active',c===id));
  };
  const REDACT='░'.repeat(14);
  const COLO_CITY={CGK:'Jakarta',SIN:'Singapore',KUL:'Kuala Lumpur',HKG:'Hong Kong',NRT:'Tokyo',ICN:'Seoul',SYD:'Sydney',BOM:'Mumbai',DEL:'New Delhi',FRA:'Frankfurt',LHR:'London',AMS:'Amsterdam',CDG:'Paris',LAX:'Los Angeles',SFO:'San Francisco',ORD:'Chicago',IAD:'Washington',GRU:'São Paulo'};
  const profRow=(k,v)=>`<div class="spRow"><span>${k}</span><b>${netEsc(v||'—')}</b></div>`;
  const renderProfile=(meta)=>{
    const priv=$('spPrivacy').checked,m=meta||{};
    $('spPrivBadge').textContent=priv?'PRIVACY ON':'PRIVACY OFF';
    $('spPrivBadge').classList.toggle('on',priv);
    const conn=navigator.connection||{};
    const iface=[conn.type,conn.effectiveType].filter(Boolean).join(' · ')||'Browser';
    $('spProfile').innerHTML=
      profRow('ISP',priv?REDACT:(m.isp||null))
      +profRow('ASN',m.asn?'AS'+m.asn:null)
      +profRow('Location',priv?REDACT:([m.city,m.country].filter(Boolean).join(', ')||null))
      +profRow('Interface',iface)
      +profRow('Jitter',lastResult&&lastResult.jitter!=null?'±'+lastResult.jitter+' ms':null);
    $('spEdge').innerHTML=
      profRow('Node',m.colo?(m.colo+(COLO_CITY[m.colo]?' ('+COLO_CITY[m.colo]+')':'')):null)
      +profRow('Server','speed.cloudflare.com (Anycast)')
      +profRow('Protocol','HTTPS / TLS')
      +profRow('Public IP',priv?REDACT:(m.ip||null));
  };
  const applySize=key=>{
    sizeKey=key;
    $('spSeg').querySelectorAll('button').forEach(b=>b.classList.toggle('active',b.dataset.size===key));
    const [d,u]=PRESETS[key];
    $('spPayload').textContent=d+' MB ↓ / '+u+' MB ↑';
    saveCfg();
  };
  $('spSeg').addEventListener('click',e=>{
    const btn=e.target.closest('button[data-size]');
    if(!btn||btn.disabled)return;
    applySize(btn.dataset.size);
  });
  const THEMES=[['cyber','CYBER'],['catppuccin','CATPPUCCIN'],['dracula','DRACULA'],['tokyo','TOKYO NIGHT'],['nord','NORD'],['gruvbox','GRUVBOX'],['solarized-dark','SOLARIZED DARK'],['solarized-light','SOLARIZED LIGHT']];
  let themeIdx=Math.max(0,THEMES.findIndex(x=>x[0]===spCfg.theme));
  const applyTheme=()=>{
    $('spTerm').dataset.theme=THEMES[themeIdx][0];
    $('spTheme').textContent='[C] THEME: '+THEMES[themeIdx][1];
    saveCfg();
  };
  const cycleTheme=()=>{themeIdx=(themeIdx+1)%THEMES.length;applyTheme();};
  $('spTheme').onclick=cycleTheme;
  const loadHist=()=>{try{return JSON.parse(localStorage.getItem('jakowi-speed-history')||'[]');}catch(e){return[];}};
  const trendBar=(vals)=>{
    if(!vals.length)return '░'.repeat(10);
    const max=Math.max(...vals,1);
    const blocks=' ▁▂▃▄▅▆▇█';
    return vals.slice(-10).map(v=>blocks[Math.max(1,Math.round(v/max*8))]).join('').padEnd(10,'░');
  };
  const renderHist=()=>{
    const hist=loadHist();
    const chron=[...hist].reverse();
    $('spTrendDown').textContent=trendBar(chron.map(h=>h.down));
    $('spTrendUp').textContent=trendBar(chron.map(h=>h.up));
    $('spPeakDown').textContent=hist.length?'max '+fmtMbps(Math.max(...hist.map(h=>h.down))):'max —';
    $('spPeakUp').textContent=hist.length?'max '+fmtMbps(Math.max(...hist.map(h=>h.up))):'max —';
    $('spTrendPing').textContent=trendBar(chron.map(h=>h.ping));
    $('spPeakPing').textContent=hist.length?'ping '+Math.min(...hist.map(h=>h.ping))+'–'+Math.max(...hist.map(h=>h.ping))+' ms':'ping —';
    if(!hist.length){$('spHist').innerHTML='';return;}
    const avg=k=>hist.reduce((a,h)=>a+h[k],0)/hist.length;
    $('spHist').innerHTML='<div class="spHistHead"><span>TEST HISTORY</span><span>'
      +hist.length+' runs · avg ↓'+fmtMbps(avg('down'))+' ↑'+fmtMbps(avg('up'))
      +' · peak ↓'+fmtMbps(Math.max(...hist.map(h=>h.down)))+' Mbps</span></div>'
      +'<div class="spHistWrap"><table class="spHistTable"><thead><tr><th>#</th><th>Date &amp; Time</th><th>Ping</th><th>Down</th><th>Up</th></tr></thead><tbody>'
      +hist.map((h,i)=>`<tr class="spHistRow" data-i="${i}" title="Klik untuk detail"><td>${hist.length-i}</td><td>${netEsc(new Date(h.at).toLocaleString('id-ID'))}</td>`
        +`<td class="cPing">${h.ping} ms</td><td class="cDown">${fmtMbps(h.down)} Mbps</td><td class="cUp">${fmtMbps(h.up)} Mbps</td>`
        +`<td><button class="spDel" data-del="${i}" title="Hapus baris ini">✕</button></td></tr>`).join('')
      +'</tbody></table></div>'
      +'<div class="btns"><button class="btn spGhost" id="spExportHist">EXPORT_JSON</button>'
      +'<button class="btn spGhost" id="spClearHist">CLEAR_HISTORY</button></div>';
    $('spHist').querySelectorAll('.spHistRow').forEach(row=>{
      row.onclick=e=>{
        if(e.target.dataset.del!=null)return;
        const h=hist[+row.dataset.i];
        setOut('Detail tes '+new Date(h.at).toLocaleString('id-ID')
          +'\nPing: '+h.ping+' ms'+(h.jitter!=null?' (jitter ±'+h.jitter+' ms)':'')
          +'\nDownload: '+fmtMbps(h.down)+' Mbps\nUpload: '+fmtMbps(h.up)+' Mbps'
          +(h.sizeLabel?'\nUkuran: '+h.sizeLabel:''));
      };
    });
    $('spHist').querySelectorAll('[data-del]').forEach(btn=>{
      btn.onclick=()=>{
        const arr=loadHist();arr.splice(+btn.dataset.del,1);
        try{localStorage.setItem('jakowi-speed-history',JSON.stringify(arr));}catch(e){}
        renderHist();
      };
    });
    $('spExportHist').onclick=e=>copyText(JSON.stringify(loadHist(),null,2),e.target);
    $('spClearHist').onclick=()=>{try{localStorage.removeItem('jakowi-speed-history');}catch(e){}renderHist();};
  };
  const metaRows=r=>{
    if(!r)return[];
    const priv=$('spPrivacy').checked,m=r.meta||{};
    return [
      ['ISP',priv?null:(m.isp||null)],
      ['Server Cloudflare',m.colo||null],
      ['Lokasi',priv?null:([m.city,m.country].filter(Boolean).join(', ')||null)],
      ['ASN',m.asn?'AS'+m.asn:null],
      ['IP publik',priv?null:(m.ip||null)],
      ['Jitter ping',r.jitter!=null?'±'+r.jitter+' ms':null],
      ['Ukuran tes',r.sizeLabel],
      ['Waktu tes',new Date(r.at).toLocaleString('id-ID')]];
  };
  const showResult=r=>{
    setProgress(100,'● Test complete — press [R] to run again');
    setActiveCard(null);
    renderProfile(r.meta);
    const verdict=r.down>=50?'Kencang — streaming 4K dan download besar nyaman.'
      :r.down>=20?'Bagus — streaming HD dan meeting online lancar.'
      :r.down>=5?'Cukup — browsing dan streaming SD/HD masih oke.'
      :'Lambat — streaming dan meeting online mungkin tersendat.';
    $('out').innerHTML=`<div class="big" style="font-size:24px">↓ ${fmtMbps(r.down)} Mbps · ↑ ${fmtMbps(r.up)} Mbps · Ping ${r.ping} ms</div>`
      +`<p>${verdict}</p>`+kvRows(metaRows(r));
    const priv=$('spPrivacy').checked,m=r.meta||{};
    lastText=`Speed Test JakowiTools\nPing: ${r.ping} ms\nDownload: ${fmtMbps(r.down)} Mbps\nUpload: ${fmtMbps(r.up)} Mbps`
      +(m.colo?`\nServer: Cloudflare ${m.colo}`:'')
      +(!priv&&m.city?`\nLokasi: ${[m.city,m.country].filter(Boolean).join(', ')}`:'')
      +(!priv&&m.ip?`\nIP: ${m.ip}`:'');
  };
  $('spPrivacy').addEventListener('change',()=>{saveCfg();renderProfile(lastResult?lastResult.meta:null);if(lastResult)showResult(lastResult);});
  $('cp').onclick=e=>copyText(lastText||'Belum ada hasil tes.',e.target);
  $('spCopyJson').onclick=e=>{
    if(!lastResult){copyText('Belum ada hasil tes.',e.target);return;}
    const priv=$('spPrivacy').checked,m=lastResult.meta||{};
    copyText(JSON.stringify({ping_ms:lastResult.ping,jitter_ms:lastResult.jitter,
      download_mbps:+lastResult.down.toFixed(2),upload_mbps:+lastResult.up.toFixed(2),
      size:lastResult.sizeLabel,tested_at:new Date(lastResult.at).toISOString(),
      server:'speed.cloudflare.com',colo:m.colo||null,
      isp:priv?null:(m.isp||null),asn:m.asn?'AS'+m.asn:null,
      location:priv?null:([m.city,m.country].filter(Boolean).join(', ')||null),
      ip:priv?null:(m.ip||null)},null,2),e.target);
  };
  $('spCopyCsv').onclick=e=>{
    if(!lastResult){copyText('Belum ada hasil tes.',e.target);return;}
    copyText('ping_ms,download_mbps,upload_mbps\n'+lastResult.ping+','
      +lastResult.down.toFixed(2)+','+lastResult.up.toFixed(2),e.target);
  };
  $('spStop').onclick=()=>{if(ctrl)ctrl.abort();xhrs.forEach(x=>{try{x.abort();}catch(e){}});};

  async function measurePing(signal,meta){
    const warm=await fetch(BASE+'/__down?bytes=1000&jakowi='+Date.now(),
      {cache:'no-store',signal});
    await warm.arrayBuffer();
    meta.ip=warm.headers.get('cf-meta-ip');
    meta.colo=warm.headers.get('cf-meta-colo');
    meta.asn=warm.headers.get('cf-meta-asn');
    meta.city=warm.headers.get('cf-meta-city');
    meta.country=warm.headers.get('cf-meta-country');
    try{
      const who=await (await fetch('https://ipwho.is/',{cache:'no-store',signal})).json();
      if(who&&who.success!==false){
        meta.isp=(who.connection&&(who.connection.isp||who.connection.org))||meta.isp;
        meta.asn=meta.asn||(who.connection&&who.connection.asn);
        meta.city=meta.city||who.city;meta.country=meta.country||who.country;
        meta.ip=meta.ip||who.ip;
      }
    }catch(e){if(e.name==='AbortError')throw e;}
    const times=[];
    for(let i=0;i<5;i++){
      setProgress(i*4,'● Measuring latency… ('+(i+1)+'/5)');setOut('Mengukur ping… ('+(i+1)+'/5)');
      const start=performance.now();
      const r=await fetch(BASE+'/__down?bytes=0&jakowi='+Date.now()+'-'+i,
        {cache:'no-store',signal});
      await r.arrayBuffer();
      times.push(performance.now()-start);
    }
    const sorted=[...times].sort((a,b)=>a-b);
    const ping=Math.round(sorted[Math.floor(sorted.length/2)]);
    let jitter=0;
    for(let i=1;i<times.length;i++)jitter+=Math.abs(times[i]-times[i-1]);
    jitter=Math.round(jitter/(times.length-1));
    return {ping,jitter};
  }

  async function measureDownload(totalMB,signal){
    const streams=4,perStream=Math.floor(totalMB*1e6/streams);
    let received=0,firstByte=0;
    const tick=setInterval(()=>{
      if(!firstByte)return;
      const elapsed=(performance.now()-firstByte)/1000;
      if(elapsed<0.3)return;
      const mbps=received*8/elapsed/1e6;
      setStat('spDown','spDownBar',fmtMbps(mbps),barPct(mbps));
      setProgress(20+received/(totalMB*1e6)*45,'● Testing download throughput… '+fmtMbps(mbps)+' Mbps');
      pushWave(mbps);
      setOut('Mengukur download… '+(received/1e6).toFixed(1)+' / '+totalMB+' MB');
    },200);
    try{
      await Promise.all(Array.from({length:streams},async(_,i)=>{
        const r=await fetch(BASE+'/__down?bytes='+perStream+'&jakowi='+Date.now()+'-'+i,
          {cache:'no-store',signal});
        if(!r.ok||!r.body)throw new Error('Server tes menjawab status '+r.status+'.');
        const reader=r.body.getReader();
        for(;;){
          const {done,value}=await reader.read();
          if(done)break;
          if(!firstByte)firstByte=performance.now();
          received+=value.length;
          if(performance.now()-firstByte>15000){await reader.cancel();break;}
        }
      }));
    }finally{clearInterval(tick);}
    const elapsed=Math.max((performance.now()-firstByte)/1000,0.01);
    return received*8/elapsed/1e6;
  }

  function measureUpload(totalMB){
    return new Promise((resolve,reject)=>{
      const streams=4,perStream=Math.floor(totalMB*1e6/streams);
      const block=new Uint8Array(65536);
      crypto.getRandomValues(block);
      const parts=[];
      let remaining=perStream;
      while(remaining>0){parts.push(block.subarray(0,Math.min(block.length,remaining)));remaining-=block.length;}
      const payload=new Blob(parts,{type:'application/octet-stream'});
      const loaded=new Array(streams).fill(0);
      let finished=0,firstProgress=0,settled=false;
      const start=performance.now();
      const tick=setInterval(()=>{
        const sent=loaded.reduce((a,b)=>a+b,0);
        const elapsed=(performance.now()-(firstProgress||start))/1000;
        if(elapsed<0.3||!sent)return;
        const mbps=sent*8/elapsed/1e6;
        setStat('spUp','spUpBar',fmtMbps(mbps),barPct(mbps));
        setProgress(65+sent/(totalMB*1e6)*35,'● Testing upload throughput… '+fmtMbps(mbps)+' Mbps');
        pushWave(mbps);
        setOut('Mengukur upload… '+(sent/1e6).toFixed(1)+' / '+totalMB+' MB');
      },200);
      const done=(fn,val)=>{if(settled)return;settled=true;clearInterval(tick);fn(val);};
      xhrs=Array.from({length:streams},(_,i)=>{
        const xhr=new XMLHttpRequest();
        xhr.open('POST',BASE+'/__up?jakowi='+Date.now()+'-'+i);
        xhr.timeout=20000;
        xhr.upload.onprogress=e=>{
          if(!firstProgress)firstProgress=performance.now();
          loaded[i]=e.loaded;
        };
        xhr.onload=()=>{loaded[i]=perStream;
          if(++finished===streams){
            const elapsed=Math.max((performance.now()-(firstProgress||start))/1000,0.01);
            done(resolve,totalMB*1e6*8/elapsed/1e6);
          }};
        xhr.onerror=()=>done(reject,new Error('Upload gagal — koneksi ke server tes terputus.'));
        xhr.ontimeout=()=>{
          const sent=loaded.reduce((a,b)=>a+b,0);
          const elapsed=Math.max((performance.now()-(firstProgress||start))/1000,0.01);
          if(sent>0)done(resolve,sent*8/elapsed/1e6);
          else done(reject,new Error('Upload timeout. Coba ukuran Hemat.'));
        };
        xhr.onabort=()=>done(reject,new DOMException('Dihentikan','AbortError'));
        xhr.send(payload);
        return xhr;
      });
    });
  }

  $('go').onclick=async()=>{
    const [downMB,upMB]=PRESETS[sizeKey];
    ctrl=new AbortController();xhrs=[];
    $('go').disabled=true;$('spStop').disabled=false;$('spSeg').querySelectorAll('button').forEach(b=>b.disabled=true);waveSamples=[];$('spWave').textContent='';setProgress(0,'● Detecting connection profile…');setActiveCard('spCardPing');
    setStat('spPing','spPingBar','…',0);
    setStat('spDown','spDownBar','–',0);
    setStat('spUp','spUpBar','–',0);
    try{
      const meta={};
      const {ping,jitter}=await measurePing(ctrl.signal,meta);
      setStat('spPing','spPingBar',String(ping),Math.max(4,100-ping/2));
      setProgress(20,'● Latency '+ping+' ms — testing download…');
      renderProfile(meta);
      setActiveCard('spCardDown');
      const down=await measureDownload(downMB,ctrl.signal);
      setStat('spDown','spDownBar',fmtMbps(down),barPct(down));
      setActiveCard('spCardUp');
      setOut('Mengukur upload…');
      const up=await measureUpload(upMB);
      setStat('spUp','spUpBar',fmtMbps(up),barPct(up));
      lastResult={at:Date.now(),ping,jitter,down,up,meta,
        sizeLabel:'Download '+downMB+' MB · Upload '+upMB+' MB'};
      showResult(lastResult);
      try{
        const hist=loadHist();
        hist.unshift({at:lastResult.at,ping,down,up});
        localStorage.setItem('jakowi-speed-history',JSON.stringify(hist.slice(0,10)));
      }catch(e){}
      renderHist();
    }catch(e){
      setActiveCard(null);
      if(e.name==='AbortError'){setProgress(0,'● Test stopped');setOut('Tes dihentikan.');}
      else setOut('Error: '+e.message+' Cek koneksi internet lalu coba lagi.');
    }finally{
      $('go').disabled=false;$('spStop').disabled=true;$('spSeg').querySelectorAll('button').forEach(b=>b.disabled=false);
      ctrl=null;xhrs=[];
    }
  };
  if(!document._spKeys){document._spKeys=true;document.addEventListener('keydown',e=>{
    if(!$('spTerm')||e.metaKey||e.ctrlKey||e.altKey)return;
    const tag=(e.target&&e.target.tagName)||'';
    if(/INPUT|TEXTAREA|SELECT/.test(tag))return;
    const k=e.key.toLowerCase();
    if(k==='r'&&!$('go').disabled)$('go').click();
    else if(k==='s'&&!$('go').disabled){
      const keys=Object.keys(PRESETS);
      applySize(keys[(keys.indexOf(sizeKey)+1)%keys.length]);
    }
    else if(k==='p'){$('spPrivacy').checked=!$('spPrivacy').checked;
      $('spPrivacy').dispatchEvent(new Event('change'));}
    else if(k==='c')cycleTheme();
    else if(k==='escape'&&!$('spStop').disabled)$('spStop').click();
    else if(k==='q')location.href='/';
  });}
  if(spCfg.privacy)$('spPrivacy').checked=true;
  applyTheme();
  applySize(PRESETS[spCfg.size]?spCfg.size:'standar');
  renderProfile(null);
  renderHist();
};

LIVE['bcrypt-generator']=t=>{
  panel(t,`<label>Password / teks</label>
  <input type="text" id="q" placeholder="Teks yang mau di-hash" autocomplete="off" spellcheck="false">
  <label>Rounds (cost)</label><select id="rounds">
    <option>8</option><option selected>10</option><option>12</option><option>14</option></select>
  <div class="out" id="out">Hash bcrypt dibuat lokal di browser (library bcryptjs dari CDN) — teksmu tidak dikirim ke mana pun. Maksimal 72 byte.</div>
  <div class="btns"><button class="btn primary" id="go">Buat hash</button>
  <button class="btn" id="cp">Salin hash</button></div>
  <label>Verifikasi: hash bcrypt yang sudah ada</label>
  <input type="text" id="hashIn" placeholder="$2a$10$…" autocomplete="off" spellcheck="false">
  <div class="btns"><button class="btn" id="verify">Cek cocok dengan teks di atas</button></div>`);
  let lastHash='';
  const loadBcrypt=async()=>(await loadLib('bcrypt','dcodeIO')).bcrypt;
  $('go').onclick=async()=>{
    const text=$('q').value;
    if(!text){$('out').textContent='Isi teks dulu.';return;}
    if(new TextEncoder().encode(text).length>72){
      $('out').textContent='Teks lebih dari 72 byte — bcrypt hanya memproses 72 byte pertama. Pendekkan dulu.';return;}
    $('go').disabled=true;$('out').textContent='Meng-hash (rounds '+$('rounds').value+')…';
    try{
      const bcrypt=await loadBcrypt();
      lastHash=await new Promise((res,rej)=>
        bcrypt.hash(text,+$('rounds').value,(e,h)=>e?rej(e):res(h)));
      $('out').textContent=lastHash;
    }catch(e){$('out').textContent='Error: '+e.message;}
    $('go').disabled=false;
  };
  $('cp').onclick=e=>copyText(lastHash,e.target);
  $('verify').onclick=async()=>{
    const text=$('q').value,hash=$('hashIn').value.trim();
    if(!text||!hash){$('out').textContent='Isi teks dan hash-nya dulu.';return;}
    $('out').textContent='Memverifikasi…';
    try{
      const bcrypt=await loadBcrypt();
      const ok=await new Promise((res,rej)=>
        bcrypt.compare(text,hash,(e,r)=>e?rej(e):res(r)));
      $('out').textContent=ok?'✅ Cocok — teks itu menghasilkan hash tersebut.'
        :'❌ Tidak cocok.';
    }catch(e){$('out').textContent='Error: format hash tidak valid ('+e.message+').';}
  };
};

LIVE['cert-decoder']=t=>{
  panel(t,`<label>Sertifikat PEM</label>
  <textarea id="q" placeholder="-----BEGIN CERTIFICATE-----&#10;…&#10;-----END CERTIFICATE-----" spellcheck="false"></textarea>
  <div class="out" id="out">Dibedah lokal di browser (library node-forge dari CDN). Jangan tempel private key — cukup sertifikat publiknya.</div>
  <div class="btns"><button class="btn primary" id="go">Bedah sertifikat</button>
  <button class="btn" id="cp">Salin hasil</button></div>`);
  $('cp').onclick=e=>copyText($('out').textContent,e.target);
  $('go').onclick=async()=>{
    const pem=$('q').value.trim();
    if(!pem.includes('BEGIN CERTIFICATE')){
      $('out').textContent='Tempel sertifikat PEM dulu (diawali -----BEGIN CERTIFICATE-----).';return;}
    $('go').disabled=true;$('out').textContent='Memuat library & membedah…';
    try{
      const forge=await loadLib('forge','forge');
      const cert=forge.pki.certificateFromPem(pem);
      const attrs=list=>list.map(a=>(a.shortName||a.name||a.type)+'='+a.value).join(', ');
      const san=cert.getExtension('subjectAltName');
      const names=san&&san.altNames?san.altNames.map(n=>n.value).join(', '):null;
      const der=forge.asn1.toDer(forge.pki.certificateToAsn1(cert)).getBytes();
      const md=forge.md.sha256.create();md.update(der);
      const fp=md.digest().toHex().toUpperCase().match(/../g).join(':');
      const now=new Date(),nb=cert.validity.notBefore,na=cert.validity.notAfter;
      const daysLeft=Math.ceil((na-now)/86400000);
      const keyBits=cert.publicKey&&cert.publicKey.n?cert.publicKey.n.bitLength()+' bit RSA':null;
      $('out').innerHTML=kvRows([
        ['Subject',attrs(cert.subject.attributes)],
        ['Issuer',attrs(cert.issuer.attributes)],
        ['Nama alternatif (SAN)',names],
        ['Berlaku dari',nb.toLocaleString('id-ID')],
        ['Berlaku sampai',na.toLocaleString('id-ID')],
        ['Status',now<nb?'Belum berlaku':now>na?'Sudah kedaluwarsa':'Aktif · sisa ±'+daysLeft+' hari'],
        ['Serial',cert.serialNumber],
        ['Kunci publik',keyBits],
        ['Fingerprint SHA-256',fp]]);
    }catch(e){$('out').textContent='Error: sertifikat tidak terbaca ('+e.message+').';}
    $('go').disabled=false;
  };
};


/* ============ BATCH 5: VIDEO & AUDIO (lokal di browser, tanpa server) ============ */
/* Audio: Web Audio decode + encoder WAV sendiri / MP3 via lamejs (CDN, dimuat
   hanya saat MP3 dipilih). Video: re-encode realtime via canvas.captureStream
   + MediaRecorder (WebM di Chrome/Firefox/Edge, MP4 di Safari). GIF: encoder
   GIF89a sendiri (palet 3-3-2 + LZW), frame diambil dengan seek video. */
const fmtDur=s=>!isFinite(s)?'?':(s>=60?Math.floor(s/60)+'m ':'')+Math.round(s%60)+'d';
function videoMeta(file){return new Promise((res,rej)=>{
  const url=URL.createObjectURL(file),v=document.createElement('video');
  v.preload='metadata';v.muted=true;v.playsInline=true;
  v.onloadedmetadata=()=>res({url,video:v,duration:v.duration,
    w:v.videoWidth,h:v.videoHeight});
  v.onerror=()=>{URL.revokeObjectURL(url);
    rej(new Error('Video tidak bisa dibaca browser ini — format/codec-nya mungkin tidak didukung (coba MP4/WebM/MOV).'));};
  v.src=url;});}
function showVideoMeta(file){
  videoMeta(file).then(m=>{
    if($('out'))$('out').textContent=`${file.name} · ${fmtBytes(file.size)} · `+
      `${m.w}×${m.h} px · durasi ${fmtDur(m.duration)}`;
    URL.revokeObjectURL(m.url);
  }).catch(e=>{if($('out'))$('out').textContent='Error: '+e.message;});
}
async function decodeAudio(file){
  const AC=window.AudioContext||window.webkitAudioContext;
  if(!AC)throw new Error('Browser ini tidak mendukung Web Audio.');
  const ctx=new AC();
  try{
    const buf=await file.arrayBuffer();
    return await ctx.decodeAudioData(buf);
  }catch(e){
    throw new Error('Audio di file ini tidak bisa di-decode browser — container/codec-nya '+
      'mungkin tidak didukung (mis. MKV/AVI). Coba MP4, WebM, MOV, MP3, WAV, OGG, atau M4A.');
  }finally{ctx.close().catch(()=>{});}
}
async function resampleAudio(buffer,rate,channels){
  const ch=channels||buffer.numberOfChannels;
  const r=rate||buffer.sampleRate;
  if(r===buffer.sampleRate&&ch===buffer.numberOfChannels)return buffer;
  const len=Math.max(1,Math.ceil(buffer.duration*r));
  const off=new OfflineAudioContext(ch,len,r);
  const src=off.createBufferSource();src.buffer=buffer;
  src.connect(off.destination);src.start();
  return off.startRendering();
}
function wavBlob(buffer){
  const ch=Math.min(2,buffer.numberOfChannels),rate=buffer.sampleRate,
        len=buffer.length,bytes=44+len*ch*2;
  const ab=new ArrayBuffer(bytes),dv=new DataView(ab);
  const wstr=(off,s)=>{for(let i=0;i<s.length;i++)dv.setUint8(off+i,s.charCodeAt(i));};
  wstr(0,'RIFF');dv.setUint32(4,bytes-8,true);wstr(8,'WAVEfmt ');
  dv.setUint32(16,16,true);dv.setUint16(20,1,true);dv.setUint16(22,ch,true);
  dv.setUint32(24,rate,true);dv.setUint32(28,rate*ch*2,true);
  dv.setUint16(32,ch*2,true);dv.setUint16(34,16,true);
  wstr(36,'data');dv.setUint32(40,len*ch*2,true);
  const chans=[];for(let c=0;c<ch;c++)chans.push(buffer.getChannelData(c));
  let off=44;
  for(let i=0;i<len;i++)for(let c=0;c<ch;c++){
    const s=Math.max(-1,Math.min(1,chans[c][i]));
    dv.setInt16(off,s<0?s*0x8000:s*0x7FFF,true);off+=2;
  }
  return new Blob([ab],{type:'audio/wav'});
}
async function mp3Blob(buffer,kbps){
  const lamejs=await loadLib('lame','lamejs');
  const ch=Math.min(2,buffer.numberOfChannels);
  const enc=new lamejs.Mp3Encoder(ch,buffer.sampleRate,kbps);
  const toI16=data=>{const o=new Int16Array(data.length);
    for(let i=0;i<data.length;i++){const s=Math.max(-1,Math.min(1,data[i]));
      o[i]=s<0?s*0x8000:s*0x7FFF;}return o;};
  const left=toI16(buffer.getChannelData(0));
  const right=ch>1?toI16(buffer.getChannelData(1)):null;
  const parts=[];
  for(let i=0;i<left.length;i+=1152){
    const l=left.subarray(i,i+1152);
    const out=right?enc.encodeBuffer(l,right.subarray(i,i+1152))
                   :enc.encodeBuffer(l);
    if(out.length)parts.push(new Uint8Array(out));
  }
  const end=enc.flush();
  if(end.length)parts.push(new Uint8Array(end));
  return new Blob(parts,{type:'audio/mpeg'});
}
const audioFormatSelect=`
  <div class="row2">
    <div><label>Format output</label><select id="afmt">
      <option value="mp3">MP3 (lebih kecil)</option>
      <option value="wav">WAV (lossless, besar)</option></select></div>
    <div><label>Bitrate MP3</label><select id="akbps">
      <option value="96">96 kbps</option>
      <option value="128" selected>128 kbps</option>
      <option value="192">192 kbps</option>
      <option value="320">320 kbps</option></select></div>
  </div>`;
async function exportAudio(file,suffix){
  setOut('Men-decode audio… (lokal, file tidak di-upload)');
  let buffer=await decodeAudio(file);
  const rateEl=$('arate'),chEl=$('achan');
  if(rateEl||chEl){
    buffer=await resampleAudio(buffer,
      rateEl&&+rateEl.value?+rateEl.value:0,
      chEl&&+chEl.value?+chEl.value:0);
  }
  const fmt=$('afmt').value;
  setOut(fmt==='mp3'?'Meng-encode MP3…':'Menulis WAV…');
  const blob=fmt==='mp3'?await mp3Blob(buffer,+$('akbps').value):wavBlob(buffer);
  downloadBlob(blob,baseName(file)+suffix+'.'+fmt);
  setOut(`Selesai — ${fmt.toUpperCase()} ${fmtDur(buffer.duration)}, `+
    `${buffer.sampleRate} Hz, ${Math.min(2,buffer.numberOfChannels)} channel, `+
    `${fmtBytes(blob.size)} sudah di-download.`);
}

LIVE['audio-converter']=t=>{
  const tool=docTool(t,{accept:'audio/*,.mp3,.wav,.ogg,.m4a,.flac,.aac',
    extra:audioFormatSelect+`
    <div class="row2">
      <div><label>Sample rate</label><select id="arate">
        <option value="0">Ikuti aslinya</option>
        <option value="48000">48000 Hz</option>
        <option value="44100">44100 Hz</option>
        <option value="22050">22050 Hz</option>
        <option value="16000">16000 Hz (suara/voice)</option></select></div>
      <div><label>Channel</label><select id="achan">
        <option value="0">Ikuti aslinya</option>
        <option value="2">Stereo</option>
        <option value="1">Mono (lebih kecil)</option></select></div>
    </div>`,
    note:'MP3/WAV/OGG/M4A/FLAC yang bisa di-decode browser kamu. MP3 di-encode lokal (library lamejs dari CDN).'});
  tool.onGo(async files=>exportAudio(files[0],''));
};

LIVE['audio-extractor']=t=>{
  const tool=docTool(t,{accept:'video/*,.mp4,.webm,.mov,.m4v',
    extra:audioFormatSelect,btn:'Ambil Audio & Download',
    note:'Ambil track audio dari video jadi MP3/WAV, lokal di browser.'});
  $('file').addEventListener('change',e=>{
    if(e.target.files[0])showVideoMeta(e.target.files[0]);});
  tool.onGo(async files=>exportAudio(files[0],'-audio'));
};

/* --- Re-encode video realtime: canvas + MediaRecorder --- */
async function reencodeVideo(file,{maxW,videoBps,audioBps,onProgress}){
  if(!window.MediaRecorder)throw new Error('Browser ini tidak mendukung MediaRecorder.');
  const meta=await videoMeta(file),v=meta.video;
  const scale=maxW&&meta.w>maxW?maxW/meta.w:1;
  const w=Math.max(2,Math.round(meta.w*scale/2)*2);
  const h=Math.max(2,Math.round(meta.h*scale/2)*2);
  const cv=document.createElement('canvas');cv.width=w;cv.height=h;
  const cx=cv.getContext('2d');
  const stream=cv.captureStream(30);
  let actx=null;
  try{
    const AC=window.AudioContext||window.webkitAudioContext;
    actx=new AC();
    const src=actx.createMediaElementSource(v);
    const dest=actx.createMediaStreamDestination();
    src.connect(dest);
    dest.stream.getAudioTracks().forEach(tr=>stream.addTrack(tr));
  }catch(e){/* tanpa audio pun video tetap jalan */}
  const mimes=['video/webm;codecs=vp9,opus','video/webm;codecs=vp8,opus',
               'video/webm','video/mp4'];
  const mime=mimes.find(m=>MediaRecorder.isTypeSupported(m));
  if(!mime){URL.revokeObjectURL(meta.url);
    throw new Error('Browser ini tidak punya encoder video yang bisa dipakai.');}
  const rec=new MediaRecorder(stream,{mimeType:mime,
    videoBitsPerSecond:videoBps,audioBitsPerSecond:audioBps});
  const chunks=[];
  rec.ondataavailable=e=>{if(e.data.size)chunks.push(e.data);};
  const stopped=new Promise(r=>rec.onstop=r);
  v.muted=false;v.volume=1;
  rec.start(250);
  let raf=0;
  const draw=()=>{
    cx.drawImage(v,0,0,w,h);
    if(onProgress&&isFinite(meta.duration)&&meta.duration>0)
      onProgress(Math.min(1,v.currentTime/meta.duration));
    if(!v.ended)raf=requestAnimationFrame(draw);
  };
  try{
    await v.play();
  }catch(e){
    try{rec.stop();}catch(_){}
    URL.revokeObjectURL(meta.url);
    if(actx)actx.close().catch(()=>{});
    throw new Error('Browser memblokir pemutaran video untuk proses ini — klik tombolnya sekali lagi.');
  }
  draw();
  await new Promise(res=>{
    v.onended=res;
    if(isFinite(meta.duration))
      setTimeout(res,(meta.duration+10)*1000); // jaga-jaga kalau ended tidak terpicu
  });
  cancelAnimationFrame(raf);
  cx.drawImage(v,0,0,w,h);
  if(rec.state!=='inactive')rec.stop();
  await stopped;
  URL.revokeObjectURL(meta.url);
  if(actx)actx.close().catch(()=>{});
  const ext=mime.includes('mp4')?'mp4':'webm';
  return {blob:new Blob(chunks,{type:mime.split(';')[0]}),ext,w,h};
}
function videoTool(t,extra,btn,note){
  const tool=docTool(t,{accept:'video/*,.mp4,.webm,.mov,.m4v',extra,btn,note});
  $('file').addEventListener('change',e=>{
    if(e.target.files[0])showVideoMeta(e.target.files[0]);});
  return tool;
}
const realtimeNote='Prosesnya realtime (durasi video = lama proses) dan jalan lokal — '+
  'tab ini jangan ditutup selama proses. Output WebM (MP4 di Safari).';

LIVE['video-converter']=t=>{
  const tool=videoTool(t,`
    <div class="row2">
      <div><label>Resolusi maks.</label><select id="vmax">
        <option value="0">Aslinya</option>
        <option value="1920">1080p (lebar 1920)</option>
        <option value="1280">720p (lebar 1280)</option>
        <option value="854">480p (lebar 854)</option></select></div>
      <div><label>Kualitas (bitrate video)</label><select id="vbps">
        <option value="8000000">Tinggi · 8 Mbps</option>
        <option value="4000000" selected>Standar · 4 Mbps</option>
        <option value="1500000">Ringan · 1,5 Mbps</option></select></div>
    </div>`,'Konversi & Download',realtimeNote);
  tool.onGo(async files=>{
    const f=files[0];
    setOut('Mengonversi… 0%');
    const {blob,ext,w,h}=await reencodeVideo(f,{
      maxW:+$('vmax').value,videoBps:+$('vbps').value,audioBps:128000,
      onProgress:p=>setOut('Mengonversi… '+Math.round(p*100)+'%')});
    downloadBlob(blob,baseName(f)+'.'+ext);
    setOut(`Selesai — ${ext.toUpperCase()} ${w}×${h} px, ${fmtBytes(blob.size)} `+
      `(asli ${fmtBytes(f.size)}) sudah di-download.`);
  });
};

LIVE['video-compressor']=t=>{
  const tool=videoTool(t,`
    <label>Preset kompres</label><select id="preset">
      <option value="854,800000,64000">Ringan — 480p · ±0,9 Mbps (buat kirim chat)</option>
      <option value="1280,1500000,96000" selected>Seimbang — 720p · ±1,6 Mbps</option>
      <option value="1920,3000000,128000">Kualitas — 1080p · ±3,1 Mbps</option>
    </select>`,'Kompres & Download',realtimeNote);
  tool.onGo(async files=>{
    const f=files[0];
    const [maxW,vbps,abps]=$('preset').value.split(',').map(Number);
    setOut('Mengompres… 0%');
    const {blob,ext,w,h}=await reencodeVideo(f,{
      maxW,videoBps:vbps,audioBps:abps,
      onProgress:p=>setOut('Mengompres… '+Math.round(p*100)+'%')});
    downloadBlob(blob,baseName(f)+'-compressed.'+ext);
    const pct=f.size?Math.round(blob.size/f.size*100):0;
    setOut(`Selesai — ${ext.toUpperCase()} ${w}×${h} px, ${fmtBytes(blob.size)} `+
      `dari asli ${fmtBytes(f.size)} (${pct}%).`+
      (blob.size>=f.size?' Hasilnya tidak lebih kecil — video aslinya sudah efisien, coba preset lebih ringan.':''));
  });
};

/* --- Video to GIF: seek per frame + encoder GIF89a (palet 3-3-2 + LZW) --- */
function gifEncode(frames,w,h,delayCs){
  const out=[];
  const pushStr=s=>{for(let i=0;i<s.length;i++)out.push(s.charCodeAt(i));};
  const push16=n=>{out.push(n&255,(n>>8)&255);};
  pushStr('GIF89a');push16(w);push16(h);out.push(0xF7,0,0);
  for(let i=0;i<256;i++){
    const r=(i>>5)&7,g=(i>>2)&7,b=i&3;
    out.push(Math.round(r*255/7),Math.round(g*255/7),Math.round(b*255/3));
  }
  out.push(0x21,0xFF,11);pushStr('NETSCAPE2.0');out.push(3,1,0,0,0);
  for(const px of frames){
    out.push(0x21,0xF9,4,0,delayCs&255,(delayCs>>8)&255,0,0);
    out.push(0x2C);push16(0);push16(0);push16(w);push16(h);out.push(0);
    out.push(8);
    const bytes=[];let bitBuf=0,bitCnt=0;
    const emit=(code,size)=>{bitBuf|=code<<bitCnt;bitCnt+=size;
      while(bitCnt>=8){bytes.push(bitBuf&255);bitBuf>>=8;bitCnt-=8;}};
    let dict=new Map(),nextCode=258,codeSize=9;
    emit(256,codeSize);
    let prefix=px[0];
    for(let i=1;i<px.length;i++){
      const k=px[i],key=(prefix<<8)|k;
      const found=dict.get(key);
      if(found!==undefined){prefix=found;continue;}
      emit(prefix,codeSize);
      if(nextCode<4096){
        dict.set(key,nextCode++);
        if(nextCode-1>=(1<<codeSize)&&codeSize<12)codeSize++;
      }else{
        emit(256,codeSize);dict=new Map();nextCode=258;codeSize=9;
      }
      prefix=k;
    }
    emit(prefix,codeSize);emit(257,codeSize);
    if(bitCnt>0)bytes.push(bitBuf&255);
    for(let i=0;i<bytes.length;i+=255){
      const chunk=bytes.slice(i,i+255);out.push(chunk.length,...chunk);
    }
    out.push(0);
  }
  out.push(0x3B);
  return new Blob([new Uint8Array(out)],{type:'image/gif'});
}
LIVE['video-to-gif']=t=>{
  const tool=videoTool(t,`
    <div class="row2">
      <div><label>Mulai di detik</label><input type="number" id="gstart" value="0" min="0" step="0.5"></div>
      <div><label>Durasi GIF (detik, maks 10)</label><input type="number" id="gdur" value="3" min="0.5" max="10" step="0.5"></div>
    </div>
    <div class="row2">
      <div><label>FPS</label><select id="gfps">
        <option value="5">5 fps (kecil)</option>
        <option value="10" selected>10 fps</option>
        <option value="12">12 fps (halus)</option></select></div>
      <div><label>Lebar GIF</label><select id="gwidth">
        <option value="320">320 px</option>
        <option value="480" selected>480 px</option>
        <option value="640">640 px</option></select></div>
    </div>`,'Buat GIF & Download',
    'GIF dibuat lokal dari potongan video. Makin panjang/lebar, makin besar file-nya.');
  tool.onGo(async files=>{
    const f=files[0];
    const meta=await videoMeta(f),v=meta.video;
    if(!isFinite(meta.duration)){
      URL.revokeObjectURL(meta.url);
      throw new Error('Durasi video ini tidak terbaca browser, jadi tidak bisa dipotong jadi GIF.');}
    const start=Math.max(0,+$('gstart').value||0);
    if(start>=meta.duration){URL.revokeObjectURL(meta.url);
      throw new Error('Detik mulai melebihi durasi video ('+fmtDur(meta.duration)+').');}
    const dur=Math.min(10,Math.max(0.5,+$('gdur').value||3),meta.duration-start);
    const fps=+$('gfps').value;
    const total=Math.max(1,Math.min(120,Math.round(dur*fps)));
    const w=Math.min(+$('gwidth').value,meta.w);
    const h=Math.max(2,Math.round(meta.h*w/meta.w));
    const cv=document.createElement('canvas');cv.width=w;cv.height=h;
    const cx=cv.getContext('2d',{willReadFrequently:true});
    const frames=[];
    const seekTo=time=>new Promise((res,rej)=>{
      const to=setTimeout(()=>rej(new Error('Seek video timeout — coba potongan lain.')),10000);
      v.onseeked=()=>{clearTimeout(to);res();};
      v.currentTime=time;
    });
    try{
      for(let i=0;i<total;i++){
        await seekTo(Math.min(meta.duration-0.01,start+i/fps));
        cx.drawImage(v,0,0,w,h);
        const data=cx.getImageData(0,0,w,h).data;
        const px=new Uint8Array(w*h);
        for(let p=0,j=0;p<px.length;p++,j+=4)
          px[p]=((data[j]>>5)<<5)|((data[j+1]>>5)<<2)|(data[j+2]>>6);
        frames.push(px);
        setOut('Mengambil frame '+(i+1)+' dari '+total+'…');
      }
    }finally{URL.revokeObjectURL(meta.url);}
    setOut('Meng-encode GIF…');
    await new Promise(r=>setTimeout(r,30)); // beri kesempatan status tampil
    const blob=gifEncode(frames,w,h,Math.round(100/fps));
    downloadBlob(blob,baseName(f)+'.gif');
    setOut(`Selesai — GIF ${w}×${h} px, ${total} frame @ ${fps} fps, `+
      `${fmtBytes(blob.size)} sudah di-download.`);
  });
};


/* ============ BATCH 6: TOOL SERVER VIA /api/* + BYOK ============ */
async function apiJson(path,opts){
  const {status,data}=await fetchJson(path,opts);
  if(status===429)throw new Error('Terlalu banyak permintaan dari alamatmu, tunggu sebentar lalu coba lagi.');
  if(status<200||status>=300||!data||data.error)
    throw new Error((data&&data.error)||'Server JakowiTools menjawab status '+status+'.');
  return data;
}
LIVE['http-headers']=t=>{
  const tool=netTool(t,{label:'Alamat website',placeholder:'Contoh: example.com',btn:'Lihat header',
    note:'Header diambil dari server JakowiTools (browser tidak bisa membaca header situs lain karena CORS). Hanya alamat publik yang boleh dicek.'});
  tool.onGo(async()=>{
    setOut('Mengambil header…');
    const d=await apiJson('/api/headers?url='+encodeURIComponent(tool.q()));
    $('out').innerHTML=kvRows([['URL final',d.url],['Status',d.status+' '+(d.statusText||'')]])
      +'<pre style="white-space:pre-wrap;font-size:12px">'+netEsc(
        Object.entries(d.headers||{}).map(([k,v])=>k+': '+v).join('\n'))+'</pre>';
  });
};
LIVE['redirect-checker']=t=>{
  const tool=netTool(t,{label:'Alamat website',placeholder:'Contoh: http://example.com',btn:'Lacak redirect',
    note:'Rantai redirect diikuti dari server JakowiTools, maksimal 10 lompatan. Hanya alamat publik.'});
  tool.onGo(async()=>{
    setOut('Melacak redirect…');
    const d=await apiJson('/api/redirect?url='+encodeURIComponent(tool.q()));
    $('out').innerHTML=(d.chain||[]).map((h,i)=>
      `<div class="kv"><span>${i+1}. ${netEsc(h.url)}</span><b>${h.status}${h.location?' → '+netEsc(h.location):''}</b></div>`).join('')
      +`<p class="muted">${d.chain&&d.chain.length>1?(d.chain.length-1)+' kali redirect, berakhir di status '+d.chain[d.chain.length-1].status+'.':'Tidak ada redirect.'}</p>`;
  });
};
LIVE['ssl-checker']=t=>{
  const tool=netTool(t,{label:'Domain',placeholder:'Contoh: example.com',btn:'Cek SSL',
    note:'Data sertifikat dari log Certificate Transparency (crt.sh) + cek HTTPS langsung. Ini bukan pemindaian TLS penuh seperti SSL Labs.'});
  tool.onGo(async()=>{
    const domain=assertDomain(cleanDomain(tool.q()));
    setOut('Mengecek sertifikat '+domain+'…');
    const d=await apiJson('/api/ssl?domain='+encodeURIComponent(domain));
    $('out').innerHTML=kvRows([
      ['Domain',d.domain],['HTTPS menjawab',d.httpsOk?'Ya (status '+d.httpsStatus+')':'Tidak terjangkau saat dicek'],
      ['Penerbit (issuer)',d.issuer],['Berlaku mulai',d.notBefore],['Kedaluwarsa',d.notAfter],
      ['Sisa masa berlaku',d.daysLeft!=null?d.daysLeft+' hari':null],
      ['Nama di sertifikat',(d.names||[]).join(', ')||null],
      ['Sumber data',d.source]]);
  });
};
LIVE['port-checker']=t=>{
  const tool=netTool(t,{label:'Host / domain',placeholder:'Contoh: example.com',btn:'Cek port',
    extra:`<label>Port (pisahkan koma, maks 8, hanya port umum)</label>
      <input type="text" id="ports" value="80,443" autocomplete="off">`,
    note:'Dicek dari server JakowiTools (TCP saja; UDP tidak bisa). Port yang diizinkan: 21, 22, 25 tidak bisa, 53, 80, 110, 143, 443, 465, 587, 993, 995, 3306, 3389, 5432, 8080, 8443. Alamat privat/localhost ditolak.'});
  tool.onGo(async()=>{
    setOut('Mengecek port…');
    const d=await apiJson('/api/port?host='+encodeURIComponent(tool.q())
      +'&ports='+encodeURIComponent($('ports').value));
    $('out').innerHTML=(d.results||[]).map(r=>
      `<div class="kv"><span>Port ${r.port}</span><b>${r.open?'Terbuka ✓':'Tertutup / tidak menjawab'}${r.ms!=null?' · '+r.ms+' ms':''}</b></div>`).join('')
      +'<p class="muted">Hasil dari sudut pandang server JakowiTools, bukan dari jaringanmu. Port 25 diblokir platform, jadi tidak ditawarkan.</p>';
  });
};
LIVE['webhook-catcher']=t=>{
  panel(t,`
  <p class="muted">Buat URL penangkap unik, arahkan webhook layananmu ke sana, lalu lihat request yang masuk di sini.
  Request disimpan maksimal 24 jam (50 terakhir). Jangan kirim data rahasia sungguhan — siapa pun yang tahu URL-nya bisa melihat isinya.</p>
  <div class="btns"><button class="btn primary" id="create" type="button">Buat URL penangkap</button>
  <button class="btn" id="refresh" type="button" disabled>Muat ulang request masuk</button></div>
  <label>URL penangkap kamu</label><input type="text" id="hookUrl" readonly placeholder="Belum dibuat">
  <div class="out" id="out">Belum ada URL. Klik "Buat URL penangkap" dulu.</div>`);
  let id=localStorage.getItem('jakowi-webhook-id')||'';
  const show=async()=>{
    if(!id)return;
    $('hookUrl').value=location.origin+'/api/webhook/'+id;
    $('refresh').disabled=false;
    const d=await apiJson('/api/webhook/'+id+'/requests');
    const reqs=d.requests||[];
    $('out').innerHTML=reqs.length?reqs.map(r=>
      `<details style="margin:8px 0"><summary>${netEsc(r.method)} · ${netEsc(r.at)} · ${netEsc(r.path||'')}</summary>
       <pre style="white-space:pre-wrap;font-size:12px">${netEsc(
         Object.entries(r.headers||{}).map(([k,v])=>k+': '+v).join('\n')
         +'\n\n'+(r.body||'(tanpa body)'))}</pre></details>`).join('')
      :'Belum ada request masuk. Kirim webhook ke URL di atas, lalu muat ulang.';
  };
  $('create').onclick=async()=>{
    try{
      setOut('Membuat URL…');
      const d=await apiJson('/api/webhook/create',{method:'POST'});
      id=d.id;localStorage.setItem('jakowi-webhook-id',id);
      await show();
    }catch(e){setOut('Error: '+e.message);}
  };
  $('refresh').onclick=()=>show().catch(e=>setOut('Error: '+e.message));
  if(id)show().catch(()=>{});
};
LIVE['screenshot-to-code']=t=>{
  panel(t,`
  <p class="muted">Mode <b>API key sendiri (BYOK)</b>: gambar dikirim langsung dari browsermu ke Google Gemini
  memakai API key milikmu. Key hanya tersimpan di browser ini (localStorage), tidak pernah dikirim ke server JakowiTools.
  Buat key gratis di Google AI Studio, dan batasi key itu hanya untuk Gemini API.</p>
  <label>API key Gemini kamu</label><input type="password" id="apiKey" autocomplete="off" placeholder="Tempel API key di sini">
  <label>Model</label><select id="model">
    <option value="gemini-2.5-flash" selected>gemini-2.5-flash (cepat, ada kuota gratis)</option>
    <option value="gemini-2.5-pro">gemini-2.5-pro (lebih teliti, kuota lebih kecil)</option>
  </select>
  <label>Instruksi tambahan (opsional)</label>
  <input type="text" id="extra" placeholder="Contoh: pakai Tailwind, bahasa Indonesia">
  <label>Gambar screenshot (PNG/JPG/WebP, maks 4 MB)</label>
  <input type="file" id="file" accept="image/png,image/jpeg,image/webp">
  <div class="btns"><button class="btn primary" id="go" type="button">Buat kode</button>
  <button class="btn" id="cp" type="button">Salin kode</button>
  <button class="btn" id="forget" type="button">Lupakan API key</button></div>
  <div class="out" id="out">Pilih gambar dan isi API key dulu. Hasil AI adalah titik awal, bukan kode final — periksa lagi sebelum dipakai.</div>`);
  $('apiKey').value=localStorage.getItem('jakowi-gemini-key')||'';
  $('forget').onclick=()=>{localStorage.removeItem('jakowi-gemini-key');$('apiKey').value='';
    setOut('API key dihapus dari browser ini.');};
  $('cp').onclick=e=>copyText($('out').textContent,e.target);
  $('go').onclick=async()=>{
    const key=$('apiKey').value.trim(),f=$('file').files[0];
    if(!key){setOut('Isi API key Gemini kamu dulu.');return;}
    if(!f){setOut('Pilih gambar screenshot dulu.');return;}
    if(f.size>4*1024*1024){setOut('Gambar terlalu besar (maks 4 MB). Perkecil dulu ya.');return;}
    localStorage.setItem('jakowi-gemini-key',key);
    $('go').disabled=true;setOut('Mengirim gambar ke Gemini…');
    try{
      const b64=await new Promise((res,rej)=>{const r=new FileReader();
        r.onload=()=>res(String(r.result).split(',')[1]);r.onerror=rej;r.readAsDataURL(f);});
      const prompt='Ubah screenshot UI ini menjadi satu file HTML lengkap dengan CSS di dalam <style> '
        +'yang meniru tampilan, teks, warna, dan tata letaknya sedekat mungkin. '
        +'Jawab hanya dengan kode HTML, tanpa penjelasan. '+$('extra').value.trim();
      const resp=await fetch('https://generativelanguage.googleapis.com/v1beta/models/'
        +encodeURIComponent($('model').value)+':generateContent',{
        method:'POST',
        headers:{'Content-Type':'application/json','x-goog-api-key':key},
        body:JSON.stringify({contents:[{parts:[{text:prompt},
          {inlineData:{mimeType:f.type,data:b64}}]}]})});
      const data=await resp.json().catch(()=>null);
      if(!resp.ok)throw new Error((data&&data.error&&data.error.message)
        ||('Gemini menjawab status '+resp.status+'. Periksa API key dan kuotamu.'));
      const text=(((data.candidates||[])[0]||{}).content||{}).parts
        ?.map(p=>p.text||'').join('').trim();
      if(!text)throw new Error('Gemini tidak mengembalikan kode. Coba gambar lain.');
      $('out').textContent=text.replace(/^```(?:html)?\n?/,'').replace(/\n?```$/,'');
    }catch(e){setOut('Error: '+e.message);}
    $('go').disabled=false;
  };
};


/* ============ ROUTER ============ */
function setMeta(name,content){
  const el=document.querySelector('meta[name="'+name+'"],meta[property="'+name+'"]');
  if(el)el.setAttribute('content',content);
}
function currentSlug(){
  const fromBody=document.body&&document.body.dataset?document.body.dataset.tool:'';
  if(fromBody)return fromBody;
  const seg=location.pathname.split('/').filter(Boolean).pop()||'';
  return TOOLS.some(t=>t.slug===seg)?seg:'';
}
function route(){
  const slug=currentSlug();
  document.querySelectorAll('#nav a').forEach(a=>a.classList.toggle('active',a.dataset.slug===slug));
  $('sidebar').classList.remove('open');
  if(!slug){home($('search')?$('search').value:'');document.title='JakowiTools — Tools Online Gratis dalam Satu Web';
    setMeta('description','Kumpulan tools online gratis: PayPal converter, JSON formatter, password generator, word counter, dan banyak lagi. Semua jalan di browser.');
    setMeta('og:title',document.title);return;}
  const t=TOOLS.find(x=>x.slug===slug);
  if(!t){home();return;}
  if(LIVE[slug])LIVE[slug](t);else soon(t);
}
$('search').addEventListener('input',e=>{renderNav(e.target.value);if(!currentSlug())home(e.target.value);});
$('menuBtn').addEventListener('click',()=>$('sidebar').classList.toggle('open'));
// Rute hash lama (#/slug) dialihkan ke URL bersih /slug/ supaya link lama tidak putus.
function redirectHashRoute(){
  if(!location.hash.startsWith('#/'))return false;
  const old=location.hash.slice(2).split('?')[0];
  location.replace(old&&TOOLS.some(t=>t.slug===old)?'/'+old+'/':'/');
  return true;
}
window.addEventListener('hashchange',redirectHashRoute);
if(!redirectHashRoute()){
  $('tagline').textContent=TOOLS.length+' tools gratis dalam satu web';
  renderNav();route();
}
