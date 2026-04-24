#!/bin/sh
set -e

echo "[entrypoint] Waiting for MongoDB at ${DATABASE_URL}..."
# Simple TCP wait — Node is already available in this image.
node -e "
const url = new URL(process.env.DATABASE_URL);
const net = require('net');
const tryConnect = () => new Promise((resolve, reject) => {
  const s = net.createConnection({ host: url.hostname, port: Number(url.port || 27017) });
  s.once('connect', () => { s.end(); resolve(); });
  s.once('error', reject);
});
(async () => {
  for (let i = 0; i < 60; i++) {
    try { await tryConnect(); console.log('[entrypoint] Mongo is up.'); return; }
    catch { await new Promise(r => setTimeout(r, 1000)); }
  }
  console.error('[entrypoint] Timed out waiting for Mongo'); process.exit(1);
})();
"

echo '[entrypoint] Running seed (idempotent)...'
pnpm seed || echo '[entrypoint] Seed failed or already seeded; continuing.'

echo "[entrypoint] Starting app: $*"
exec "$@"
