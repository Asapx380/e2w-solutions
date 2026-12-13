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
import { createHash } from 'node:crypto';
const digest = (text) => createHash('sha256').update(text).digest('hex').slice(0, 12);
for (const file of [
  'index.html',
  'privacidade.html',
  '404.html',
  ...(await readdir(resolve(root, 'assets/js/modules')))
    .filter((n) => n.endsWith('.js'))
    .map((n) => 'assets/js/modules/' + n),
  'assets/js/main.js',
]) {
  const text = await read(file);
  for (const [, path, version] of text.matchAll(/['"]([^'"\s]+)\?v=([a-f0-9]{12})['"]/g)) {
    const local = path.startsWith('.') ? resolve(root, dirname(file), path) : resolve(root, path);
    assert.equal(digest(await readFile(local)), version, `Cache desatualizado em ${file}: ${path}`);
  }
  for (const [, set] of text.matchAll(/srcset="([^"]+)"/g))
    for (const item of set.split(',')) await access(resolve(root, item.trim().split(/\s+/)[0]));
}
const normalize = (text) =>
  text
    .replace(/<[^>]*>/g, ' ')
    .replace(/&amp;/g, '&')
    .replace(/\s+/g, ' ')
    .trim();
const questions = [...html.matchAll(/<details name="common-questions">([\s\S]*?)<\/details>/g)];
for (const [i, question] of questions.entries()) {
  const summary = question[1]
    .match(/<summary>([\s\S]*?)<\/summary>/)[1]
    .replace(/<span[\s\S]*?<\/span>/g, '');
  assert.equal(
    normalize(summary),
    normalize(faq.mainEntity[i].name),
    'FAQ: título diferente do JSON-LD',
  );
  const answer = question[1].match(/<p>([\s\S]*?)<\/p>/)[1];
  assert.equal(
    normalize(answer),
    normalize(faq.mainEntity[i].acceptedAnswer.text),
    'FAQ: resposta diferente do JSON-LD',
  );
}
for (const file of ['assets/css/styles.css', 'assets/css/enhancements.css'])
  for (const [, path] of (await read(file)).matchAll(/url\(['"]?([^'"\)]+)['"]?\)/g))
    await access(resolve(root, dirname(file), path));
assert(
  !(await read('package.json')).includes('"dependencies"'),
  'Mantenha o site sem dependências de produção.',
);
console.log('OK: hashes de cache, srcset, fontes CSS e conteúdo real do FAQ.');
const product = await read('PRODUCT.md');
assert(
  product.includes('<!-- impeccable:product-schema 1 -->'),
  'Contexto do produto sem schema atual.',
);
assert(/## Platform\s+web\b/.test(product), 'Plataforma do site deve ser web.');
const design = await read('DESIGN.md');
if (design.includes('<!-- impeccable:design-map -->')) {
  const full = await read('.impeccable/design-full.md');
  assert.equal(
    design.split('---')[1],
    full.split('---')[1],
    'Tokens divergentes entre mapa e registro completo.',
  );
  const sidecar = JSON.parse(await read('.impeccable/design.json'));
  assert.equal(sidecar.schemaVersion, 2, 'Catálogo visual em schema antigo.');
  assert(Number.isFinite(Date.parse(sidecar.generatedAt)), 'Data de geração inválida.');
  for (const sentence of [
    sidecar.narrative.overview,
    ...sidecar.narrative.keyCharacteristics,
    ...sidecar.narrative.dos,
    ...sidecar.narrative.donts,
  ])
    assert(full.includes(sentence), 'Narrativa visual diferente do registro completo.');
  assert(!prohibited.test(full), 'Nome pessoal no registro completo de design.');
}
console.log('OK: contexto do produto, mapa de design e catálogo visual consistentes.');
