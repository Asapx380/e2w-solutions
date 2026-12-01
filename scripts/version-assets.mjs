import { createHash } from 'node:crypto';
import { readFile, writeFile } from 'node:fs/promises';
import { resolve, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

// Derive cache versions from file contents; no timestamp or build dependency needed.
const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const htmlPath = resolve(root, 'index.html');
let html = await readFile(htmlPath, 'utf8');
const resources = ['assets/css/styles.css', 'assets/js/main.js', 'assets/js/interactions.js'];
for (const resource of resources) {
  const content = await readFile(resolve(root, resource));
  const version = createHash('sha256').update(content).digest('hex').slice(0, 12);
  const escapedPath = resource.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  html = html.replace(
    new RegExp(`(["'])${escapedPath}(?:\\?v=[a-f0-9]+)?\\1`, 'g'),
    `"${resource}?v=${version}"`,
  );
}
await writeFile(htmlPath, html, 'utf8');
console.log('Versões de CSS e JavaScript atualizadas no HTML.');
