// Peluncur Chromium untuk E2E: memakai Chrome sistem (CHROME_PATH) dan,
// bila lingkungan memakai proxy egress ber-token, relay lokal supaya token
// tidak masuk ke Chromium. Di mesin biasa tanpa proxy, relay dilewati.
import { chromium } from 'playwright-core';
import { createServer, request as httpRequest } from 'node:http';
import { request as httpsRequest } from 'node:https';
import { connect as netConnect, isIP } from 'node:net';
import { connect as tlsConnect } from 'node:tls';
import { readFileSync, existsSync } from 'node:fs';
import { createHash } from 'node:crypto';

export function parseProxyConfig() {
  const raw = (process.env.HTTPS_PROXY || process.env.https_proxy || '').trim();
  if (!raw) return null;
  let username, token;
  const m = raw.match(/^https?:\/\/([^@/]+)@/);
  if (m) {
    const [u, ...rest] = m[1].split(':');
    username = decodeURIComponent(u);
    token = decodeURIComponent(rest.join(':'));
  }
  return { server: raw.replace(/^(https?:\/\/)[^@]*@/, '$1'), username, token };
}

export function startProxyAuthRelay(upstreamProxyUrl, username, token) {
  const upstream = new URL(upstreamProxyUrl);
  const upstreamIsHttps = upstream.protocol === 'https:';
  const upstreamHost = upstream.hostname.replace(/^\[/, '').replace(/\]$/, '');
  const upstreamPort = upstream.port ? Number(upstream.port) : upstreamIsHttps ? 443 : 80;
  const upstreamRequest = upstreamIsHttps ? httpsRequest : httpRequest;
  const credential = username !== undefined && token !== undefined
    ? 'Basic ' + Buffer.from(`${username}:${token}`).toString('base64') : null;
  const server = createServer((clientReq, clientRes) => {
    let upstreamReq;
    try {
      upstreamReq = upstreamRequest({
        host: upstreamHost, port: upstreamPort, method: clientReq.method,
        path: clientReq.url, setHost: false,
        headers: credential === null ? clientReq.headers
          : { ...clientReq.headers, 'proxy-authorization': credential },
      }, (upstreamRes) => {
        clientRes.writeHead(upstreamRes.statusCode ?? 502, upstreamRes.headers);
        upstreamRes.pipe(clientRes);
      });
    } catch {
      try { clientRes.writeHead(502); clientRes.end(); } catch {}
      return;
    }
    upstreamReq.on('error', () => {
      try { clientRes.writeHead(502); clientRes.end(); } catch {}
    });
    clientReq.pipe(upstreamReq);
  });
  const sockets = new Set();
  server.on('connect', (req, clientSocket, head) => {
    const target = req.url ?? '';
    const connectRequest = `CONNECT ${target} HTTP/1.1\r\nHost: ${target}\r\n` +
      (credential === null ? '' : `Proxy-Authorization: ${credential}\r\n`) + '\r\n';
    const upstreamSocket = upstreamIsHttps
      ? tlsConnect({ host: upstreamHost, port: upstreamPort,
          servername: isIP(upstreamHost) ? undefined : upstreamHost })
      : netConnect(upstreamPort, upstreamHost);
    upstreamSocket.once(upstreamIsHttps ? 'secureConnect' : 'connect',
      () => upstreamSocket.write(connectRequest));
    sockets.add(clientSocket); sockets.add(upstreamSocket);
    const teardown = () => { sockets.delete(clientSocket); sockets.delete(upstreamSocket);
      clientSocket.destroy(); upstreamSocket.destroy(); };
    clientSocket.on('error', teardown); clientSocket.on('close', teardown);
    upstreamSocket.on('close', teardown);
    clientSocket.pause();
    let established = false; let buffer = Buffer.alloc(0);
    const onData = (chunk) => {
      if (established) return;
      buffer = Buffer.concat([buffer, chunk]);
      if (buffer.indexOf('\r\n\r\n') === -1) return;
      established = true;
      upstreamSocket.removeListener('data', onData);
      const statusLine = buffer.subarray(0, buffer.indexOf('\r\n')).toString('latin1');
      clientSocket.write(buffer);
      if (statusLine.split(/\s+/)[1] === '200') {
        if (head.length > 0) upstreamSocket.write(head);
        clientSocket.pipe(upstreamSocket); upstreamSocket.pipe(clientSocket);
      } else { clientSocket.end(); upstreamSocket.end(); }
    };
    upstreamSocket.on('data', onData);
    upstreamSocket.on('error', () => {
      if (!established) { try { clientSocket.end('HTTP/1.1 502 Bad Gateway\r\n\r\n'); } catch {} }
      teardown();
    });
  });
  return new Promise((resolve, reject) => {
    server.once('error', reject);
    server.listen(0, '127.0.0.1', () => {
      resolve({ server: `http://127.0.0.1:${server.address().port}`,
        close: () => new Promise(res => {
          for (const s of [...sockets]) s.destroy();
          server.close(() => res());
        }) });
    });
  });
}

export async function launchBrowser() {
  const args = ['--no-sandbox', '--disable-dev-shm-usage',
    ...(process.env.CHROME_EXTRA_ARGS || '').split(' ').filter(Boolean)];
  const policyPath = '/var/lib/hatch-browser/rootfs-base/usr/share/hatch/chromium/webgl-allowed-domains.txt';
  if (existsSync(policyPath)) {
    const policy = readFileSync(policyPath);
    args.push(`--hatch-webgl-allowed-domains-file=${policyPath}`,
      `--hatch-webgl-allowed-domains-sha256=${createHash('sha256').update(policy).digest('hex')}`);
  }
  const proxyCfg = parseProxyConfig();
  let relay = null;
  const launchOpts = { executablePath: process.env.CHROME_PATH || ['/opt/meta-chromium/chrome','/usr/bin/google-chrome','/usr/bin/chromium','/usr/bin/chromium-browser'].find(p=>existsSync(p)),
    headless: true, args,
    env: { ...process.env, HOME: process.env.BROWSER_HOME || process.env.HOME } };
  if (proxyCfg) {
    relay = await startProxyAuthRelay(proxyCfg.server, proxyCfg.username, proxyCfg.token);
    launchOpts.proxy = { server: relay.server,
      bypass: '127.0.0.1,localhost,accounts.google.com,www.google.com,' +
        'clients2.google.com,android.clients.google.com,*.gvt1.com,' +
        'optimizationguide-pa.googleapis.com,update.googleapis.com,' +
        'content-autofill.googleapis.com' };
  }
  const browser = await chromium.launch(launchOpts);
  return { browser, relay, proxied: !!proxyCfg };
}
