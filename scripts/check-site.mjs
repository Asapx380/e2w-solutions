import assert from 'node:assert/strict';
import { readFile, access } from 'node:fs/promises';
import { resolve, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

// Run from any directory; resolve references relative to the project root.
const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const html = await readFile(resolve(root, 'index.html'), 'utf8');
const ids = [...html.matchAll(/\bid="([^"]+)"/g)].map((match) => match[1]);
assert.equal(new Set(ids).size, ids.length, 'A página contém IDs duplicados.');
assert.equal((html.match(/<h1\b/g) ?? []).length, 1, 'Use um título h1 na página.');

for (const [, href] of html.matchAll(/\bhref="#([^"]+)"/g)) {
  assert(ids.includes(href), `Âncora sem destino: #${href}`);
}

const resources = [...html.matchAll(/<(?:img|script|link)\b[^>]*?\b(?:src|href)="([^"]+)"/g)];
for (const [, resource] of resources) {
  if (/^(?:https?:|data:|#)/i.test(resource)) continue;
  await access(resolve(root, resource.split(/[?#]/)[0]));
}

const options = [...html.matchAll(/<option(?:\s[^>]*)?>([^<]+)<\/option>/g)].map(
  (match) => match[1],
);
for (const [, service] of html.matchAll(/\bdata-service="([^"]+)"/g)) {
  assert(options.includes(service), `Serviço sem opção correspondente: ${service}`);
}
console.log('Verificação concluída: recursos, títulos, âncoras, IDs e serviços consistentes.');
