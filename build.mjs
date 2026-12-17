// Entry build untuk Cloudflare Pages: `npm run build`
// SITE_URL diisi dari environment variable di dashboard Cloudflare Pages
// (mis. https://jakowitools.pages.dev) supaya canonical + sitemap benar.
import { buildSite } from './generate-seo.mjs';

buildSite({ siteUrl: process.env.SITE_URL || '' });
