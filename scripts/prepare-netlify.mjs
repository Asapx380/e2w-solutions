import { cp, mkdir, rm } from 'node:fs/promises';
import { resolve, dirname, basename } from 'node:path';

const root = resolve(import.meta.dirname, '..');
const output = resolve(root, 'dist');
// This generated directory is the only recursive removal target.
if (dirname(output) !== root || basename(output) !== 'dist') {
  throw new Error('Diretório de publicação inválido.');
}
await rm(output, { recursive: true, force: true });
await mkdir(output, { recursive: true });
// Only the public website is deployed. Source docs, CRM and exports stay out.
for (const file of [
  'index.html',
  'privacidade.html',
  '404.html',
  'robots.txt',
  'sitemap.xml',
  'assets',
]) {
  await cp(resolve(root, file), resolve(output, file), { recursive: true });
}
console.log('Site estático preparado em dist/ para o Netlify.');
