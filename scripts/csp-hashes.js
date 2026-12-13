// Runs after `next build`: adds a per-page CSP <meta> that only allows the
// inline scripts that were really built. It combines with the header in
// firebase.json, and the browser enforces both.
const fs = require('fs');
const path = require('path');
const crypto = require('crypto');

function htmlFiles(dir) {
  return fs.readdirSync(dir, { withFileTypes: true }).flatMap((entry) => {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) return htmlFiles(full);
    return entry.name.endsWith('.html') ? [full] : [];
  });
}

for (const file of htmlFiles(path.join(__dirname, '..', 'out'))) {
  const html = fs.readFileSync(file, 'utf8');
  const hashes = new Set();
  for (const [, attrs, body] of html.matchAll(/<script\b([^>]*)>([\s\S]*?)<\/script>/g)) {
    if (/\ssrc=/.test(attrs) || !body) continue;
    hashes.add(`'sha256-${crypto.createHash('sha256').update(body, 'utf8').digest('base64')}'`);
  }
  const meta = `<meta http-equiv="Content-Security-Policy" content="script-src 'self' ${[...hashes].join(' ')}"/>`;
  if (!html.includes('<meta charSet="utf-8"/>')) throw new Error(`No charset tag in ${file}`);
  fs.writeFileSync(file, html.replace('<meta charSet="utf-8"/>', (tag) => tag + meta));
}
