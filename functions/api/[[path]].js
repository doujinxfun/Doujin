// Catch-all /api/* — semua logika ada di functions/_lib/core.js supaya
// bisa diuji di Node tanpa runtime Cloudflare.
import { handleApi } from '../_lib/core.js';

export const onRequest = ({ request, env }) => handleApi(request, env);
