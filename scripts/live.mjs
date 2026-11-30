import os from 'node:os';
import { spawn } from 'node:child_process';
import { build, preview } from 'vite';
import { bin as cloudflaredBin } from 'cloudflared';
import localtunnel from 'localtunnel';

function getLanUrls(port) {
  const urls = [];
  const interfaces = os.networkInterfaces();
  for (const entries of Object.values(interfaces)) {
    if (!entries) continue;
    for (const info of entries) {
      if (info.family === 'IPv4' && !info.internal) {
        urls.push(`http://${info.address}:${port}`);
      }
    }
  }
  return urls;
}

function startCloudflareTunnel(port) {
  return new Promise((resolve, reject) => {
    const proc = spawn(cloudflaredBin, [
      'tunnel',
      '--url',
      `http://127.0.0.1:${port}`,
      '--no-autoupdate'
    ]);

    let buf = '';
    let settled = false;

    const timer = setTimeout(() => {
      if (!settled) {
        settled = true;
        proc.kill();
        reject(new Error('cloudflared timed out'));
      }
    }, 20000);

    const handleChunk = (chunk) => {
      buf += chunk.toString();
      const match = buf.match(/https:\/\/[a-z0-9-]+\.trycloudflare\.com/i);
      if (match && !settled) {
        settled = true;
        clearTimeout(timer);
        resolve({ url: match[0], process: proc });
      }
    };

    proc.stdout.on('data', handleChunk);
    proc.stderr.on('data', handleChunk);
    proc.on('error', (err) => {
      if (!settled) {
        settled = true;
        clearTimeout(timer);
        reject(err);
      }
    });
    proc.on('exit', (code) => {
      if (!settled) {
        settled = true;
        clearTimeout(timer);
        reject(new Error(`cloudflared exited with code ${code}`));
      }
    });
  });
}

function startLocalhostRun(port) {
  return new Promise((resolve, reject) => {
    const ssh = spawn('ssh', [
      '-o',
      'StrictHostKeyChecking=no',
      '-o',
      'ServerAliveInterval=30',
      '-R',
      `80:localhost:${port}`,
      'nokey@localhost.run'
    ]);

    let buf = '';
    let settled = false;

    const timer = setTimeout(() => {
      if (!settled) {
        settled = true;
        ssh.kill();
        reject(new Error('localhost.run timed out'));
      }
    }, 14000);

    const handleChunk = (chunk) => {
      buf += chunk.toString();
      const match = buf.match(/https:\/\/[a-z0-9.-]+\.lhr\.life/i);
      if (match && !settled) {
        settled = true;
        clearTimeout(timer);
        resolve({ url: match[0], process: ssh });
      }
    };

    ssh.stdout.on('data', handleChunk);
    ssh.stderr.on('data', handleChunk);
    ssh.on('error', (err) => {
      if (!settled) {
        settled = true;
        clearTimeout(timer);
        reject(err);
      }
    });
  });
}

async function main() {
  console.log('Building optimized mobile-first React bundle...');
  await build();

  const server = await preview({
    preview: {
      host: true,
      port: 4173,
      allowedHosts: true
    }
  });

  const address = server.httpServer.address();
  const port = typeof address === 'object' && address ? address.port : 4173;
  const lanUrls = getLanUrls(port);

  console.log('\n==================================================');
  console.log('  Menka & Sandeep Wedding Website (Mobile-First)');
  console.log('==================================================');
  console.log(`  Local PC URL : http://127.0.0.1:${port}`);
  lanUrls.forEach((u) => console.log(`  Same-WiFi URL: ${u}`));

  let tunnelProc = null;
  let ltTunnel = null;

  try {
    const cf = await startCloudflareTunnel(port);
    tunnelProc = cf.process;
    console.log(`  LIVE PHONE URL (Cloudflare): ${cf.url}`);
  } catch (cfErr) {
    console.warn(`Cloudflare tunnel unavailable (${cfErr.message}), trying localhost.run...`);
    try {
      const lhr = await startLocalhostRun(port);
      tunnelProc = lhr.process;
      console.log(`  LIVE PHONE URL (lhr.life): ${lhr.url}`);
    } catch (lhrErr) {
      console.warn(`localhost.run unavailable (${lhrErr.message}), trying localtunnel...`);
      try {
        ltTunnel = await localtunnel({ port });
        console.log(`  LIVE URL     : ${ltTunnel.url}`);
      } catch (ltErr) {
        console.error('Could not open public tunnel:', ltErr.message);
      }
    }
  }

  console.log('==================================================\n');

  const shutdown = () => {
    if (tunnelProc) tunnelProc.kill();
    if (ltTunnel) ltTunnel.close();
    server.httpServer.close(() => process.exit(0));
  };

  process.on('SIGINT', shutdown);
  process.on('SIGTERM', shutdown);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
