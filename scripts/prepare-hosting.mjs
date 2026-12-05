import { cp, mkdir, readFile, writeFile } from 'node:fs/promises';
import { resolve } from 'node:path';
import { existsSync } from 'node:fs';

// Explicit allowlists keep conversation exports, CRM, credentials and Git metadata out.
const root = resolve(import.meta.dirname, '..');
const checkout = existsSync(resolve(root, '.openai/hosting.json'))
  ? root
  : resolve(root, 'sites/e2w-public');
const manifest = JSON.parse(await readFile(resolve(checkout, '.openai/hosting.json'), 'utf8'));
if (manifest.static?.directory !== 'dist')
  throw new Error('O checkout precisa configurar static.directory como dist.');
const publicFiles = ['index.html', 'privacidade.html', 'robots.txt', 'sitemap.xml', 'assets'];
const sourceFiles = [
  ...publicFiles,
  'scripts',
  'README.md',
  'PRODUCT.md',
  'DESIGN.md',
  'RELATORIO.md',
  'package.json',
  'package-lock.json',
  '.prettierrc.json',
  '.editorconfig',
  '.gitattributes',
  '.nojekyll',
];
if (checkout !== root) {
  for (const file of sourceFiles)
    await cp(resolve(root, file), resolve(checkout, file), { recursive: true });
}
await mkdir(resolve(checkout, 'dist'), { recursive: true });
for (const file of publicFiles)
  await cp(resolve(root, file), resolve(checkout, 'dist', file), { recursive: true });
await writeFile(resolve(checkout, '.gitignore'), 'node_modules/\n*.log\n*.tar\n.sites-runtime/\n');
console.log('Checkout sanitizado e dist preparados para a hospedagem.');
