import assert from 'node:assert/strict';
import { readFile, access, readdir } from 'node:fs/promises';
import { resolve, dirname } from 'node:path';
import { execFileSync } from 'node:child_process';
const root = resolve(import.meta.dirname, '..');
const read = (path) => readFile(resolve(root, path), 'utf8');
// Public source only: private conversation exports and the separate CRM are never scanned or published.
const prohibited = new RegExp(
  [
    [101, 108, 108, 101, 110],
    [119, 101, 115, 108, 101, 121],
  ]
    .map((c) => String.fromCharCode(...c))
    .join('|'),
  'i',
);
async function sources(dir) {
  const result = [];
  for (const entry of await readdir(resolve(root, dir), { withFileTypes: true })) {
    const path = `${dir}/${entry.name}`;
    if (entry.isDirectory()) result.push(...(await sources(path)));
    else if (/\.(?:html|css|js|mjs|md|json|svg|txt)$/.test(path)) result.push(path);
  }
  return result;
}
const files = [
  ...(await readdir(root)).filter((name) => name.endsWith('.html')),
  '.impeccable/design.json',
  ...(await sources('docs')),
  'README.md',
  'PRODUCT.md',
  'DESIGN.md',
  'RELATORIO.md',
  ...(await sources('assets')),
  ...(await sources('scripts')),
];
for (const file of files) {
  const text = await read(file);
  assert(!prohibited.test(text), `Nome pessoal em fonte pública: ${file}`);
  if (/\.(?:js|mjs)$/.test(file)) {
    execFileSync(process.execPath, ['--check', resolve(root, file)], { stdio: 'pipe' });
    for (const [, path] of text.matchAll(/(?:from\s+|import\s*)['"](\.\.?\/[^'"]+)['"]/g))
      await access(resolve(root, dirname(file), path.split('?')[0]));
  }
}
for (const page of (await readdir(root)).filter((name) => name.endsWith('.html'))) {
  const html = await read(page);
  const ids = [...html.matchAll(/\bid="([^"]+)"/g)].map((m) => m[1]);
  assert.equal(new Set(ids).size, ids.length, `IDs duplicados: ${page}`);
  assert.equal((html.match(/<h1\b/g) || []).length, 1, `Use um h1: ${page}`);
  for (const [, href] of html.matchAll(/\bhref="#([^"]+)"/g))
    assert(ids.includes(href), `Âncora sem destino: ${href}`);
  for (const [, path] of html.matchAll(/<(?:img|script|link)\b[^>]*?\b(?:src|href)="([^"]+)"/g)) {
    if (!/^(?:https?:|data:|#)/i.test(path)) await access(resolve(root, path.split(/[?#]/)[0]));
  }
}
const html = await read('index.html');
assert(
  !/<h[1-6]\b[^>]*data-demo-business/.test(html),
  'O nome demonstrativo não é título de seção.',
);
assert(
  html.includes('og:image:alt') && html.includes('twitter:card') && html.includes('og:locale'),
  'Metadados de compartilhamento incompletos.',
);
const options = [...html.matchAll(/<option(?:\s[^>]*)?>([^<]+)<\/option>/g)].map((m) => m[1]);
for (const [, service] of html.matchAll(/\bdata-service="([^"]+)"/g))
  assert(options.includes(service), `Serviço sem opção: ${service}`);
const schema = JSON.parse(
  html.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/)[1],
);
assert(
  schema['@graph'].some((item) => item['@type'] === 'ProfessionalService'),
  'ProfessionalService ausente.',
);
const faq = schema['@graph'].find((item) => item['@type'] === 'FAQPage');
assert.equal(
  faq.mainEntity.length,
  (html.match(/name="common-questions"/g) || []).length,
  'FAQ estruturado divergente.',
);
for (const question of faq.mainEntity)
  assert(question.name && question.acceptedAnswer.text, 'Pergunta estruturada incompleta.');
const image = new URL(html.match(/property="og:image"\s+content="([^"]+)"/)[1]);
const png = await readFile(resolve(root, image.pathname.replace(/^\//, '')));
assert.equal(png.readUInt32BE(16), 1200, 'OG deve ter 1200px.');
assert.equal(png.readUInt32BE(20), 630, 'OG deve ter 630px.');
for (const file of ['sitemap.xml', 'robots.txt', '404.html', 'assets/images/apple-touch-icon.png'])
  await access(resolve(root, file));
console.log(
  'OK: sintaxe, nomes institucionais, recursos, âncoras, IDs, serviços, JSON-LD, FAQ e OG 1200×630.',
);
