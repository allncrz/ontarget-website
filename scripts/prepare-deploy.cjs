const fs = require('node:fs');
const path = require('node:path');

const root = path.resolve(__dirname, '..');
const output = path.join(root, '.cloudflare-assets');
// Publish only the site's known public files, never the repository or tooling.
const publicEntries = [
  'index.html', 'assets', 'css', 'js', 'contact', 'products',
  'projects', 'request-quote', 'services', 'styles.css', 'script.js'
];
for (const entry of publicEntries) {
  if (!fs.existsSync(path.join(root, entry))) throw new Error(`Missing site entry: ${entry}`);
}
fs.rmSync(output, { recursive: true, force: true });
fs.mkdirSync(output, { recursive: true });
for (const entry of publicEntries) {
  fs.cpSync(path.join(root, entry), path.join(output, entry), { recursive: true });
}
console.log('Prepared public website files in .cloudflare-assets');
